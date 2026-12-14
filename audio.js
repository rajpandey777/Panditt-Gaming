window.HCR = window.HCR || {};

(function (HCR) {
  class SoundManager {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.engineOsc = null;
      this.engineGain = null;
      this.engineRunning = false;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    setMuted(muted) {
      this.muted = muted;
      if (muted) {
        this.stopEngine();
      }
    }

    startEngine() {
      if (this.muted) return;
      this.init();
      if (!this.ctx || this.engineRunning) return;

      this.engineOsc = this.ctx.createOscillator();
      this.engineGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 460;

      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 48;
      this.engineGain.gain.value = 0.10;

      this.engineOsc.connect(filter);
      filter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.engineOsc.start();
      this.engineRunning = true;
    }

    updateEngine(rpm, hasFuel) {
      if (!this.engineRunning || !this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      if (!hasFuel) {
        this.engineGain.gain.setTargetAtTime(0.001, now, 0.08);
        return;
      }
      const freq = 44 + rpm * 98;
      const vol = 0.09 + rpm * 0.13;
      this.engineOsc.frequency.setTargetAtTime(freq, now, 0.05);
      this.engineGain.gain.setTargetAtTime(vol, now, 0.05);
    }

    stopEngine() {
      if (!this.engineRunning) return;
      try {
        this.engineOsc.stop();
        this.engineOsc.disconnect();
        this.engineGain.disconnect();
      } catch {
        // Ignore
      }
      this.engineOsc = null;
      this.engineGain = null;
      this.engineRunning = false;
    }

    _beep(freq, dur, type = 'sine', vol = 0.12, slideTo = null) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      }
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    }

    playCoin() {
      this._beep(740, 0.06, 'sine', 0.032);
      setTimeout(() => this._beep(987, 0.09, 'sine', 0.030), 45);
    }

    playFuel() {
      this._beep(330, 0.1, 'triangle', 0.14, 520);
      setTimeout(() => this._beep(520, 0.15, 'triangle', 0.14, 780), 90);
    }

    playStunt() {
      this._beep(523, 0.09, 'triangle', 0.13);
      setTimeout(() => this._beep(659, 0.09, 'triangle', 0.13), 75);
      setTimeout(() => this._beep(784, 0.16, 'triangle', 0.14), 150);
    }

    playCrash() {
      this.stopEngine();
      this._beep(140, 0.28, 'sawtooth', 0.18, 42);
    }

    playUpgrade() {
      this._beep(440, 0.07, 'square', 0.08, 660);
      setTimeout(() => this._beep(660, 0.12, 'triangle', 0.1, 880), 65);
    }
  }

  HCR.sound = new SoundManager();
})(window.HCR);
