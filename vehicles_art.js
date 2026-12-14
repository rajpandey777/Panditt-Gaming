window.HCR = window.HCR || {};

(function (HCR) {
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function adjustColor(hex, amount) {
    if (!hex || hex[0] !== '#') return hex || '#64748b';
    const num = parseInt(hex.slice(1), 16);
    const r = clamp(((num >> 16) & 255) + amount, 0, 255);
    const g = clamp(((num >> 8) & 255) + amount, 0, 255);
    const b = clamp((num & 255) + amount, 0, 255);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function makeMetallicPaint(ctx, baseHex, topY, botY) {
    const g = ctx.createLinearGradient(0, topY, 0, botY);
    g.addColorStop(0.00, adjustColor(baseHex, 68));
    g.addColorStop(0.24, adjustColor(baseHex, 28));
    g.addColorStop(0.46, baseHex);
    g.addColorStop(0.49, adjustColor(baseHex, -42));
    g.addColorStop(0.76, adjustColor(baseHex, -22));
    g.addColorStop(0.92, adjustColor(baseHex, -52));
    g.addColorStop(1.00, adjustColor(baseHex, -78));
    return g;
  }

  function drawGlassGlare(ctx, clipFn, showInterior = true) {
    ctx.save();
    clipFn();
    ctx.clip();

    const g = ctx.createLinearGradient(-40, -65, 55, 25);
    g.addColorStop(0.0, '#090d16');
    g.addColorStop(0.38, '#172033');
    g.addColorStop(0.47, 'rgba(186, 230, 253, 0.48)');
    g.addColorStop(0.53, '#0b1120');
    g.addColorStop(1.0, '#020617');
    ctx.fillStyle = g;
    ctx.fillRect(-130, -110, 260, 150);

    if (showInterior) {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
      ctx.beginPath();
      ctx.roundRect(-14, -26, 9, 22, 3);
      ctx.fill();
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(8, -14);
      ctx.lineTo(14, -22);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(-110, -56, 220, 3.5);
    ctx.restore();
  }

  function drawWheelArches(ctx, wheelBase, r, yOffset, flareColor = '#0b0f17') {
    const hb = wheelBase * 0.5;
    const wellR = r + 3.5;
    ctx.save();
    for (const wx of [-hb, hb]) {
      ctx.fillStyle = '#030508';
      ctx.beginPath();
      ctx.arc(wx, yOffset, wellR, Math.PI * 0.90, Math.PI * 2.10);
      ctx.fill();
      ctx.strokeStyle = flareColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(wx, yOffset, wellR + 0.5, Math.PI * 1.04, Math.PI * 1.96);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDoorDetails(ctx, x, y, w, h) {
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3);
    ctx.stroke();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(x + 4, y + 6, 7, 2.2);
    ctx.beginPath();
    ctx.arc(x - 10, y + 5, 2.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawLightClusters(ctx, frontX, frontY, rearX, rearY) {
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(frontX - 4, frontY - 2.5, 9, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(frontX - 2, frontY - 1.5, 6, 2);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(frontX + 1.5, frontY + 0.5, 1.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.fillRect(rearX, rearY - 2, 4.5, 5);
    ctx.fillStyle = '#fca5a5';
    ctx.fillRect(rearX + 0.5, rearY - 1, 3, 1.5);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(rearX - 2, rearY + 11, 5, 2.5);
    ctx.restore();
  }

  function drawHydraulicArm(ctx, x1, y1, x2, y2, armColor) {
    ctx.save();
    ctx.strokeStyle = armColor;
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1 + 4, y1 + 6);
    ctx.lineTo(mx + 2, my + 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawArticulatedRider(ctx, ox, oy, headSpringY, suitColor, helmetColor, lean = 0.28) {
    ctx.save();
    ctx.translate(ox, oy + headSpringY);
    ctx.rotate(lean);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, 13);
    ctx.lineTo(7, 20);
    ctx.lineTo(3, 29);
    ctx.stroke();
    ctx.fillStyle = suitColor || '#1e293b';
    ctx.beginPath();
    ctx.roundRect(-5, 1, 10, 14, 4);
    ctx.fill();
    ctx.strokeStyle = suitColor || '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(2, 4);
    ctx.lineTo(15, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(1, -5, 8.2, 6.8, -0.12, 0, Math.PI * 2);
    ctx.fillStyle = helmetColor || '#e2e8f0';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.moveTo(2, -8.5);
    ctx.lineTo(9.2, -6);
    ctx.lineTo(8.2, -2);
    ctx.lineTo(2, -3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  HCR.drawWheel = function (ctx, x, y, r, rot, style) {
    ctx.save();
    ctx.translate(x, y);

    const isBikeThin = style === 'bmx' || style === 'dirtbike' || style === 'chopper';
    const isSuper =
      style === 'hyper_aero' || style === 'chiron' || style === 'pagani' || style === 'jesko' ||
      style === 'valkyrie' || style === 'apollo_ie' || style === 'zenvo' || style === 'nevera' ||
      style === 'laferrari' || style === 'tuatara' || style === 'aventador' || style === 'porsche911' ||
      style === 'audir8' || style === 'midsuper' || style === 'sportscoupe' || style === 'gtr' ||
      style === 'f1' || style === 'delorean' || style === 'rallysedan' || style === 'rallyhatch';

    const tireGrad = ctx.createRadialGradient(0, 0, r * 0.45, 0, 0, r);
    tireGrad.addColorStop(0, '#22252e');
    tireGrad.addColorStop(0.74, '#13151a');
    tireGrad.addColorStop(0.92, '#08090c');
    tireGrad.addColorStop(1, '#1d2028');

    ctx.rotate(rot);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = tireGrad;
    ctx.fill();

    if (
      style === 'monster' || style === 'sherp' || style === 'tractor' ||
      style === 'dirtbike' || style === 'quad' || style === 'buggy' ||
      style === 'hummer' || style === 'gwagon' || style === 'tank' ||
      style === 'snowcat' || style === 'rover' || style === 'jcb' ||
      style === 'tatra8x8' || style === 'raptor' || style === 'nomad'
    ) {
      ctx.fillStyle = '#06070a';
      const lugs = style === 'sherp' || style === 'monster' ? 16 : 12;
      for (let i = 0; i < lugs; i++) {
        const a = (i / lugs) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        ctx.fillRect(-2.2, -r - 1.5, 4.4, 3.4);
        ctx.restore();
      }
    }

    const rimR = r * (isBikeThin ? 0.80 : isSuper ? 0.72 : style === 'sherp' ? 0.40 : 0.58);
    ctx.beginPath();
    ctx.arc(0, 0, rimR, 0, Math.PI * 2);
    ctx.fillStyle = '#090b10';
    ctx.fill();

    if (!isBikeThin && style !== 'sherp' && style !== 'tank') {
      const rotorR = rimR * 0.78;
      const rotorGrad = ctx.createRadialGradient(0, 0, rotorR * 0.2, 0, 0, rotorR);
      rotorGrad.addColorStop(0, '#334155');
      rotorGrad.addColorStop(0.75, '#64748b');
      rotorGrad.addColorStop(1, '#475569');
      ctx.beginPath();
      ctx.arc(0, 0, rotorR, 0, Math.PI * 2);
      ctx.fillStyle = rotorGrad;
      ctx.fill();
    }

    if (style === 'jesko') {
      const discGrad = ctx.createLinearGradient(-rimR, -rimR, rimR, rimR);
      discGrad.addColorStop(0, '#334155');
      discGrad.addColorStop(0.5, '#0f172a');
      discGrad.addColorStop(1, '#1e293b');
      ctx.beginPath();
      ctx.arc(0, 0, rimR, 0, Math.PI * 2);
      ctx.fillStyle = discGrad;
      ctx.fill();
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, rimR, 0, Math.PI * 2);
      ctx.strokeStyle = style === 'rover' ? '#f59e0b' : style === 'tank' ? '#4b5320' : style === 'rallysedan' ? '#facc15' : '#cbd5e1';
      ctx.lineWidth = isBikeThin ? 1.5 : 2.2;
      ctx.stroke();

      const spokes = isBikeThin ? 14 : isSuper ? 10 : style === 'truck' || style === 'bus' ? 6 : 5;
      ctx.strokeStyle = isBikeThin ? '#94a3b8' : style === 'rover' ? '#fbbf24' : style === 'rallysedan' ? '#facc15' : '#cbd5e1';
      ctx.lineWidth = isBikeThin ? 0.9 : isSuper ? 1.4 : 2.2;
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rimR * 0.22, Math.sin(a) * rimR * 0.22);
        ctx.lineTo(Math.cos(a) * rimR * 0.94, Math.sin(a) * rimR * 0.94);
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.arc(0, 0, rimR * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = isSuper ? '#dc2626' : '#334155';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    if (isSuper) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(rimR * 0.52, -rimR * 0.15, rimR * 0.20, -0.7, 0.7);
      ctx.fill();
    }
    if (style === 'f1') {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.84, 0.2, 2.2);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.94, -Math.PI * 0.78, -Math.PI * 0.22);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  };

  function drawSupercarBody(ctx, def, opts = {}) {
    const w = def.chassisWidth;
    const h = def.chassisHeight;
    const acc = def.accent;

    ctx.save();
    ctx.fillStyle = '#070a10';
    ctx.beginPath();
    ctx.moveTo(-w * 0.49, h * 0.18);
    ctx.lineTo(w * 0.52, h * 0.18);
    ctx.lineTo(w * 0.54, h * 0.25);
    ctx.lineTo(-w * 0.51, h * 0.25);
    ctx.closePath();
    ctx.fill();

    drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22, '#0b0f17');

    ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.95, h * 0.24);
    ctx.beginPath();
    if (opts.wedge) {
      ctx.moveTo(-w * 0.49, h * 0.18);
      ctx.lineTo(-w * 0.48, -h * 0.34);
      ctx.lineTo(-w * 0.18, -h * 0.46);
      ctx.lineTo(-w * 0.04, -h * 0.92);
      ctx.lineTo(w * 0.14, -h * 0.90);
      ctx.lineTo(w * 0.51, -h * 0.14);
      ctx.lineTo(w * 0.51, h * 0.18);
    } else if (opts.porsche) {
      ctx.moveTo(-w * 0.48, h * 0.18);
      ctx.lineTo(-w * 0.46, -h * 0.34);
      ctx.bezierCurveTo(-w * 0.30, -h * 0.48, -w * 0.18, -h * 0.94, w * 0.04, -h * 0.94);
      ctx.quadraticCurveTo(w * 0.22, -h * 0.52, w * 0.28, -h * 0.40);
      ctx.bezierCurveTo(w * 0.42, -h * 0.38, w * 0.49, -h * 0.18, w * 0.50, h * 0.18);
    } else {
      ctx.moveTo(-w * 0.48, h * 0.18);
      ctx.lineTo(-w * 0.49, -h * 0.24);
      ctx.quadraticCurveTo(-w * 0.44, -h * 0.44, -w * 0.22, -h * 0.46);
      ctx.bezierCurveTo(-w * 0.12, -h * 0.94, -w * 0.02, -h * 0.96, w * 0.12, -h * 0.90);
      ctx.quadraticCurveTo(w * 0.24, -h * 0.52, w * 0.30, -h * 0.38);
      ctx.bezierCurveTo(w * 0.42, -h * 0.32, w * 0.50, -h * 0.16, w * 0.51, h * 0.18);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.45, -h * 0.30);
    ctx.quadraticCurveTo(0, -h * 0.46, w * 0.47, -h * 0.16);
    ctx.stroke();
    drawDoorDetails(ctx, -w * 0.10, -h * 0.40, w * 0.32, h * 0.52);

    drawGlassGlare(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(-w * 0.14, -h * 0.46);
      ctx.bezierCurveTo(-w * 0.08, -h * 0.86, w * 0.02, -h * 0.88, w * 0.11, -h * 0.83);
      ctx.quadraticCurveTo(w * 0.21, -h * 0.52, w * 0.26, -h * 0.42);
      ctx.closePath();
    });

    ctx.fillStyle = acc;
    ctx.fillRect(w * 0.16, -h * 0.48, 7, 3);

    if (opts.cBar) {
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.moveTo(-w * 0.49, -h * 0.24);
      ctx.quadraticCurveTo(-w * 0.45, -h * 0.44, -w * 0.08, -h * 0.44);
      ctx.lineTo(-w * 0.12, h * 0.18);
      ctx.lineTo(-w * 0.48, h * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-w * 0.02, -h * 0.14, h * 0.56, -Math.PI * 0.52, Math.PI * 0.52, true);
      ctx.stroke();
    }
    if (opts.sideBlade) {
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -h * 0.44);
      ctx.lineTo(-w * 0.06, -h * 0.44);
      ctx.lineTo(-w * 0.10, h * 0.14);
      ctx.lineTo(-w * 0.22, h * 0.14);
      ctx.closePath();
      ctx.fill();
    }
    if (opts.necktie) {
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.moveTo(-w * 0.14, -h * 0.36);
      ctx.lineTo(-w * 0.02, -h * 0.12);
      ctx.lineTo(-w * 0.10, h * 0.14);
      ctx.lineTo(-w * 0.22, -h * 0.10);
      ctx.closePath();
      ctx.fill();
    }
    if (opts.venturi) {
      ctx.fillStyle = '#05070c';
      ctx.beginPath();
      ctx.moveTo(-w * 0.26, h * 0.18);
      ctx.quadraticCurveTo(0, -h * 0.18, w * 0.24, h * 0.18);
      ctx.closePath();
      ctx.fill();
    }
    if (opts.dorsalFin) {
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.moveTo(-w * 0.08, -h * 0.88);
      ctx.lineTo(-w * 0.42, -h * 0.44);
      ctx.lineTo(-w * 0.16, -h * 0.44);
      ctx.closePath();
      ctx.fill();
    }
    if (opts.twinFins) {
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.moveTo(-w * 0.22, -h * 0.46);
      ctx.lineTo(-w * 0.46, -h * 0.92);
      ctx.lineTo(-w * 0.48, -h * 0.32);
      ctx.closePath();
      ctx.fill();
    }
    if (opts.roofScoop) {
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.roundRect(-w * 0.08, -h * 1.05, 16, 6, 2);
      ctx.fill();
    }
    if (opts.wing) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-w * 0.44, -h * 0.88, 3, h * 0.50);
      ctx.save();
      ctx.translate(-w * 0.43, -h * 0.90);
      if (opts.tiltedWing) ctx.rotate(-0.18);
      ctx.fillRect(-16, -2.5, 28, 4.5);
      ctx.fillStyle = acc;
      ctx.fillRect(-16, -2.5, 5, 8);
      ctx.restore();
    }

    if (!opts.sideBlade && !opts.venturi && !opts.cBar) {
      ctx.fillStyle = '#05070c';
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -h * 0.28);
      ctx.lineTo(-w * 0.04, -h * 0.24);
      ctx.lineTo(-w * 0.08, h * 0.05);
      ctx.lineTo(-w * 0.22, h * 0.05);
      ctx.closePath();
      ctx.fill();
    }

    drawLightClusters(ctx, w * 0.43, -h * 0.18, -w * 0.49, -h * 0.24);
    ctx.restore();
  }

  HCR.drawVehicleBody = function (ctx, def, headSpringY) {
    const w = def.chassisWidth;
    const h = def.chassisHeight;

    ctx.save();
    const shadow = ctx.createRadialGradient(0, 32, 10, 0, 32, w * 0.55);
    shadow.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
    shadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(0, 32, w * 0.55, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const isOpenRider =
      def.style === 'bmx' || def.style === 'vespa' || def.style === 'quad' ||
      def.style === 'dirtbike' || def.style === 'chopper' || def.style === 'buggy' ||
      def.style === 'golfcart' || def.style === 'unicycle' || def.style === 'gokart' ||
      def.style === 'nomad' || def.style === 'hoverbike' || def.style === 'gyro' ||
      def.style === 'f1';

    if (isOpenRider) {
      drawArticulatedRider(
        ctx, def.driverOffset.x, def.driverOffset.y, headSpringY, '#1e293b', def.accent,
        def.style === 'dirtbike' || def.style === 'bmx' ? 0.35 : 0.16
      );
    }

    ctx.save();
    switch (def.style) {
      case 'bmx': {
        const hb = w * 0.38;
        ctx.strokeStyle = makeMetallicPaint(ctx, def.color, -20, 14);
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-hb, 12);
        ctx.lineTo(-4, 12);
        ctx.lineTo(w * 0.22, -16);
        ctx.lineTo(-w * 0.14, -14);
        ctx.closePath();
        ctx.moveTo(-4, 12);
        ctx.lineTo(-w * 0.16, -18);
        ctx.stroke();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(-4, 12, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, -26);
        ctx.lineTo(hb, 12);
        ctx.moveTo(w * 0.14, -26);
        ctx.lineTo(w * 0.22, -26);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.22, -20, 15, 4);
        break;
      }

      case 'vespa': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -24, 14);
        ctx.beginPath();
        ctx.moveTo(-w * 0.42, 8);
        ctx.bezierCurveTo(-w * 0.34, -20, -w * 0.12, -18, -w * 0.02, -8);
        ctx.lineTo(w * 0.14, 10);
        ctx.lineTo(w * 0.24, -22);
        ctx.lineTo(w * 0.34, -20);
        ctx.lineTo(w * 0.30, 12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.roundRect(-w * 0.28, -17, 25, 6, 3);
        ctx.fill();
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(w * 0.30, -22, 4, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'quad': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -20, 10);
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, -2);
        ctx.lineTo(-w * 0.34, -18);
        ctx.lineTo(w * 0.34, -18);
        ctx.lineTo(w * 0.46, -2);
        ctx.lineTo(w * 0.36, 10);
        ctx.lineTo(-w * 0.36, 10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.22, -22, 30, 5);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, -18);
        ctx.lineTo(w * 0.24, -30);
        ctx.stroke();
        break;
      }

      case 'dirtbike': {
        const hb = w * 0.40;
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-hb, 12);
        ctx.lineTo(0, -12);
        ctx.lineTo(w * 0.26, -24);
        ctx.lineTo(hb, 12);
        ctx.stroke();
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -18, 0);
        ctx.beginPath();
        ctx.moveTo(-w * 0.46, -12);
        ctx.quadraticCurveTo(0, -20, w * 0.46, -10);
        ctx.lineTo(w * 0.22, -6);
        ctx.lineTo(-w * 0.16, -6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.24, -18, 28, 5);
        break;
      }

      case 'golfcart': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h, 12);
        ctx.beginPath();
        ctx.roundRect(-w * 0.44, -h * 0.16, w * 0.88, h * 0.40, 6);
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-w * 0.36, -h * 0.16);
        ctx.lineTo(-w * 0.34, -h * 0.86);
        ctx.moveTo(w * 0.24, -h * 0.16);
        ctx.lineTo(w * 0.20, -h * 0.86);
        ctx.stroke();
        ctx.fillStyle = def.accent;
        ctx.fillRect(-w * 0.38, -h * 0.92, w * 0.64, 6);
        break;
      }

      case 'chopper': {
        const hb = w * 0.42;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, -32);
        ctx.lineTo(hb, 14);
        ctx.stroke();
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -22, 0);
        ctx.beginPath();
        ctx.ellipse(w * 0.04, -14, 18, 8, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = def.accent;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-w * 0.44, 6, 46, 4);
        ctx.fillRect(-w * 0.30, -12, 26, 6);
        break;
      }

      case 'buggy':
      case 'nomad': {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.34, 2, w * 0.68, 10);
        ctx.strokeStyle = def.color;
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(-w * 0.42, 12);
        ctx.lineTo(-w * 0.34, -h * 0.88);
        ctx.lineTo(w * 0.16, -h * 0.88);
        ctx.lineTo(w * 0.42, 4);
        ctx.lineTo(w * 0.42, 12);
        ctx.closePath();
        ctx.stroke();
        break;
      }

      case 'hovercraft': {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(-w * 0.48, 0, w * 0.96, 18, 9);
        ctx.fill();
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -18, 4);
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, 2);
        ctx.lineTo(-w * 0.40, -16);
        ctx.lineTo(w * 0.36, -16);
        ctx.lineTo(w * 0.46, 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = def.accent;
        ctx.fillRect(-w * 0.42, -h * 0.92, 18, 28);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.39, -h * 0.84, 12, 18);
        break;
      }

      case 'cybertruck': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        const steel = ctx.createLinearGradient(0, -h, 0, h * 0.25);
        steel.addColorStop(0, '#f1f5f9');
        steel.addColorStop(0.45, '#94a3b8');
        steel.addColorStop(0.50, '#cbd5e1');
        steel.addColorStop(1, '#475569');
        ctx.fillStyle = steel;
        ctx.beginPath();
        ctx.moveTo(-w * 0.48, h * 0.18);
        ctx.lineTo(-w * 0.48, -h * 0.40);
        ctx.lineTo(w * 0.04, -h * 0.94);
        ctx.lineTo(w * 0.48, -h * 0.20);
        ctx.lineTo(w * 0.48, h * 0.18);
        ctx.closePath();
        ctx.fill();
        drawDoorDetails(ctx, -w * 0.12, -h * 0.40, w * 0.34, h * 0.50);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.14, -h * 0.42);
          ctx.lineTo(w * 0.04, -h * 0.82);
          ctx.lineTo(w * 0.30, -h * 0.36);
          ctx.closePath();
        });
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(w * 0.44, -h * 0.20, 6, 3);
        break;
      }

      case 'hummer': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.95, h * 0.22);
        ctx.beginPath();
        ctx.roundRect(-w * 0.49, -h * 0.48, w * 0.98, h * 0.66, 3);
        ctx.fill();
        ctx.fillRect(-w * 0.45, -h * 0.90, w * 0.70, h * 0.44);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-w * 0.24, -h * 0.38, w * 0.46, h * 0.44);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.40, -h * 0.82, w * 0.16, h * 0.26);
          ctx.rect(-w * 0.18, -h * 0.82, w * 0.19, h * 0.26);
          ctx.rect(w * 0.06, -h * 0.82, w * 0.16, h * 0.26);
        });
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(w * 0.44, -h * 0.40, 6, 4);
        break;
      }

      case 'cullinan': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.95, h * 0.22);
        ctx.beginPath();
        ctx.moveTo(-w * 0.48, h * 0.18);
        ctx.lineTo(-w * 0.48, -h * 0.42);
        ctx.lineTo(-w * 0.38, -h * 0.92);
        ctx.lineTo(w * 0.18, -h * 0.92);
        ctx.lineTo(w * 0.26, -h * 0.44);
        ctx.lineTo(w * 0.48, -h * 0.40);
        ctx.lineTo(w * 0.48, h * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-w * 0.06, -h * 0.34, 8, 2.5);
        ctx.fillRect(w * 0.04, -h * 0.34, 8, 2.5);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.34, -h * 0.84, w * 0.18, h * 0.34);
          ctx.rect(-w * 0.12, -h * 0.84, w * 0.17, h * 0.34);
          ctx.rect(w * 0.08, -h * 0.84, w * 0.14, h * 0.34);
        });
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(w * 0.45, -h * 0.38, 4.5, 22);
        ctx.fillRect(w * 0.44, -h * 0.48, 3, 6);
        drawLightClusters(ctx, w * 0.44, -h * 0.26, -w * 0.48, -h * 0.28);
        break;
      }

      case 'gwagon':
      case 'jimny': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.95, h * 0.22);
        ctx.fillRect(-w * 0.46, -h * 0.40, w * 0.92, h * 0.60);
        ctx.fillRect(-w * 0.44, -h * 0.94, w * 0.64, h * 0.56);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-w * 0.45, -h * 0.95, w * 0.66, 2);
        ctx.fillRect(w * 0.08, -h * 0.30, 3, 3);
        ctx.fillRect(w * 0.08, -h * 0.14, 3, 3);
        drawDoorDetails(ctx, -w * 0.14, -h * 0.36, w * 0.32, h * 0.48);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.39, -h * 0.86, w * 0.18, h * 0.38);
          ctx.rect(-w * 0.17, -h * 0.86, w * 0.18, h * 0.38);
          ctx.rect(w * 0.05, -h * 0.86, w * 0.14, h * 0.38);
        });
        if (def.style === 'gwagon') {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(-w * 0.18, h * 0.16, 12, 4);
          ctx.fillStyle = '#f97316';
          ctx.fillRect(w * 0.36, -h * 0.45, 5, 3);
        }
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-w * 0.53, -h * 0.58, 10, 28);
        drawLightClusters(ctx, w * 0.44, -h * 0.24, -w * 0.47, -h * 0.24);
        break;
      }

      case 'luxsuv': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.95, h * 0.22);
        ctx.beginPath();
        ctx.moveTo(-w * 0.47, h * 0.18);
        ctx.lineTo(-w * 0.46, -h * 0.42);
        ctx.lineTo(-w * 0.38, -h * 0.90);
        ctx.lineTo(w * 0.14, -h * 0.90);
        ctx.lineTo(w * 0.26, -h * 0.42);
        ctx.lineTo(w * 0.48, -h * 0.36);
        ctx.lineTo(w * 0.48, h * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.22, h * 0.16, w * 0.44, 4);
        drawDoorDetails(ctx, -w * 0.14, -h * 0.38, w * 0.34, h * 0.50);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.36, -h * 0.48);
          ctx.lineTo(-w * 0.34, -h * 0.82);
          ctx.lineTo(w * 0.12, -h * 0.82);
          ctx.lineTo(w * 0.23, -h * 0.44);
          ctx.closePath();
        });
        drawLightClusters(ctx, w * 0.45, -h * 0.24, -w * 0.47, -h * 0.24);
        break;
      }

      case 'gtr': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.22);
        ctx.beginPath();
        ctx.moveTo(-w * 0.48, h * 0.20);
        ctx.lineTo(-w * 0.46, -h * 0.42);
        ctx.lineTo(-w * 0.24, -h * 0.46);
        ctx.lineTo(-w * 0.14, -h * 0.88);
        ctx.lineTo(w * 0.10, -h * 0.88);
        ctx.lineTo(w * 0.24, -h * 0.38);
        ctx.lineTo(w * 0.49, -h * 0.24);
        ctx.lineTo(w * 0.49, h * 0.20);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(w * 0.18, -h * 0.24, 3, 14);
        drawDoorDetails(ctx, -w * 0.12, -h * 0.38, w * 0.30, h * 0.50);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.22, -h * 0.44);
          ctx.lineTo(-w * 0.12, -h * 0.80);
          ctx.lineTo(w * 0.08, -h * 0.80);
          ctx.lineTo(w * 0.20, -h * 0.42);
          ctx.closePath();
        });
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.46, -h * 0.78, 4, 18);
        ctx.fillRect(-w * 0.50, -h * 0.82, 16, 4.5);
        drawLightClusters(ctx, w * 0.44, -h * 0.20, -w * 0.48, -h * 0.24);
        break;
      }

      case 'maybach': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.22);
        ctx.beginPath();
        ctx.moveTo(-w * 0.49, h * 0.20);
        ctx.lineTo(-w * 0.48, -h * 0.38);
        ctx.lineTo(-w * 0.34, -h * 0.42);
        ctx.lineTo(-w * 0.20, -h * 0.88);
        ctx.lineTo(w * 0.14, -h * 0.88);
        ctx.lineTo(w * 0.26, -h * 0.40);
        ctx.lineTo(w * 0.49, -h * 0.30);
        ctx.lineTo(w * 0.49, h * 0.20);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = makeMetallicPaint(ctx, def.accent, -h * 0.9, -h * 0.1);
        ctx.fillRect(-w * 0.46, -h * 0.38, w * 0.92, h * 0.20);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.28, -h * 0.42);
          ctx.lineTo(-w * 0.17, -h * 0.80);
          ctx.lineTo(w * 0.12, -h * 0.80);
          ctx.lineTo(w * 0.22, -h * 0.42);
          ctx.closePath();
        });
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-w * 0.02, -h * 0.82, 4, h * 0.40);
        drawLightClusters(ctx, w * 0.44, -h * 0.20, -w * 0.48, -h * 0.22);
        break;
      }

      case 'sportscoupe':
      case 'rallysedan': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.22);
        ctx.beginPath();
        ctx.moveTo(-w * 0.48, h * 0.20);
        ctx.lineTo(-w * 0.47, -h * 0.36);
        ctx.quadraticCurveTo(-w * 0.34, -h * 0.42, -w * 0.18, -h * 0.88);
        ctx.lineTo(w * 0.12, -h * 0.88);
        ctx.quadraticCurveTo(w * 0.22, -h * 0.44, w * 0.28, -h * 0.38);
        ctx.quadraticCurveTo(w * 0.44, -h * 0.32, w * 0.49, h * 0.20);
        ctx.closePath();
        ctx.fill();
        drawDoorDetails(ctx, -w * 0.12, -h * 0.38, w * 0.34, h * 0.50);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.24, -h * 0.42);
          ctx.lineTo(-w * 0.14, -h * 0.80);
          ctx.lineTo(w * 0.10, -h * 0.80);
          ctx.lineTo(w * 0.22, -h * 0.42);
          ctx.closePath();
        });
        if (def.style === 'rallysedan') {
          ctx.fillStyle = def.color;
          ctx.fillRect(-w * 0.46, -h * 0.80, 4, 20);
          ctx.fillRect(-w * 0.50, -h * 0.84, 18, 4.5);
        }
        drawLightClusters(ctx, w * 0.44, -h * 0.20, -w * 0.48, -h * 0.22);
        break;
      }

      case 'rallyhatch': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.2);
        ctx.beginPath();
        ctx.moveTo(-w * 0.47, h * 0.20);
        ctx.lineTo(-w * 0.46, -h * 0.34);
        ctx.lineTo(-w * 0.32, -h * 0.88);
        ctx.lineTo(w * 0.14, -h * 0.88);
        ctx.lineTo(w * 0.28, -h * 0.36);
        ctx.lineTo(w * 0.48, -h * 0.24);
        ctx.lineTo(w * 0.49, h * 0.20);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = def.accent;
        ctx.fillRect(-w * 0.45, -h * 0.14, w * 0.90, 5);
        drawDoorDetails(ctx, -w * 0.10, -h * 0.36, w * 0.30, h * 0.48);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.32, -h * 0.40);
          ctx.lineTo(-w * 0.28, -h * 0.80);
          ctx.lineTo(w * 0.12, -h * 0.80);
          ctx.lineTo(w * 0.24, -h * 0.40);
          ctx.closePath();
        });
        drawLightClusters(ctx, w * 0.44, -h * 0.20, -w * 0.48, -h * 0.22);
        break;
      }

      case 'delorean': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        const steel = ctx.createLinearGradient(0, -h, 0, h * 0.22);
        steel.addColorStop(0, '#f8fafc');
        steel.addColorStop(0.5, '#94a3b8');
        steel.addColorStop(1, '#475569');
        ctx.fillStyle = steel;
        ctx.beginPath();
        ctx.moveTo(-w * 0.48, h * 0.18);
        ctx.lineTo(-w * 0.46, -h * 0.36);
        ctx.lineTo(-w * 0.14, -h * 0.88);
        ctx.lineTo(w * 0.12, -h * 0.88);
        ctx.lineTo(w * 0.48, -h * 0.14);
        ctx.lineTo(w * 0.48, h * 0.18);
        ctx.closePath();
        ctx.fill();
        drawDoorDetails(ctx, -w * 0.12, -h * 0.40, w * 0.34, h * 0.50);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.moveTo(-w * 0.14, -h * 0.42);
          ctx.lineTo(-w * 0.10, -h * 0.80);
          ctx.lineTo(w * 0.10, -h * 0.80);
          ctx.lineTo(w * 0.24, -h * 0.42);
          ctx.closePath();
        });
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.44, -h * 0.42, w * 0.26, 8);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(-w * 0.48, -h * 0.22, 6, 4);
        break;
      }

      case 'raptor': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.2);
        ctx.fillRect(-w * 0.48, -h * 0.42, w * 0.96, h * 0.60);
        ctx.fillRect(-w * 0.08, -h * 0.92, w * 0.36, h * 0.52);
        drawDoorDetails(ctx, -w * 0.06, -h * 0.38, w * 0.32, h * 0.50);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.04, -h * 0.84, w * 0.28, h * 0.36);
        });
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.46, -h * 0.34, w * 0.32, 6);
        drawLightClusters(ctx, w * 0.44, -h * 0.24, -w * 0.48, -h * 0.24);
        break;
      }

      case 'sherp': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, 0);
        ctx.beginPath();
        ctx.roundRect(-w * 0.42, -h * 0.86, w * 0.84, h * 0.76, 6);
        ctx.fill();
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(w * 0.08, -h * 0.78, w * 0.28, h * 0.32);
          ctx.rect(-w * 0.32, -h * 0.78, w * 0.32, h * 0.28);
        });
        break;
      }

      case 'tractor': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.5, 10);
        ctx.fillRect(-w * 0.10, -h * 0.46, w * 0.56, h * 0.54);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.40, -h * 0.96, w * 0.36, h * 0.86);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.36, -h * 0.88, w * 0.28, h * 0.40);
        });
        ctx.fillStyle = '#475569';
        ctx.fillRect(w * 0.28, -h * 0.92, 5, 24);
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(w * 0.42, -h * 0.36, 5, 10);
        break;
      }

      case 'ambulance': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, '#f8fafc', -h * 0.9, h * 0.2);
        ctx.beginPath();
        ctx.roundRect(-w * 0.48, -h * 0.86, w * 0.70, h * 1.04, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.22, -h * 0.82);
        ctx.lineTo(w * 0.36, -h * 0.82);
        ctx.lineTo(w * 0.48, -h * 0.34);
        ctx.lineTo(w * 0.48, h * 0.18);
        ctx.lineTo(w * 0.22, h * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-w * 0.48, -h * 0.24, w * 0.96, 8);
        ctx.fillRect(-w * 0.20, -h * 0.66, 8, 24);
        ctx.fillRect(-w * 0.28, -h * 0.58, 24, 8);
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(w * 0.22, -h * 0.96, 12, 6);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(w * 0.25, -h * 0.74, 16, 18);
        });
        break;
      }

      case 'snowcat': {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(-w * 0.46, 2, w * 0.90, 18, 9);
        ctx.fill();
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.85, 0);
        ctx.fillRect(-w * 0.42, -h * 0.84, w * 0.78, h * 0.84);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(w * 0.08, -h * 0.76, w * 0.24, h * 0.36);
        });
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.moveTo(w * 0.44, -10);
        ctx.lineTo(w * 0.56, 16);
        ctx.lineTo(w * 0.44, 18);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'semitruck': {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.48, h * 0.14, w * 0.96, 8);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.15);
        ctx.fillRect(-w * 0.22, -h * 0.88, w * 0.46, h * 1.02);
        ctx.beginPath();
        ctx.moveTo(w * 0.24, -h * 0.50);
        ctx.lineTo(w * 0.48, -h * 0.36);
        ctx.lineTo(w * 0.48, h * 0.14);
        ctx.lineTo(w * 0.24, h * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-w * 0.26, -h * 0.98, 5, h * 0.90);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(w * 0.06, -h * 0.78, 16, 20);
        });
        break;
      }

      case 'monster': {
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3.5;
        ctx.strokeRect(-w * 0.36, -6, w * 0.72, 18);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h, -h * 0.1);
        ctx.fillRect(-w * 0.46, -h * 0.56, w * 0.92, h * 0.44);
        ctx.fillRect(-w * 0.18, -h * 0.98, w * 0.36, h * 0.44);
        ctx.fillStyle = def.accent;
        ctx.fillRect(-w * 0.44, -h * 0.42, w * 0.88, 6);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.12, -h * 0.90, w * 0.24, h * 0.30);
        });
        break;
      }

      case 'dragster': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -22, 12);
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, 10);
        ctx.lineTo(-w * 0.44, -18);
        ctx.lineTo(-w * 0.08, -20);
        ctx.lineTo(w * 0.52, 4);
        ctx.lineTo(w * 0.52, 12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, -14);
        ctx.lineTo(-w * 0.64, -4);
        ctx.lineTo(-w * 0.44, 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, -10);
        ctx.lineTo(-w * 0.56, -4);
        ctx.lineTo(-w * 0.44, 2);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'jcb': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.5, 10);
        ctx.fillRect(-w * 0.28, -h * 0.44, w * 0.60, h * 0.54);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.16, -h * 0.94, w * 0.34, h * 0.52);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.12, -h * 0.86, w * 0.26, h * 0.36);
        });
        drawHydraulicArm(ctx, w * 0.18, -h * 0.24, w * 0.48, h * 0.12, '#eab308');
        ctx.fillStyle = '#334155';
        ctx.fillRect(w * 0.44, -4, 14, 20);
        drawHydraulicArm(ctx, -w * 0.26, -h * 0.20, -w * 0.48, -h * 0.78, '#eab308');
        drawHydraulicArm(ctx, -w * 0.48, -h * 0.78, -w * 0.58, -h * 0.34, '#eab308');
        break;
      }

      case 'bus': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.95, h * 0.2);
        ctx.beginPath();
        ctx.roundRect(-w * 0.49, -h * 0.94, w * 0.98, h * 1.12, 6);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.49, -h * 0.24, w * 0.98, 5);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          for (let wx = -w * 0.43; wx < w * 0.36; wx += 24) {
            ctx.rect(wx, -h * 0.84, 18, 16);
            ctx.rect(wx, -h * 0.48, 18, 16);
          }
        });
        break;
      }

      case 'firetruck': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.8, h * 0.2);
        ctx.beginPath();
        ctx.roundRect(-w * 0.49, -h * 0.74, w * 0.98, h * 0.92, 5);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-w * 0.42, -h * 0.54, w * 0.54, h * 0.52);
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3;
        ctx.strokeRect(-w * 0.46, -h * 0.90, w * 0.72, 9);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(w * 0.28, -h * 0.64, 18, 22);
        });
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(w * 0.22, -h * 0.84, 14, 6);
        break;
      }

      case 'tatra8x8': {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.49, h * 0.14, w * 0.98, 8);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, h * 0.15);
        ctx.fillRect(-w * 0.49, -h * 0.78, w * 0.68, h * 0.92);
        ctx.fillRect(w * 0.22, -h * 0.86, w * 0.27, h * 1.00);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(w * 0.32, -h * 0.76, w * 0.15, h * 0.34);
        });
        HCR.drawWheel(ctx, -w * 0.16, 22, def.wheelRadius * 0.92, 0, 'truck');
        HCR.drawWheel(ctx, w * 0.14, 22, def.wheelRadius * 0.92, 0, 'truck');
        break;
      }

      case 'unicycle': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -18, 10);
        ctx.beginPath();
        ctx.roundRect(-w * 0.44, -6, w * 0.88, 12, 6);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(0, 6, 16, Math.PI, 0);
        ctx.fill();
        break;
      }

      case 'gokart': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -16, 10);
        ctx.fillRect(-w * 0.44, 2, w * 0.88, 9);
        ctx.beginPath();
        ctx.moveTo(w * 0.16, -12);
        ctx.lineTo(w * 0.48, 2);
        ctx.lineTo(w * 0.48, 11);
        ctx.lineTo(w * 0.16, 11);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.34, -8, 18, 12);
        break;
      }

      case 'tug': {
        drawWheelArches(ctx, def.wheelBase, def.wheelRadius, 22);
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.8, h * 0.2);
        ctx.beginPath();
        ctx.roundRect(-w * 0.46, -h * 0.56, w * 0.92, h * 0.74, 5);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.50, h * 0.04, 12, 10);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(w * 0.43, -h * 0.36, 5, 8);
        break;
      }

      case 'forklift': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.5, 16);
        ctx.beginPath();
        ctx.roundRect(-w * 0.44, -h * 0.36, w * 0.64, h * 0.52, 5);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.strokeRect(-w * 0.32, -h * 0.94, w * 0.42, h * 0.58);
        ctx.fillStyle = '#334155';
        ctx.fillRect(w * 0.22, -h * 0.98, 7, h * 1.14);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(w * 0.28, h * 0.06, w * 0.28, 6);
        break;
      }

      case 'roller': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.9, 10);
        ctx.fillRect(-w * 0.44, -h * 0.44, w * 0.58, h * 0.54);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-w * 0.34, -h * 0.94, w * 0.34, h * 0.52);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.rect(-w * 0.30, -h * 0.86, w * 0.26, h * 0.36);
        });
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.arc(w * 0.32, 10, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 'midsuper':
      case 'hyper_aero':
        drawSupercarBody(ctx, def, { wing: def.id === 'yangwang_u9' || def.id === 'mclaren_p1' });
        break;
      case 'audir8':
        drawSupercarBody(ctx, def, { sideBlade: true });
        break;
      case 'porsche911':
        drawSupercarBody(ctx, def, { porsche: true, wing: true });
        break;
      case 'aventador':
        drawSupercarBody(ctx, def, { wedge: true, wing: true });
        break;
      case 'laferrari':
      case 'tuatara':
        drawSupercarBody(ctx, def, { twinFins: def.style === 'tuatara' });
        break;
      case 'nevera':
        drawSupercarBody(ctx, def, { necktie: true });
        break;
      case 'apollo_ie':
        drawSupercarBody(ctx, def, { wedge: true, dorsalFin: true, wing: true });
        break;
      case 'zenvo':
        drawSupercarBody(ctx, def, { roofScoop: true, wing: true, tiltedWing: true });
        break;
      case 'valkyrie':
        drawSupercarBody(ctx, def, { venturi: true });
        break;
      case 'jesko':
        drawSupercarBody(ctx, def, { twinFins: true });
        break;
      case 'pagani':
        drawSupercarBody(ctx, def, { roofScoop: true, wing: true });
        break;
      case 'chiron':
        drawSupercarBody(ctx, def, { cBar: true });
        break;

      case 'f1': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -28, 12);
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, 12);
        ctx.lineTo(-w * 0.42, -20);
        ctx.lineTo(-w * 0.08, -28);
        ctx.lineTo(w * 0.14, -12);
        ctx.lineTo(w * 0.52, 6);
        ctx.lineTo(w * 0.52, 14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-w * 0.08, -20);
        ctx.quadraticCurveTo(w * 0.06, -24, w * 0.14, -12);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(w * 0.44, 6, 16, 6);
        ctx.fillRect(-w * 0.48, -32, 4, 22);
        ctx.fillRect(-w * 0.52, -36, 18, 5);
        break;
      }

      case 'hoverbike': {
        ctx.fillStyle = makeMetallicPaint(ctx, '#1e293b', -22, 10);
        ctx.beginPath();
        ctx.moveTo(-w * 0.44, -4);
        ctx.lineTo(-w * 0.24, -20);
        ctx.lineTo(w * 0.36, -14);
        ctx.lineTo(w * 0.48, 4);
        ctx.lineTo(-w * 0.36, 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.ellipse(-w * 0.32, 8, 14, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(w * 0.32, 8, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'gyro': {
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.5, 14);
        ctx.beginPath();
        ctx.ellipse(w * 0.05, -4, w * 0.34, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-w * 0.06, -14);
        ctx.lineTo(-w * 0.06, -h * 1.05);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-w * 0.56, -h * 1.08, w * 1.04, 4);
        ctx.fillStyle = def.color;
        ctx.beginPath();
        ctx.moveTo(-w * 0.28, -4);
        ctx.lineTo(-w * 0.48, -h * 0.72);
        ctx.lineTo(-w * 0.42, 4);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'tank': {
        ctx.fillStyle = '#1c1e16';
        ctx.beginPath();
        ctx.roundRect(-w * 0.48, 0, w * 0.96, 20, 9);
        ctx.fill();
        for (let rwx = -w * 0.40; rwx <= w * 0.40; rwx += w * 0.13) {
          ctx.fillStyle = '#3f4238';
          ctx.beginPath();
          ctx.arc(rwx, 10, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = makeMetallicPaint(ctx, def.color, -h * 0.85, 0);
        ctx.fillRect(-w * 0.46, -h * 0.38, w * 0.92, h * 0.42);
        ctx.beginPath();
        ctx.moveTo(-w * 0.34, -h * 0.38);
        ctx.lineTo(-w * 0.28, -h * 0.82);
        ctx.lineTo(w * 0.14, -h * 0.82);
        ctx.lineTo(w * 0.30, -h * 0.56);
        ctx.lineTo(w * 0.24, -h * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#4b5320';
        ctx.fillRect(w * 0.24, -h * 0.66, w * 0.44, 7);
        ctx.fillRect(w * 0.40, -h * 0.68, 12, 11);
        break;
      }

      case 'rover': {
        ctx.fillStyle = makeMetallicPaint(ctx, '#e2e8f0', -h * 0.75, 0);
        ctx.beginPath();
        ctx.roundRect(-w * 0.44, -h * 0.72, w * 0.88, h * 0.74, 10);
        ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-w * 0.34, -h * 0.36, w * 0.42, h * 0.30);
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(-w * 0.40, -h * 0.92, w * 0.50, 9);
        drawGlassGlare(ctx, () => {
          ctx.beginPath();
          ctx.arc(w * 0.24, -h * 0.44, 16, -Math.PI * 0.5, Math.PI * 0.5);
          ctx.closePath();
        });
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-w * 0.34, -h * 0.72);
        ctx.lineTo(-w * 0.38, -h * 1.02);
        ctx.stroke();
        break;
      }
    }
    ctx.restore();
  };
})(window.HCR);
