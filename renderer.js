window.HCR = window.HCR || {};

(function (HCR) {
  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.popups = [];
      this.weatherParticles = [];
      this._initWeather();
    }

    _initWeather() {
      this.weatherParticles = [];
      for (let i = 0; i < 80; i++) {
        this.weatherParticles.push({
          x: Math.random() * 1400,
          y: Math.random() * 800,
          speed: 220 + Math.random() * 280,
          size: 1.5 + Math.random() * 2.5
        });
      }
      this.stars = [];
      for (let i = 0; i < 55; i++) {
        this.stars.push({
          x: Math.random(),
          y: Math.random() * 0.55,
          r: 0.8 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    _hexToRgb(hex) {
      const clean = hex.replace('#', '');
      const num = parseInt(clean, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }

    _lerpColor(hexA, hexB, t) {
      const a = this._hexToRgb(hexA);
      const b = this._hexToRgb(hexB);
      const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    }

    _getDayNightState(stage, timeSec) {
      const DAY_DURATION = 150;
      const dayIndex = Math.floor(timeSec / DAY_DURATION);
      const cycle = (timeSec % DAY_DURATION) / DAY_DURATION;
      let skyTop = stage.skyTop;
      let skyBottom = stage.skyBottom;
      let nightFactor = 0;
      let phaseLabel = 'MORNING';

      if (cycle < 0.38) {
        phaseLabel = 'MORNING';
        nightFactor = 0;
      } else if (cycle < 0.55) {
        const t = (cycle - 0.38) / 0.17;
        skyTop = this._lerpColor(stage.skyTop, '#3a1c4a', t);
        skyBottom = this._lerpColor(stage.skyBottom, '#f97316', t);
        nightFactor = t * 0.35;
        phaseLabel = 'EVENING';
      } else if (cycle < 0.64) {
        const t = (cycle - 0.55) / 0.09;
        skyTop = this._lerpColor('#3a1c4a', '#050814', t);
        skyBottom = this._lerpColor('#f97316', '#101d3b', t);
        nightFactor = 0.35 + t * 0.65;
        phaseLabel = 'NIGHT';
      } else if (cycle < 0.86) {
        skyTop = '#050814';
        skyBottom = '#101d3b';
        nightFactor = 1;
        phaseLabel = 'NIGHT';
      } else {
        const t = (cycle - 0.86) / 0.14;
        skyTop = this._lerpColor('#050814', stage.skyTop, t);
        skyBottom = this._lerpColor('#101d3b', stage.skyBottom, t);
        nightFactor = 1 - t;
        phaseLabel = t > 0.65 ? 'MORNING' : 'DAWN';
      }

      return { skyTop, skyBottom, nightFactor, phaseLabel, cycle, dayIndex };
    }

    _getDynamicWeather(stage, dayState) {
      const { dayIndex, cycle } = dayState;
      const rainSlot = dayIndex % 3;

      let isRaining = false;
      if (rainSlot === 0 && cycle >= 0.08 && cycle < 0.30) {
        isRaining = true;
      } else if (rainSlot === 1 && cycle >= 0.40 && cycle < 0.56) {
        isRaining = true;
      } else if (rainSlot === 2 && cycle >= 0.62 && cycle < 0.82) {
        isRaining = true;
      }

      if (isRaining) return 'rain';
      if (dayIndex % 3 === 1 && cycle >= 0.10 && cycle < 0.28) {
        return 'snow';
      }
      return stage.weather === 'mist' ? 'mist' : 'clear';
    }

    addPopup(text, worldX, worldY, color = '#ffd84d') {
      this.popups.push({
        text,
        x: worldX,
        y: worldY,
        vy: -55,
        life: 1.25,
        maxLife: 1.25,
        color
      });
    }

    updatePopups(dt) {
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const p = this.popups[i];
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) this.popups.splice(i, 1);
      }
    }

    render(stage, terrain, physics, cameraX, cameraY, bestDistanceMeters, timeSec) {
      const ctx = this.ctx;
      const dpr = this.canvas._dpr || 1;
      const w = this.canvas._logicalW || this.canvas.width;
      const h = this.canvas._logicalH || this.canvas.height;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const dayState = this._getDayNightState(stage, timeSec);
      const activeWeather = this._getDynamicWeather(stage, dayState);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, dayState.skyTop);
      skyGrad.addColorStop(1, dayState.skyBottom);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      if (dayState.nightFactor > 0.15) {
        ctx.save();
        for (const st of this.stars) {
          const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 3 + st.phase);
          ctx.globalAlpha = dayState.nightFactor * twinkle * 0.9;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (dayState.nightFactor < 0.7) {
        ctx.save();
        ctx.globalAlpha = 1 - dayState.nightFactor;
        const sunY = h * (0.18 + dayState.nightFactor * 0.35);
        const halo = ctx.createRadialGradient(w * 0.78, sunY, 15, w * 0.78, sunY, 130);
        halo.addColorStop(0, 'rgba(255, 245, 175, 0.95)');
        halo.addColorStop(0.35, 'rgba(253, 186, 116, 0.35)');
        halo.addColorStop(1, 'rgba(253, 186, 116, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(w * 0.78, sunY, 130, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(w * 0.78, sunY, 38, 0, Math.PI * 2);
        ctx.fillStyle = activeWeather === 'rain' ? 'rgba(255,255,255,0.28)' : '#fef08a';
        ctx.fill();
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (dayState.nightFactor - 0.5) * 2);
        ctx.beginPath();
        ctx.arc(w * 0.78, h * 0.18, 30, 0, Math.PI * 2);
        ctx.fillStyle = '#e2e8f0';
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = dayState.nightFactor > 0.5 ? 0.18 : 0.45;
      ctx.fillStyle = dayState.phaseLabel === 'EVENING' ? '#fed7aa' : '#ffffff';
      for (let c = 0; c < 5; c++) {
        const cx = ((c * 340 - cameraX * 0.05 - timeSec * 12) % (w + 260) + (w + 260)) % (w + 260) - 130;
        const cy = h * (0.12 + (c % 3) * 0.08);
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.arc(cx + 22, cy - 8, 28, 0, Math.PI * 2);
        ctx.arc(cx + 46, cy, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      this._drawParallaxLayer(ctx, w, h, cameraX * 0.12, stage.mountainFar, 0.54, 85, 0.004, stage.theme, true);
      this._drawParallaxLayer(ctx, w, h, cameraX * 0.24, stage.mountainNear, 0.68, 52, 0.007, stage.theme, false);
      if (HCR.drawLandmarks) {
        HCR.drawLandmarks(ctx, stage, w, h, cameraX, timeSec);
      }

      ctx.save();
      ctx.translate(-cameraX, -cameraY);

      const startX = Math.floor(cameraX / 16) * 16 - 32;
      const endX = cameraX + w + 48;

      ctx.beginPath();
      ctx.moveTo(startX, terrain.getHeight(startX));
      for (let x = startX + 16; x <= endX; x += 16) {
        ctx.lineTo(x, terrain.getHeight(x));
      }
      ctx.lineTo(endX, cameraY + h + 200);
      ctx.lineTo(startX, cameraY + h + 200);
      ctx.closePath();

      const soilGrad = ctx.createLinearGradient(0, cameraY + h * 0.45, 0, cameraY + h + 150);
      soilGrad.addColorStop(0, stage.groundBody);
      soilGrad.addColorStop(1, '#090b10');
      ctx.fillStyle = soilGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(startX, terrain.getHeight(startX));
      for (let x = startX + 16; x <= endX; x += 16) {
        ctx.lineTo(x, terrain.getHeight(x));
      }
      ctx.lineWidth = 15;
      ctx.strokeStyle = stage.groundTop;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(startX, terrain.getHeight(startX) - 5);
      for (let x = startX + 16; x <= endX; x += 16) {
        ctx.lineTo(x, terrain.getHeight(x) - 5);
      }
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.stroke();

      const isPaved = stage.theme === 'nyc' || stage.theme === 'tokyo' || stage.theme === 'hong_kong' || stage.theme === 'colosseum' || stage.theme === 'venice';
      ctx.fillStyle = isPaved ? 'rgba(253, 224, 71, 0.7)' : 'rgba(0, 0, 0, 0.22)';
      for (let x = Math.floor(startX / 36) * 36; x <= endX; x += 36) {
        const y = terrain.getHeight(x);
        if (isPaved) {
          ctx.fillRect(x, y - 1, 16, 2.5);
        } else {
          ctx.beginPath();
          ctx.arc(x + ((x * 7) % 11), y + 10 + ((x * 3) % 14), 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const prop of terrain.props) {
        if (prop.x < startX - 80 || prop.x > endX + 80) continue;
        this._drawProp(ctx, prop, stage.theme);
      }

      if (bestDistanceMeters > 20) {
        const bx = bestDistanceMeters * HCR.PIXELS_PER_METER;
        if (bx >= startX - 60 && bx <= endX + 60) {
          const by = terrain.getHeight(bx);
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx, by - 75);
          ctx.stroke();
          ctx.fillStyle = '#ff9800';
          ctx.fillRect(bx, by - 75, 48, 22);
          ctx.fillStyle = '#111';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText('BEST', bx + 8, by - 60);
        }
      }

      for (const c of terrain.coins) {
        if (c.collected || c.x < startX - 40 || c.x > endX + 40) continue;
        const bob = Math.sin(timeSec * 4 + c.bobOffset) * 3;
        const is500 = c.value >= 500;
        const is200 = c.value >= 200 && c.value < 500;
        const is100 = c.value >= 100 && c.value < 200;
        const radius = is500 ? 17 : is200 ? 15.5 : 14;
        const fill = is500 ? '#ff6f00' : is200 ? '#ffd54f' : is100 ? '#ffe066' : '#ffca28';
        const stroke = is500 ? '#fff3e0' : is200 ? '#ff6d00' : '#d97706';

        ctx.save();
        ctx.translate(c.x, c.y + bob);
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = is500 ? 3 : 2.5;
        ctx.strokeStyle = stroke;
        ctx.stroke();
        ctx.fillStyle = is500 ? '#ffffff' : '#5c3300';
        ctx.font = `bold ${c.value >= 100 ? 9.5 : 10.5}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.value, 0, 1);
        ctx.restore();
      }

      for (const f of terrain.fuels) {
        if (f.collected || f.x < startX - 40 || f.x > endX + 40) continue;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.fillStyle = '#e53935';
        ctx.beginPath();
        ctx.roundRect(-14, -18, 28, 34, 4);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#ffd54f';
        ctx.fillRect(5, -23, 7, 6);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FUEL', 0, 3);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(physics.x, physics.y);
      ctx.rotate(physics.angle);

      ctx.strokeStyle = '#b0bec5';
      ctx.lineWidth = 4;
      const hb = physics.wheelBase * 0.5;
      ctx.beginPath();
      ctx.moveTo(-hb, 0);
      ctx.lineTo(-hb, physics.restLength - physics.rearWheel.comp);
      ctx.moveTo(hb, 0);
      ctx.lineTo(hb, physics.restLength - physics.frontWheel.comp);
      ctx.stroke();

      HCR.drawVehicleBody(ctx, physics.def, physics.headSpringY);

      if (dayState.nightFactor > 0.35) {
        const hlAlpha = Math.min(1, (dayState.nightFactor - 0.35) / 0.35);
        const frontX = physics.def.chassisWidth * 0.48;
        const frontY = -physics.def.chassisHeight * 0.16;

        ctx.save();
        ctx.globalAlpha = hlAlpha * 0.55;
        const beamGrad = ctx.createLinearGradient(frontX, frontY, frontX + 340, frontY);
        beamGrad.addColorStop(0, 'rgba(255, 245, 175, 0.85)');
        beamGrad.addColorStop(1, 'rgba(255, 245, 175, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(frontX, frontY - 4);
        ctx.lineTo(frontX + 340, frontY - 78);
        ctx.lineTo(frontX + 340, frontY + 92);
        ctx.lineTo(frontX, frontY + 4);
        ctx.closePath();
        ctx.fill();

        ctx.globalAlpha = hlAlpha;
        ctx.fillStyle = '#fffde7';
        ctx.beginPath();
        ctx.arc(frontX, frontY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff1744';
        ctx.beginPath();
        ctx.arc(-physics.def.chassisWidth * 0.48, frontY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      HCR.drawWheel(ctx, physics.rearWheel.x, physics.rearWheel.y, physics.wheelRadius, physics.rearWheel.rot, physics.def.style);
      HCR.drawWheel(ctx, physics.frontWheel.x, physics.frontWheel.y, physics.wheelRadius, physics.frontWheel.rot, physics.def.style);

      for (const p of this.popups) {
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '900 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 4;
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
        ctx.restore();
      }

      ctx.restore();

      if (dayState.nightFactor > 0.15) {
        ctx.save();
        ctx.fillStyle = `rgba(4, 8, 22, ${dayState.nightFactor * 0.36})`;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      this._drawWeather(ctx, w, h, activeWeather, timeSec);
      ctx.restore();
    }

    _drawParallaxLayer(ctx, w, h, offsetX, color, baseRatio, amp, freq, theme, isFar) {
      const baseY = h * baseRatio;
      const g = ctx.createLinearGradient(0, baseY - amp, 0, h);
      g.addColorStop(0, color);
      g.addColorStop(1, isFar ? 'rgba(30, 41, 59, 0.50)' : 'rgba(15, 23, 42, 0.72)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, h);

      const isCity = theme === 'nyc' || theme === 'tokyo' || theme === 'hong_kong' || theme === 'venice' || theme === 'colosseum';
      const isDune = theme === 'sahara' || theme === 'thar_desert' || theme === 'sossusvlei' || theme === 'white_sands' || theme === 'lencois' || theme === 'salar_de_uyuni';
      const isCanyon = theme === 'grand_canyon' || theme === 'monument_valley' || theme === 'bryce_canyon' || theme === 'uluru' || theme === 'wadi_rum' || theme === 'petra';
      const isOcean = theme === 'bora_bora' || theme === 'santorini' || theme === 'maldives' || theme === 'amalfi' || theme === 'halong_bay' || theme === 'whitsundays' || theme === 'palawan' || theme === 'cliffs_of_moher' || theme === 'faroe_islands';
      const isVolcano = theme === 'mount_fuji' || theme === 'mount_rainier' || theme === 'arenal' || theme === 'mount_etna' || theme === 'atacama';

      for (let x = 0; x <= w + 20; x += 18) {
        const wx = x + offsetX;
        let y;
        if (isCity) {
          y = baseY - (Math.floor(Math.abs(Math.sin(Math.floor(wx / 42) * 1.9)) * (amp * 1.15)) + 16);
        } else if (isDune) {
          y = baseY - (Math.sin(wx * freq * 0.7) * 0.5 + 0.5) * (amp * 0.65);
        } else if (isCanyon) {
          const raw = Math.abs(Math.sin(wx * freq * 0.8));
          y = baseY - Math.round(raw * 4) * (amp * 0.24);
        } else if (isOcean) {
          y = baseY - (isFar ? Math.abs(Math.sin(wx * freq * 0.6)) * amp * 0.45 : Math.sin(wx * 0.03) * 5 + 8);
        } else if (isVolcano) {
          y = baseY - (Math.sin(wx * freq * 0.6) * 0.5 + 0.5) * (amp * 0.42);
        } else {
          y = baseY - Math.abs(Math.sin(wx * freq)) * amp - Math.abs(Math.cos(wx * freq * 0.5)) * (amp * 0.35);
        }
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }

    _drawProp(ctx, prop, theme) {
      ctx.save();
      ctx.translate(prop.x, prop.y);
      if (theme === 'ladakh' || theme === 'everest' || theme === 'caucasus') {
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -52);
        ctx.stroke();
        const colors = ['#1e88e5', '#fff', '#e53935', '#43a047', '#fdd835'];
        for (let i = 0; i < 5; i++) {
          ctx.fillStyle = colors[i];
          ctx.fillRect(2 + i * 7, -50 + (i % 2) * 2, 6, 8);
        }
      } else if (theme === 'mount_fuji' || theme === 'tokyo') {
        ctx.fillStyle = '#5c4033';
        ctx.fillRect(-3, -36, 6, 36);
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(0, -44, 16, 0, Math.PI * 2);
        ctx.arc(-11, -37, 11, 0, Math.PI * 2);
        ctx.arc(11, -37, 11, 0, Math.PI * 2);
        ctx.fill();
      } else if (
        theme === 'swiss_alps' || theme === 'banff' || theme === 'patagonia' ||
        theme === 'denali' || theme === 'mount_rainier' || theme === 'yosemite' ||
        theme === 'neuschwanstein' || theme === 'norwegian_fjords' || theme === 'scottish_highlands'
      ) {
        ctx.fillStyle = '#5c4033';
        ctx.fillRect(-3, -16, 6, 16);
        ctx.fillStyle = '#15803d';
        for (let i = 0; i < 3; i++) {
          const y = -12 - i * 11;
          const w = 15 - i * 3;
          ctx.beginPath();
          ctx.moveTo(-w, y);
          ctx.lineTo(0, y - 16);
          ctx.lineTo(w, y);
          ctx.closePath();
          ctx.fill();
        }
      } else if (
        theme === 'bora_bora' || theme === 'maldives' || theme === 'bali' ||
        theme === 'amazon' || theme === 'whitsundays' || theme === 'palawan' ||
        theme === 'halong_bay' || theme === 'angkor_wat' || theme === 'sigiriya'
      ) {
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(6, -24, 3, -48);
        ctx.stroke();
        ctx.fillStyle = '#16a34a';
        for (let a = -2.2; a <= 1.0; a += 0.7) {
          ctx.beginPath();
          ctx.ellipse(3 + Math.cos(a) * 12, -48 + Math.sin(a) * 5, 13, 3.2, a, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (
        theme === 'grand_canyon' || theme === 'sahara' || theme === 'thar_desert' ||
        theme === 'monument_valley' || theme === 'joshua_tree' || theme === 'sossusvlei' ||
        theme === 'uluru' || theme === 'atacama' || theme === 'bryce_canyon' || theme === 'giza'
      ) {
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(-4, -36, 8, 36);
        ctx.fillRect(-14, -26, 10, 6);
        ctx.fillRect(-14, -34, 5, 10);
        ctx.fillRect(4, -20, 10, 6);
        ctx.fillRect(9, -30, 5, 12);
      } else if (theme === 'nyc' || theme === 'hong_kong' || theme === 'colosseum' || theme === 'venice') {
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -56);
        ctx.lineTo(14, -56);
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(10, -56, 8, 4);
      } else {
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(0, -8, 15, Math.PI, 0);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawWeather(ctx, w, h, weather, timeSec) {
      if (weather === 'clear') return;
      ctx.save();
      if (weather === 'rain') {
        ctx.strokeStyle = 'rgba(190, 220, 255, 0.45)';
        ctx.lineWidth = 1.5;
        for (const p of this.weatherParticles) {
          const px = (p.x - timeSec * 120) % w;
          const py = (p.y + timeSec * p.speed * 1.8) % h;
          const x = px < 0 ? px + w : px;
          ctx.beginPath();
          ctx.moveTo(x, py);
          ctx.lineTo(x - 6, py + 16);
          ctx.stroke();
        }
      } else if (weather === 'snow') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        for (const p of this.weatherParticles) {
          const px = (p.x + Math.sin(timeSec + p.y) * 20) % w;
          const py = (p.y + timeSec * p.speed * 0.35) % h;
          ctx.beginPath();
          ctx.arc(px < 0 ? px + w : px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (weather === 'mist') {
        ctx.fillStyle = 'rgba(220, 245, 235, 0.08)';
        ctx.fillRect(0, h * 0.55, w, h * 0.45);
      }
      ctx.restore();
    }
  }

  HCR.drawVehiclePreview = function (canvas, vehicleDef) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!canvas._hiRes) {
      canvas._logicalW = canvas.width;
      canvas._logicalH = canvas.height;
      canvas.width = canvas._logicalW * dpr;
      canvas.height = canvas._logicalH * dpr;
      canvas._hiRes = true;
    }
    const w = canvas._logicalW;
    const h = canvas._logicalH;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w * 0.5, h * 0.62);
    const scale = Math.min(1.08, (w * 0.72) / vehicleDef.chassisWidth);
    ctx.scale(scale, scale);

    HCR.drawVehicleBody(ctx, vehicleDef, 0);
    const hb = vehicleDef.wheelBase * 0.5;
    HCR.drawWheel(ctx, -hb, 22, vehicleDef.wheelRadius, 0, vehicleDef.style);
    HCR.drawWheel(ctx, hb, 22, vehicleDef.wheelRadius, 0, vehicleDef.style);
    ctx.restore();
  };

  HCR.drawGauges = function (canvas, rpm, speedKmh) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const drawDial = (cx, cy, r, valueNorm, label, valText, accent) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.8, Math.PI * 2.2);
      ctx.fillStyle = 'rgba(12, 16, 26, 0.82)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.stroke();

      const ang = Math.PI * 0.8 + Math.max(0, Math.min(1, valueNorm)) * (Math.PI * 1.4);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * (r - 8), cy + Math.sin(ang) * (r - 8));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();

      ctx.fillStyle = '#9aa7c7';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + 16);

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(valText, cx, cy + 29);
      ctx.restore();
    };

    drawDial(w * 0.3, h * 0.56, 38, rpm, 'RPM', Math.round(rpm * 8) + 'k', '#ff5252');
    drawDial(w * 0.7, h * 0.56, 38, Math.min(1, speedKmh / 140), 'KM/H', String(speedKmh), '#52e58e');
  };

  HCR.Renderer = Renderer;
})(window.HCR);
