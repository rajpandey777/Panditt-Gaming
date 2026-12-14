window.HCR = window.HCR || {};

(function (HCR) {
  const PIXELS_PER_METER = 26;

  class Terrain {
    constructor(stage) {
      this.stage = stage;
      this.roughness = stage.roughness || 1.0;
      this.seed = stage.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 13.37;
      this.coins = [];
      this.fuels = [];
      this.props = [];
      this.generatedUntilX = 0;
      this.nextFuelX = 145 * PIXELS_PER_METER;
      this.nextCoinClusterX = 18 * PIXELS_PER_METER;
      this.nextPropX = 120;
    }

    getHeight(x) {
      if (x < 0) return 380;
      const meters = x / PIXELS_PER_METER;
      const launchRamp = Math.min(1, Math.max(0, (x - 220) / 500));

      let diff;
      if (meters < 200) {
        diff = 0.38 + (meters / 200) * 0.34;
      } else if (meters < 600) {
        diff = 0.72 + ((meters - 200) / 400) * 0.53;
      } else {
        diff = 1.25 + Math.min(1.2, (meters - 600) / 700);
      }

      const effectiveRoughness = 1 + (this.roughness - 1) * Math.min(1, meters / 350);
      const r = effectiveRoughness;
      const s = this.seed;

      let y = 380;
      y += Math.sin(x * 0.0020 + s) * 58 * diff * r * launchRamp;
      y += Math.sin(x * 0.0052 + s * 1.7) * 30 * diff * r * launchRamp;
      const bumpFade = Math.min(1, Math.max(0, (meters - 120) / 250));
      y += Math.sin(x * 0.0135 + s * 2.3) * 14 * Math.min(1.5, diff) * r * bumpFade;
      y += Math.cos(x * 0.026 + s * 0.6) * 4.5 * r * bumpFade;

      if (meters > 280) {
        const jumpFade = Math.min(1, (meters - 280) / 250);
        const wave = Math.sin(x * 0.0011 + s * 3.1);
        if (wave > 0.65) {
          y -= (wave - 0.65) * 175 * diff * r * jumpFade;
        }
      }

      return y;
    }

    getSlope(x) {
      const dx = 4;
      return (this.getHeight(x + dx) - this.getHeight(x - dx)) / (2 * dx);
    }

    getNormal(x) {
      const slope = this.getSlope(x);
      const len = Math.hypot(1, slope);
      return { x: slope / len, y: -1 / len };
    }

    ensureGenerated(targetX) {
      while (this.generatedUntilX < targetX) {
        const chunkEnd = this.generatedUntilX + 1200;
        this._populateChunk(this.generatedUntilX, chunkEnd);
        this.generatedUntilX = chunkEnd;
      }
    }

    _populateChunk(startX, endX) {
      while (this.nextCoinClusterX < endX) {
        const cx = this.nextCoinClusterX;
        const meters = cx / PIXELS_PER_METER;
        const count = 4 + Math.floor(Math.abs(Math.sin(cx * 0.01)) * 4);
        const arcHeight = Math.sin(cx * 0.03) > 0.35 ? 55 : 0;
        const clusterSeed = Math.abs(Math.sin(cx * 0.0173));

        for (let i = 0; i < count; i++) {
          const x = cx + i * 42;
          const t = count > 1 ? i / (count - 1) : 0.5;
          const arcOffset = arcHeight * Math.sin(t * Math.PI);
          const y = this.getHeight(x) - 28 - arcOffset;

          const r = Math.abs(Math.sin(cx * 0.013 + i * 1.91));
          let coinVal = 25;
          if (r > 0.35) coinVal = 50;
          if (r > 0.56) coinVal = 100;
          if (r > 0.74) coinVal = 200;
          if (r > 0.86 || (meters > 180 && i === count - 1 && clusterSeed > 0.42)) {
            coinVal = 500;
          }

          this.coins.push({
            x,
            y,
            value: coinVal,
            collected: false,
            bobOffset: i * 0.6
          });
        }

        this.nextCoinClusterX += (16 + Math.abs(Math.cos(cx * 0.007)) * 18) * PIXELS_PER_METER;
      }

      while (this.nextFuelX < endX) {
        const fx = this.nextFuelX;
        const fy = this.getHeight(fx) - 26;
        this.fuels.push({
          x: fx,
          y: fy,
          collected: false
        });
        const meters = fx / PIXELS_PER_METER;
        const spacing = 135 + Math.min(55, meters * 0.03);
        this.nextFuelX += spacing * PIXELS_PER_METER;
      }

      while (this.nextPropX < endX) {
        const px = this.nextPropX;
        this.props.push({
          x: px,
          y: this.getHeight(px),
          kind: Math.floor(Math.abs(Math.sin(px * 0.13) * 10)) % 3
        });
        this.nextPropX += 190 + Math.abs(Math.sin(px * 0.05)) * 220;
      }
    }
  }

  HCR.PIXELS_PER_METER = PIXELS_PER_METER;
  HCR.Terrain = Terrain;
})(window.HCR);
