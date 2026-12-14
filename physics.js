window.HCR = window.HCR || {};

(function (HCR) {
  class VehiclePhysics {
    constructor(vehicleDef, upgradeLevels, stage, terrain) {
      this.def = vehicleDef;
      this.upgrades = upgradeLevels;
      this.stage = stage;
      this.terrain = terrain;

      const engLvl = upgradeLevels.engine || 1;
      const susLvl = upgradeLevels.suspension || 1;
      const tirLvl = upgradeLevels.tires || 1;
      const fuelLvl = upgradeLevels.fuel || 1;

      this.enginePower = vehicleDef.baseEngine * (1 + (engLvl - 1) * 0.14);
      this.maxSpeed = 520 * vehicleDef.baseEngine * (1 + (engLvl - 1) * 0.11);
      this.suspensionStiffness = 68 * vehicleDef.baseSuspension * (1 + (susLvl - 1) * 0.07);
      this.suspensionDamping = 22 * vehicleDef.baseSuspension * (1 + (susLvl - 1) * 0.09);
      this.grip = vehicleDef.baseTires * stage.traction * (1 + (tirLvl - 1) * 0.09);
      this.fuelCapacity = 100 * (1 + (fuelLvl - 1) * 0.12);
      this.fuelBurnRate = (3.4 / vehicleDef.baseFuelEff) * (1 - (fuelLvl - 1) * 0.04);
      this.awdBonus = 1 + (fuelLvl - 1) * 0.03;

      this.x = 120;
      this.maxX = 120;
      this.minX = 40;
      this.wheelRadius = vehicleDef.wheelRadius;
      this.wheelBase = vehicleDef.wheelBase;

      const st = vehicleDef.style;
      this.isHover = st === 'hovercraft' || st === 'hoverbike';
      this.isGyro = st === 'gyro';
      this.isJet = st === 'dragster';
      this.isRover = st === 'rover';
      this.isTracked = st === 'tank' || st === 'snowcat' || st === 'tatra8x8' || st === 'roller';
      this.isDownforce = st === 'f1' || st === 'valkyrie' || st === 'hyper_aero' || st === 'chiron' || st === 'pagani' || st === 'jesko' || st === 'apollo_ie' || st === 'zenvo' || st === 'nevera' || st === 'laferrari' || st === 'tuatara';
      this.isUnicycle = st === 'unicycle';

      if (this.isTracked) this.grip *= 1.42;
      if (this.isRover) this.grip *= 1.32;

      this.restLength = this.isHover ? 26 : 20;
      this.y = terrain.getHeight(120) - this.wheelRadius - this.restLength + 6;
      this.vx = 0;
      this.vy = 0;
      this.angle = 0;
      this.angVel = 0;

      this.rearWheel = { x: 0, y: 0, rot: 0, grounded: false, comp: 6 };
      this.frontWheel = { x: 0, y: 0, rot: 0, grounded: false, comp: 6 };

      this.fuel = this.fuelCapacity;
      this.rpm = 0.14;
      this.speedKmh = 0;

      this.airTime = 0;
      this.airRotation = 0;
      this.wheelieTime = 0;
      this.crashed = false;
      this.outOfFuel = false;
      this.emptyStopTimer = 0;
      this.emptyTotalTimer = 0;
      this.headSpringY = 0;
      this.headVelY = 0;
      this.parked = false;

      this.onStunt = null;
      this.onCrash = null;

      this._updateWheelPositions();
    }

    _updateWheelPositions() {
      const cos = Math.cos(this.angle);
      const sin = Math.sin(this.angle);
      const halfBase = this.wheelBase * 0.5;

      const rDrop = this.restLength - this.rearWheel.comp;
      this.rearWheel.x = this.x - halfBase * cos - rDrop * sin;
      this.rearWheel.y = this.y - halfBase * sin + rDrop * cos;

      const fDrop = this.restLength - this.frontWheel.comp;
      this.frontWheel.x = this.x + halfBase * cos - fDrop * sin;
      this.frontWheel.y = this.y + halfBase * sin + fDrop * cos;
    }

    getHeadPosition() {
      const cos = Math.cos(this.angle);
      const sin = Math.sin(this.angle);
      const ox = this.def.driverOffset.x;
      const oy = this.def.driverOffset.y + this.headSpringY;
      return {
        x: this.x + ox * cos - oy * sin,
        y: this.y + ox * sin + oy * cos
      };
    }

    step(dt, input) {
      if (this.crashed || this.outOfFuel) return;

      const bothGrounded = this.rearWheel.grounded && this.frontWheel.grounded;
      const slope = Math.abs(this.terrain.getSlope(this.x));

      if (this.parked) {
        if (input.gas || input.brake || !bothGrounded || slope >= 0.35) {
          this.parked = false;
        } else {
          this.rpm += (0.14 - this.rpm) * Math.min(1, dt * 8);
          this.speedKmh = 0;
          this.headSpringY *= 0.8;
          this._updateFuel(dt, input);
          return;
        }
      }

      const subSteps = 4;
      const h = dt / subSteps;

      for (let s = 0; s < subSteps; s++) {
        this._subStep(h, input);
        if (this.crashed) break;
      }

      const speed = Math.hypot(this.vx, this.vy);
      if (this.rearWheel.grounded && this.frontWheel.grounded && !input.gas && !input.brake && speed < 14 && Math.abs(this.angVel) < 0.15) {
        if (slope < 0.35 && speed < 8) {
          this.vx = 0;
          this.vy = 0;
          this.angVel = 0;
          this.headSpringY = 0;
          this.headVelY = 0;
          this.parked = true;
        } else {
          this.vx *= 0.6;
          this.vy *= 0.6;
          this.angVel *= 0.5;
        }
      }

      this._updateStunts(dt);
      this._updateFuel(dt, input);
    }

    _subStep(dt, input) {
      const hasFuel = this.fuel > 0;
      const gas = hasFuel && input.gas ? 1 : 0;
      const brake = hasFuel && input.brake ? 1 : 0;

      let effGravity = this.isRover ? this.stage.gravity * 0.68 : this.stage.gravity;
      if (this.isGyro && !this.rearWheel.grounded && !this.frontWheel.grounded) {
        effGravity *= gas ? 0.52 : 0.72;
      }
      this.vy += effGravity * dt;

      if (this.isDownforce && this.vx > 120) {
        const aeroFactor = this.def.style === 'f1' || this.def.style === 'valkyrie' ? 0.55 : 0.35;
        this.vy += Math.min(480, (this.vx - 120) * aeroFactor) * dt;
      }

      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.angle += this.angVel * dt;

      if (this.isGyro && this.vy > 195) {
        this.vy = 195;
      }

      if (this.x > this.maxX) {
        this.maxX = this.x;
      }
      const backLimit = this.maxX - 100 * HCR.PIXELS_PER_METER;
      this.minX = Math.max(40, backLimit);
      if (this.x < this.minX) {
        this.x = this.minX;
        if (this.vx < 0) this.vx = 0;
      }

      const cos = Math.cos(this.angle);
      const sin = Math.sin(this.angle);
      const halfBase = this.wheelBase * 0.5;

      this.rearWheel.grounded = false;
      this.frontWheel.grounded = false;

      const wheels = [
        { w: this.rearWheel, localX: -halfBase, isRear: true },
        { w: this.frontWheel, localX: halfBase, isRear: false }
      ];

      let groundedCount = 0;

      for (const item of wheels) {
        const w = item.w;
        const ax = this.x + item.localX * cos;
        const ay = this.y + item.localX * sin;

        const maxExtX = ax - this.restLength * sin;
        const maxExtY = ay + this.restLength * cos;

        const groundY = this.terrain.getHeight(maxExtX);
        const wheelBottomY = maxExtY + this.wheelRadius;
        const penetration = wheelBottomY - groundY;

        if (penetration > 0) {
          w.grounded = true;
          groundedCount++;

          const comp = Math.min(this.restLength + 8, penetration);
          w.comp += (comp - w.comp) * 0.65;

          const normal = this.terrain.getNormal(maxExtX);
          const tangent = { x: -normal.y, y: normal.x };

          const rx = maxExtX - this.x;
          const ry = maxExtY - this.y;
          const pointVx = this.vx - this.angVel * ry;
          const pointVy = this.vy + this.angVel * rx;
          const pointVNorm = pointVx * normal.x + pointVy * normal.y;

          const springForce = comp * this.suspensionStiffness - pointVNorm * this.suspensionDamping;
          const clampedForce = Math.max(0, springForce) / this.def.mass;

          this.vx += normal.x * clampedForce * dt;
          this.vy += normal.y * clampedForce * dt;

          const torque = rx * (normal.y * clampedForce) - ry * (normal.x * clampedForce);
          this.angVel += (torque * 0.0022 / this.def.mass) * dt;

          if (penetration > this.restLength + 2) {
            const extra = penetration - (this.restLength + 2);
            this.x += normal.x * extra * 0.35;
            this.y += normal.y * extra * 0.35;
          }

          const vTan = this.vx * tangent.x + this.vy * tangent.y;
          let driveAccel = 0;
          if (gas) {
            const speedRatio = Math.max(0, 1 - vTan / this.maxSpeed);
            driveAccel = 780 * this.enginePower * this.grip * this.awdBonus * (0.35 + 0.65 * speedRatio);
            if (item.isRear && vTan < this.maxSpeed * 0.42) {
              const launchFactor = 1 - vTan / (this.maxSpeed * 0.42);
              this.angVel -= 0.72 * this.enginePower * launchFactor * dt / this.def.mass;
            }
          } else if (brake) {
            if (vTan > 15) {
              driveAccel = -1650 * this.grip;
            } else {
              const revRatio = Math.max(0, 1 - Math.abs(vTan) / (this.maxSpeed * 0.7));
              driveAccel = -760 * this.enginePower * this.grip * (0.35 + 0.65 * revRatio);
            }
          } else {
            driveAccel = Math.abs(vTan) < 20 ? -vTan * 6.0 : -vTan * 0.9;
          }

          const maxTraction = 1650 * this.grip;
          driveAccel = Math.max(-maxTraction, Math.min(maxTraction, driveAccel));

          this.vx += tangent.x * driveAccel * dt / this.def.mass;
          this.vy += tangent.y * driveAccel * dt / this.def.mass;

          const vNorm = this.vx * normal.x + this.vy * normal.y;
          if (vNorm < 0) {
            this.vx -= normal.x * vNorm * 0.85;
            this.vy -= normal.y * vNorm * 0.85;
          }

          w.rot += (vTan / this.wheelRadius) * dt;
        } else {
          w.comp = Math.max(0, w.comp - 90 * dt);
          if (gas) w.rot += 14 * dt;
          else if (brake) w.rot -= 14 * dt;
        }
      }

      if (this.rearWheel.grounded && !this.frontWheel.grounded) {
        const dropTorque = 6.2 * Math.cos(this.angle);
        this.angVel += dropTorque * dt;
        if (brake) {
          this.angVel += 7.5 * dt;
        }
      } else if (this.frontWheel.grounded && !this.rearWheel.grounded) {
        const rearDropTorque = -5.5 * Math.cos(this.angle);
        this.angVel += rearDropTorque * dt;
      }

      if (groundedCount === 0) {
        const airCtrl = 8.0 * this.def.airTorque;
        if (gas) this.angVel -= airCtrl * dt;
        if (brake) this.angVel += airCtrl * dt;
        if (this.isHover && gas) {
          this.vx += Math.cos(this.angle) * 240 * dt;
          this.vy += Math.sin(this.angle) * 140 * dt;
        }
      }

      if (this.isJet && gas) {
        this.vx += cos * 440 * this.enginePower * dt;
        this.vy += sin * 440 * this.enginePower * dt;
      }

      if (this.isUnicycle && groundedCount > 0) {
        this.angVel -= this.angle * 18 * dt;
      }

      const angDamp = groundedCount > 0 ? 0.86 : 0.990;
      this.angVel *= Math.pow(angDamp, dt * 60);
      this.angVel = Math.max(-8.8, Math.min(8.8, this.angVel));

      this.vx *= Math.pow(0.997, dt * 60);

      if (Math.hypot(this.vx, this.vy) > 10) {
        this.headVelY += (-this.vy * 0.012 - this.headSpringY * 28 - this.headVelY * 7) * dt;
        this.headSpringY = Math.max(-5, Math.min(5, this.headSpringY + this.headVelY * dt * 10));
      }

      this._updateWheelPositions();

      const head = this.getHeadPosition();
      const headGroundY = this.terrain.getHeight(head.x);
      if (head.y + 10 >= headGroundY) {
        this.crashed = true;
        if (this.onCrash) this.onCrash('DRIVER DOWN!');
      }

      const targetRpm = gas
        ? Math.min(1, 0.35 + Math.abs(this.vx) / this.maxSpeed * 0.65)
        : brake
          ? 0.45
          : 0.14;
      this.rpm += (targetRpm - this.rpm) * Math.min(1, dt * 8);
      this.speedKmh = Math.round(Math.hypot(this.vx, this.vy) * 0.16);
    }

    _updateStunts(dt) {
      const bothAir = !this.rearWheel.grounded && !this.frontWheel.grounded;
      if (bothAir) {
        this.airTime += dt;
        this.airRotation += this.angVel * dt;

        if (this.airRotation <= -5.5) {
          this.airRotation += Math.PI * 2;
          if (this.onStunt) this.onStunt('BACKFLIP', 1000);
        } else if (this.airRotation >= 5.5) {
          this.airRotation -= Math.PI * 2;
          if (this.onStunt) this.onStunt('FRONTFLIP', 1000);
        }
      } else {
        if (this.airTime >= 1.15) {
          const bonus = Math.round(this.airTime * 180 / 25) * 25;
          if (this.onStunt) this.onStunt('BIG AIR', bonus);
        }
        this.airTime = 0;
        this.airRotation = 0;
      }

      if (this.rearWheel.grounded && !this.frontWheel.grounded && this.vx > 80) {
        this.wheelieTime += dt;
        if (this.wheelieTime >= 1.1) {
          this.wheelieTime = 0;
          if (this.onStunt) this.onStunt('WHEELIE', 250);
        }
      } else {
        this.wheelieTime = 0;
      }
    }

    _updateFuel(dt, input) {
      if (this.fuel > 0) {
        this.emptyStopTimer = 0;
        this.emptyTotalTimer = 0;
        const throttleFactor = input.gas ? 1.45 : input.brake ? 1.15 : 0.35;
        this.fuel = Math.max(0, this.fuel - this.fuelBurnRate * throttleFactor * dt);
      } else {
        this.rpm = Math.max(0, this.rpm - dt * 1.5);
        this.emptyTotalTimer += dt;
        const speed = Math.hypot(this.vx, this.vy);
        if (speed < 42) {
          this.emptyStopTimer += dt;
        } else {
          this.emptyStopTimer = Math.max(0, this.emptyStopTimer - dt * 0.5);
        }
        if (this.emptyStopTimer >= 1.2 || this.emptyTotalTimer >= 5.0) {
          this.outOfFuel = true;
          if (this.onCrash) this.onCrash('OUT OF FUEL!');
        }
      }
    }
  }

  HCR.VehiclePhysics = VehiclePhysics;
})(window.HCR);
