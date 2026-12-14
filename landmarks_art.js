window.HCR = window.HCR || {};

(function (HCR) {
  function drawSnowPeak(ctx, x, baseY, w, h, bodyColor, snowColor = '#f8fafc') {
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.5, baseY);
    ctx.lineTo(x, baseY - h);
    ctx.lineTo(x + w * 0.06, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x + w * 0.5, baseY);
    ctx.lineTo(x + w * 0.06, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = snowColor;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x - w * 0.21, baseY - h * 0.56);
    ctx.lineTo(x - w * 0.06, baseY - h * 0.63);
    ctx.lineTo(x + w * 0.04, baseY - h * 0.52);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x + w * 0.04, baseY - h * 0.52);
    ctx.lineTo(x + w * 0.20, baseY - h * 0.59);
    ctx.closePath();
    ctx.fill();
  }

  function drawSkyscraper(ctx, x, baseY, w, h, color, winColor = 'rgba(253, 224, 71, 0.65)') {
    const g = ctx.createLinearGradient(x, baseY - h, x + w, baseY);
    g.addColorStop(0, color);
    g.addColorStop(1, '#090d16');
    ctx.fillStyle = g;
    ctx.fillRect(x, baseY - h, w, h);
    ctx.fillStyle = winColor;
    for (let wy = baseY - h + 8; wy < baseY - 10; wy += 9) {
      for (let wx = x + 4; wx < x + w - 5; wx += 7) {
        if (((wx + wy) % 3) !== 0) ctx.fillRect(wx, wy, 3.5, 5);
      }
    }
  }

  function drawPine(ctx, x, baseY, s = 1, color = '#14532d') {
    ctx.fillStyle = color;
    for (let i = 0; i < 3; i++) {
      const y = baseY - i * 11 * s;
      const w = (16 - i * 3.5) * s;
      ctx.beginPath();
      ctx.moveTo(x - w, y);
      ctx.lineTo(x, y - 18 * s);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawPalm(ctx, x, baseY, h = 54) {
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + 8, baseY - h * 0.5, x + 4, baseY - h);
    ctx.stroke();
    ctx.fillStyle = '#15803d';
    for (let a = -2.2; a <= 1.0; a += 0.65) {
      ctx.beginPath();
      ctx.ellipse(x + 4 + Math.cos(a) * 14, baseY - h + Math.sin(a) * 6, 15, 3.5, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLandmarkAt(ctx, theme, x, baseY, slot, timeSec) {
    ctx.save();
    switch (theme) {
      case 'swiss_alps':
        drawSnowPeak(ctx, x - 95, baseY, 130, 125, '#2563eb', '#f8fafc');
        drawSnowPeak(ctx, x + 15, baseY, 165, 175, '#1d4ed8', '#f8fafc');
        drawSnowPeak(ctx, x + 125, baseY, 120, 110, '#0284c7', '#f8fafc');
        ctx.fillStyle = '#b45309';
        ctx.fillRect(x - 165, baseY - 34, 150, 8);
        for (let vx = -155; vx <= -35; vx += 30) {
          ctx.fillRect(x + vx, baseY - 26, 10, 26);
        }
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 75, baseY - 28, 42, 28);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(x + 68, baseY - 28);
        ctx.lineTo(x + 96, baseY - 48);
        ctx.lineTo(x + 124, baseY - 28);
        ctx.closePath();
        ctx.fill();
        drawPine(ctx, x + 52, baseY, 1.15, '#15803d');
        drawPine(ctx, x + 135, baseY, 1.0, '#166534');
        break;

      case 'mount_fuji':
        ctx.fillStyle = '#4f46e5';
        ctx.beginPath();
        ctx.moveTo(x - 165, baseY);
        ctx.quadraticCurveTo(x - 65, baseY - 45, x - 32, baseY - 148);
        ctx.lineTo(x + 32, baseY - 148);
        ctx.quadraticCurveTo(x + 65, baseY - 45, x + 165, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fdf2f8';
        ctx.beginPath();
        ctx.moveTo(x - 62, baseY - 94);
        ctx.lineTo(x - 32, baseY - 148);
        ctx.lineTo(x + 32, baseY - 148);
        ctx.lineTo(x + 62, baseY - 94);
        ctx.lineTo(x + 34, baseY - 84);
        ctx.lineTo(x + 12, baseY - 96);
        ctx.lineTo(x - 12, baseY - 82);
        ctx.lineTo(x - 36, baseY - 94);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.fillRect(x - 170, baseY - 10, 340, 10);
        ctx.fillStyle = '#dc2626';
        for (let tier = 0; tier < 5; tier++) {
          const ty = baseY - 18 - tier * 15;
          const tw = 34 - tier * 4;
          ctx.fillRect(x - 105 - tw * 0.35, ty, tw * 0.7, 12);
          ctx.beginPath();
          ctx.moveTo(x - 105 - tw * 0.65, ty);
          ctx.lineTo(x - 105, ty - 7);
          ctx.lineTo(x - 105 + tw * 0.65, ty);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + 82, baseY - 46, 6, 46);
        ctx.fillRect(x + 114, baseY - 46, 6, 46);
        ctx.fillRect(x + 72, baseY - 48, 58, 6);
        ctx.fillRect(x + 76, baseY - 37, 50, 4);
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(x - 55, baseY - 26, 20, 0, Math.PI * 2);
        ctx.arc(x + 55, baseY - 24, 18, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'banff':
        drawSnowPeak(ctx, x - 40, baseY, 150, 135, '#2563eb');
        drawSnowPeak(ctx, x + 55, baseY, 140, 120, '#0284c7');
        ctx.fillStyle = 'rgba(20, 184, 166, 0.60)';
        ctx.fillRect(x - 160, baseY - 12, 320, 12);
        drawPine(ctx, x - 110, baseY, 1.2, '#065f46');
        break;

      case 'patagonia':
        drawSnowPeak(ctx, x - 50, baseY, 55, 145, '#4338ca', '#e2e8f0');
        drawSnowPeak(ctx, x, baseY, 60, 165, '#3730a3', '#f8fafc');
        drawSnowPeak(ctx, x + 52, baseY, 52, 135, '#4f46e5', '#e2e8f0');
        break;

      case 'scottish_highlands':
        ctx.fillStyle = '#4f46e5';
        ctx.fillRect(x - 28, baseY - 46, 56, 46);
        ctx.fillRect(x - 32, baseY - 62, 16, 62);
        for (let b = -32; b < 28; b += 12) ctx.fillRect(x + b, baseY - 52, 6, 8);
        break;

      case 'ladakh':
        drawSnowPeak(ctx, x + 40, baseY, 180, 140, '#2563eb');
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 80, baseY - 24, 34, 24);
        ctx.beginPath();
        ctx.arc(x - 63, baseY - 24, 14, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x - 66, baseY - 48, 6, 12);
        break;

      case 'everest':
        drawSnowPeak(ctx, x, baseY, 240, 175, '#1d4ed8', '#f8fafc');
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(x - 90, baseY);
        ctx.lineTo(x - 78, baseY - 14);
        ctx.lineTo(x - 66, baseY);
        ctx.fill();
        break;

      case 'norwegian_fjords':
        ctx.fillStyle = '#0f766e';
        ctx.fillRect(x - 75, baseY - 140, 95, 140);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.82)';
        ctx.fillRect(x - 32, baseY - 135, 10, 135);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(x + 45, baseY - 22, 28, 22);
        break;

      case 'antarctica':
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.moveTo(x - 85, baseY);
        ctx.lineTo(x - 70, baseY - 68);
        ctx.lineTo(x + 65, baseY - 64);
        ctx.lineTo(x + 85, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 105, baseY - 14, 6, 14);
        break;

      case 'denali':
        drawSnowPeak(ctx, x, baseY, 230, 160, '#2563eb', '#f8fafc');
        drawPine(ctx, x - 95, baseY, 1.0, '#065f46');
        drawPine(ctx, x + 95, baseY, 1.2, '#065f46');
        break;

      case 'grand_canyon':
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(x - 110, baseY - 95, 220, 95);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(x - 95, baseY - 70, 190, 22);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(x - 110, baseY - 35, 220, 14);
        break;

      case 'salar_de_uyuni':
        drawSnowPeak(ctx, x + 60, baseY, 130, 65, '#0284c7', '#e2e8f0');
        ctx.fillStyle = '#15803d';
        ctx.fillRect(x - 60, baseY - 28, 5, 28);
        ctx.fillRect(x - 68, baseY - 20, 8, 4);
        break;

      case 'cappadocia':
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.moveTo(x - 65, baseY);
        ctx.lineTo(x - 52, baseY - 64);
        ctx.lineTo(x - 40, baseY);
        ctx.moveTo(x + 40, baseY);
        ctx.lineTo(x + 54, baseY - 76);
        ctx.lineTo(x + 68, baseY);
        ctx.fill();
        const bColors = ['#ef4444', '#3b82f6', '#facc15', '#ec4899'];
        for (let b = 0; b < 3; b++) {
          const bx = x - 80 + b * 75;
          const by = baseY - 95 - (b % 2) * 32 + Math.sin(timeSec * 1.4 + b + slot) * 7;
          ctx.fillStyle = bColors[(b + slot) % bColors.length];
          ctx.beginPath();
          ctx.arc(bx, by, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#78350f';
          ctx.fillRect(bx - 3, by + 17, 6, 5);
        }
        break;

      case 'sahara':
      case 'thar_desert':
        if (theme === 'thar_desert') {
          ctx.fillStyle = '#b45309';
          ctx.fillRect(x - 45, baseY - 48, 90, 48);
          for (let k = -45; k < 45; k += 14) ctx.fillRect(x + k, baseY - 56, 8, 8);
        }
        ctx.fillStyle = '#451a03';
        ctx.fillRect(x + 65, baseY - 18, 16, 8);
        ctx.fillRect(x + 67, baseY - 10, 3, 10);
        ctx.fillRect(x + 76, baseY - 10, 3, 10);
        ctx.fillRect(x + 80, baseY - 26, 4, 12);
        break;

      case 'monument_valley':
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(x - 85, baseY);
        ctx.lineTo(x - 65, baseY - 105);
        ctx.lineTo(x - 25, baseY - 105);
        ctx.lineTo(x - 5, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 25, baseY);
        ctx.lineTo(x + 38, baseY - 82);
        ctx.lineTo(x + 68, baseY - 82);
        ctx.lineTo(x + 82, baseY);
        ctx.closePath();
        ctx.fill();
        break;

      case 'sossusvlei':
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 130, baseY - 10, 260, 10);
        ctx.strokeStyle = '#1c1917';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 30, baseY);
        ctx.lineTo(x - 30, baseY - 45);
        ctx.lineTo(x - 45, baseY - 62);
        ctx.moveTo(x - 30, baseY - 42);
        ctx.lineTo(x - 15, baseY - 58);
        ctx.stroke();
        break;

      case 'wadi_rum':
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(x - 75, baseY - 88, 150, 88);
        ctx.fillStyle = 'rgba(252, 165, 165, 0.35)';
        ctx.beginPath();
        ctx.arc(x, baseY, 34, Math.PI, 0);
        ctx.fill();
        break;

      case 'uluru':
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.moveTo(x - 140, baseY);
        ctx.quadraticCurveTo(x - 125, baseY - 92, x, baseY - 90);
        ctx.quadraticCurveTo(x + 125, baseY - 88, x + 140, baseY);
        ctx.closePath();
        ctx.fill();
        break;

      case 'atacama':
        drawSnowPeak(ctx, x - 35, baseY, 180, 120, '#78350f', '#fde68a');
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + 65, baseY - 16, 22, 16);
        ctx.beginPath();
        ctx.arc(x + 76, baseY - 16, 11, Math.PI, 0);
        ctx.fill();
        break;

      case 'giza':
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.moveTo(x - 125, baseY);
        ctx.lineTo(x - 50, baseY - 120);
        ctx.lineTo(x - 20, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.moveTo(x - 50, baseY - 120);
        ctx.lineTo(x + 25, baseY);
        ctx.lineTo(x - 20, baseY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(x - 5, baseY);
        ctx.lineTo(x + 52, baseY - 96);
        ctx.lineTo(x + 75, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.moveTo(x + 52, baseY - 96);
        ctx.lineTo(x + 110, baseY);
        ctx.lineTo(x + 75, baseY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 95, baseY - 22, 42, 22);
        ctx.fillRect(x + 122, baseY - 38, 16, 20);
        break;

      case 'machu_picchu':
        drawSnowPeak(ctx, x - 30, baseY, 130, 145, '#14532d', '#166534');
        ctx.fillStyle = '#78716c';
        ctx.fillRect(x + 25, baseY - 26, 70, 26);
        ctx.fillRect(x + 35, baseY - 40, 48, 14);
        break;

      case 'great_wall':
        ctx.fillStyle = '#78716c';
        ctx.beginPath();
        ctx.moveTo(x - 150, baseY - 20);
        ctx.quadraticCurveTo(x, baseY - 85, x + 150, baseY - 30);
        ctx.lineTo(x + 150, baseY);
        ctx.lineTo(x - 150, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#57534e';
        ctx.fillRect(x - 18, baseY - 95, 36, 48);
        break;

      case 'petra':
        ctx.fillStyle = '#9f1239';
        ctx.fillRect(x - 48, baseY - 105, 96, 105);
        ctx.fillStyle = '#fda4af';
        for (let cx = -34; cx <= 34; cx += 16) ctx.fillRect(x + cx, baseY - 76, 6, 76);
        ctx.beginPath();
        ctx.moveTo(x - 42, baseY - 76);
        ctx.lineTo(x, baseY - 98);
        ctx.lineTo(x + 42, baseY - 76);
        ctx.closePath();
        ctx.fill();
        break;

      case 'angkor_wat':
        ctx.fillStyle = '#047857';
        ctx.fillRect(x - 70, baseY - 28, 140, 28);
        for (const [tx, th] of [[-52, 54], [-26, 68], [0, 88], [26, 68], [52, 54]]) {
          ctx.beginPath();
          ctx.moveTo(x + tx - 10, baseY - 28);
          ctx.lineTo(x + tx, baseY - th);
          ctx.lineTo(x + tx + 10, baseY - 28);
          ctx.closePath();
          ctx.fill();
        }
        break;

      case 'colosseum':
        ctx.fillStyle = '#d97706';
        ctx.fillRect(x - 85, baseY - 72, 170, 72);
        ctx.fillStyle = '#78350f';
        for (let row = 0; row < 3; row++) {
          for (let ax = -72; ax <= 62; ax += 18) {
            ctx.beginPath();
            ctx.arc(x + ax, baseY - 14 - row * 20, 5, Math.PI, 0);
            ctx.fill();
          }
        }
        break;

      case 'taj_mahal':
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 62, baseY - 44, 124, 44);
        ctx.beginPath();
        ctx.arc(x, baseY - 44, 28, Math.PI, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x - 6, baseY - 70);
        ctx.lineTo(x, baseY - 88);
        ctx.lineTo(x + 6, baseY - 70);
        ctx.fill();
        for (const mx of [-82, -68, 68, 82]) {
          ctx.fillRect(x + mx - 3, baseY - 76, 6, 76);
        }
        break;

      case 'chichen_itza':
        ctx.fillStyle = '#a8a29e';
        for (let step = 0; step < 6; step++) {
          const sw = 120 - step * 16;
          ctx.fillRect(x - sw * 0.5, baseY - (step + 1) * 14, sw, 14);
        }
        ctx.fillRect(x - 14, baseY - 102, 28, 18);
        break;

      case 'acropolis':
        ctx.fillStyle = '#4f46e5';
        ctx.fillRect(x - 95, baseY - 45, 190, 45);
        ctx.fillStyle = '#f1f5f9';
        for (let cx = -42; cx <= 42; cx += 12) ctx.fillRect(x + cx, baseY - 78, 5, 33);
        ctx.beginPath();
        ctx.moveTo(x - 50, baseY - 78);
        ctx.lineTo(x, baseY - 94);
        ctx.lineTo(x + 50, baseY - 78);
        ctx.closePath();
        ctx.fill();
        break;

      case 'stonehenge':
        ctx.fillStyle = '#475569';
        for (const sx of [-54, -22, 10, 42]) {
          ctx.fillRect(x + sx, baseY - 46, 10, 46);
          ctx.fillRect(x + sx + 16, baseY - 46, 10, 46);
          ctx.fillRect(x + sx - 3, baseY - 54, 32, 9);
        }
        break;

      case 'bora_bora':
        drawSnowPeak(ctx, x - 20, baseY, 150, 130, '#0f766e', '#115e59');
        for (const bx of [55, 95]) {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(x + bx, baseY - 18, 22, 18);
          ctx.fillStyle = '#eab308';
          ctx.beginPath();
          ctx.moveTo(x + bx - 4, baseY - 18);
          ctx.lineTo(x + bx + 11, baseY - 32);
          ctx.lineTo(x + bx + 26, baseY - 18);
          ctx.fill();
        }
        break;

      case 'santorini':
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 65, baseY - 45, 50, 45);
        ctx.fillRect(x - 10, baseY - 62, 62, 62);
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(x - 40, baseY - 45, 16, Math.PI, 0);
        ctx.arc(x + 20, baseY - 62, 20, Math.PI, 0);
        ctx.fill();
        break;

      case 'amalfi':
        const aCols = ['#f97316', '#facc15', '#f8fafc', '#fb7185'];
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = aCols[i];
          ctx.fillRect(x - 50 + i * 24, baseY - 35 - (i % 2) * 26, 22, 35 + (i % 2) * 26);
        }
        break;

      case 'maldives':
        drawPalm(ctx, x - 55, baseY, 52);
        drawPalm(ctx, x + 55, baseY, 44);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 30, baseY - 16, 60, 4);
        break;

      case 'halong_bay':
      case 'palawan':
        ctx.fillStyle = '#115e59';
        ctx.beginPath();
        ctx.moveTo(x - 85, baseY);
        ctx.lineTo(x - 72, baseY - 105);
        ctx.lineTo(x - 45, baseY - 95);
        ctx.lineTo(x - 32, baseY);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 20, baseY);
        ctx.lineTo(x + 38, baseY - 120);
        ctx.lineTo(x + 65, baseY - 110);
        ctx.lineTo(x + 78, baseY);
        ctx.fill();
        break;

      case 'bali':
        ctx.fillStyle = '#57534e';
        ctx.beginPath();
        ctx.moveTo(x - 48, baseY);
        ctx.lineTo(x - 20, baseY - 78);
        ctx.lineTo(x - 16, baseY);
        ctx.moveTo(x + 16, baseY);
        ctx.lineTo(x + 20, baseY - 78);
        ctx.lineTo(x + 48, baseY);
        ctx.fill();
        drawPalm(ctx, x + 78, baseY, 52);
        break;

      case 'great_ocean_road':
        ctx.fillStyle = '#b45309';
        for (const [sx, sw, sh] of [[-70, 26, 78], [-15, 32, 92], [48, 24, 68]]) {
          ctx.fillRect(x + sx, baseY - sh, sw, sh);
        }
        break;

      case 'iceland':
        ctx.fillStyle = '#0f766e';
        for (let bx = -60; bx <= 60; bx += 14) {
          const bh = 55 + Math.abs(Math.sin(bx)) * 45;
          ctx.fillRect(x + bx, baseY - bh, 11, bh);
        }
        break;

      case 'faroe_islands':
        ctx.fillStyle = '#14532d';
        ctx.fillRect(x - 75, baseY - 105, 115, 105);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.82)';
        ctx.fillRect(x - 20, baseY - 105, 12, 105);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x + 55, baseY - 22, 32, 22);
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(x + 52, baseY - 28, 38, 7);
        break;

      case 'amazon':
        drawPalm(ctx, x - 75, baseY, 64);
        drawPalm(ctx, x + 65, baseY, 58);
        ctx.fillStyle = '#064e3b';
        ctx.beginPath();
        ctx.arc(x, baseY, 45, Math.PI, 0);
        ctx.fill();
        break;

      case 'zhangjiajie':
        ctx.fillStyle = '#0f766e';
        for (const [px, pw, ph] of [[-75, 24, 130], [-20, 28, 165], [40, 22, 145], [85, 26, 115]]) {
          ctx.fillRect(x + px, baseY - ph, pw, ph);
          ctx.fillStyle = '#15803d';
          ctx.fillRect(x + px - 2, baseY - ph - 6, pw + 4, 10);
          ctx.fillStyle = '#0f766e';
        }
        break;

      case 'serengeti':
        ctx.fillStyle = '#451a03';
        ctx.fillRect(x - 4, baseY - 52, 6, 52);
        ctx.fillStyle = '#14532d';
        ctx.beginPath();
        ctx.ellipse(x, baseY - 56, 42, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 65, baseY - 24, 14, 10);
        ctx.fillRect(x + 66, baseY - 14, 3, 14);
        ctx.fillRect(x + 75, baseY - 14, 3, 14);
        ctx.fillRect(x + 76, baseY - 46, 4, 24);
        break;

      case 'victoria_falls':
        ctx.fillStyle = '#14532d';
        ctx.fillRect(x - 110, baseY - 105, 220, 105);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.82)';
        for (let wx = -85; wx <= 85; wx += 26) {
          ctx.fillRect(x + wx, baseY - 100, 16, 100);
        }
        break;

      case 'plitvice':
        ctx.fillStyle = '#15803d';
        ctx.fillRect(x - 95, baseY - 82, 190, 82);
        ctx.fillStyle = 'rgba(45, 212, 191, 0.78)';
        ctx.fillRect(x - 45, baseY - 78, 22, 78);
        ctx.fillRect(x + 15, baseY - 54, 24, 54);
        break;

      case 'yosemite':
        ctx.fillStyle = '#4f46e5';
        ctx.beginPath();
        ctx.moveTo(x - 90, baseY);
        ctx.lineTo(x - 85, baseY - 150);
        ctx.lineTo(x + 5, baseY - 145);
        ctx.lineTo(x + 20, baseY);
        ctx.closePath();
        ctx.fill();
        drawPine(ctx, x + 75, baseY, 1.5, '#064e3b');
        break;

      case 'milford_sound':
        drawSnowPeak(ctx, x, baseY, 150, 165, '#0284c7', '#1e293b');
        ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
        ctx.fillRect(x + 28, baseY - 100, 6, 100);
        break;

      case 'yellowstone':
        ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
        const plumeH = 85 + Math.sin(timeSec * 3 + slot) * 14;
        ctx.beginPath();
        ctx.moveTo(x - 8, baseY);
        ctx.lineTo(x - 22, baseY - plumeH);
        ctx.lineTo(x + 22, baseY - plumeH);
        ctx.lineTo(x + 8, baseY);
        ctx.closePath();
        ctx.fill();
        drawPine(ctx, x - 75, baseY, 1.2, '#14532d');
        break;

      case 'tokyo':
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 26, baseY);
        ctx.lineTo(x, baseY - 155);
        ctx.lineTo(x + 26, baseY);
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 10, baseY - 75, 20, 6);
        drawSkyscraper(ctx, x + 55, baseY, 42, 110, '#1e1b4b', 'rgba(236, 72, 153, 0.65)');
        break;

      case 'nyc':
        drawSkyscraper(ctx, x - 110, baseY, 36, 150, '#1e293b');
        ctx.fillStyle = '#334155';
        ctx.fillRect(x - 98, baseY - 174, 12, 24);
        ctx.fillRect(x - 93, baseY - 196, 2, 22);
        drawSkyscraper(ctx, x - 55, baseY, 30, 125, '#0f172a', 'rgba(56, 189, 248, 0.55)');
        ctx.fillStyle = '#475569';
        ctx.fillRect(x + 10, baseY - 105, 14, 105);
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - 50, baseY - 30);
        ctx.quadraticCurveTo(x - 15, baseY - 45, x + 17, baseY - 102);
        ctx.quadraticCurveTo(x + 55, baseY - 45, x + 95, baseY - 30);
        ctx.stroke();
        ctx.fillStyle = '#0d9488';
        ctx.fillRect(x + 65, baseY - 35, 18, 35);
        ctx.fillRect(x + 68, baseY - 78, 12, 43);
        ctx.fillRect(x + 78, baseY - 98, 4, 22);
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(x + 80, baseY - 100, 4, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'mount_rainier':
        drawSnowPeak(ctx, x, baseY, 240, 155, '#2563eb', '#f8fafc');
        drawPine(ctx, x - 95, baseY, 1.1, '#14532d');
        drawPine(ctx, x + 95, baseY, 1.2, '#14532d');
        break;

      case 'arenal':
        drawSnowPeak(ctx, x, baseY, 200, 145, '#1c1917', '#dc2626');
        ctx.fillStyle = 'rgba(251, 146, 60, 0.55)';
        ctx.beginPath();
        ctx.arc(x, baseY - 150, 18, 0, Math.PI * 2);
        ctx.fill();
        drawPalm(ctx, x - 95, baseY, 50);
        break;

      case 'mount_etna':
        drawSnowPeak(ctx, x, baseY, 230, 150, '#18181b', '#f97316');
        ctx.fillStyle = 'rgba(148, 163, 184, 0.5)';
        ctx.beginPath();
        ctx.arc(x + 8, baseY - 160, 22, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'caucasus':
        drawSnowPeak(ctx, x - 35, baseY, 190, 155, '#2563eb', '#f8fafc');
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x + 55, baseY - 48, 28, 22);
        ctx.fillRect(x + 65, baseY - 64, 10, 16);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(x + 63, baseY - 64);
        ctx.lineTo(x + 70, baseY - 76);
        ctx.lineTo(x + 77, baseY - 64);
        ctx.fill();
        break;

      case 'blue_mountains':
        ctx.fillStyle = '#b45309';
        ctx.fillRect(x - 56, baseY - 98, 26, 98);
        ctx.fillRect(x - 14, baseY - 112, 28, 112);
        ctx.fillRect(x + 30, baseY - 94, 24, 94);
        break;

      case 'bryce_canyon':
        ctx.fillStyle = '#c2410c';
        for (let hx = -75; hx <= 75; hx += 20) {
          const hh = 55 + Math.abs(Math.sin(hx)) * 55;
          ctx.fillRect(x + hx, baseY - hh, 10, hh);
          ctx.fillStyle = '#fdba74';
          ctx.fillRect(x + hx - 2, baseY - hh - 4, 14, 6);
          ctx.fillStyle = '#c2410c';
        }
        break;

      case 'joshua_tree':
        ctx.fillStyle = '#78716c';
        ctx.beginPath();
        ctx.arc(x - 45, baseY - 12, 32, Math.PI, 0);
        ctx.arc(x - 10, baseY - 8, 24, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#365314';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x + 55, baseY);
        ctx.lineTo(x + 55, baseY - 46);
        ctx.moveTo(x + 55, baseY - 26);
        ctx.lineTo(x + 38, baseY - 42);
        ctx.moveTo(x + 55, baseY - 30);
        ctx.lineTo(x + 72, baseY - 46);
        ctx.stroke();
        break;

      case 'white_sands':
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(x - 140, baseY);
        ctx.quadraticCurveTo(x - 40, baseY - 68, x + 40, baseY - 20);
        ctx.quadraticCurveTo(x + 95, baseY - 58, x + 140, baseY);
        ctx.closePath();
        ctx.fill();
        break;

      case 'lencois':
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(x - 140, baseY);
        ctx.quadraticCurveTo(x - 60, baseY - 65, x, baseY - 12);
        ctx.quadraticCurveTo(x + 65, baseY - 70, x + 140, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#06b6d4';
        ctx.fillRect(x - 45, baseY - 10, 90, 10);
        break;

      case 'tsingy':
        ctx.fillStyle = '#0f766e';
        for (let px = -80; px <= 80; px += 22) {
          ctx.beginPath();
          ctx.moveTo(x + px - 10, baseY);
          ctx.lineTo(x + px, baseY - 95 - (Math.abs(px) % 30));
          ctx.lineTo(x + px + 10, baseY);
          ctx.fill();
        }
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 60, baseY - 65);
        ctx.quadraticCurveTo(x, baseY - 48, x + 60, baseY - 65);
        ctx.stroke();
        break;

      case 'cliffs_of_moher':
        ctx.fillStyle = '#0f766e';
        ctx.fillRect(x - 110, baseY - 120, 180, 120);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x + 35, baseY - 145, 16, 25);
        break;

      case 'socotra':
        for (const tx of [-55, 45]) {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(x + tx - 3, baseY - 44, 6, 44);
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.arc(x + tx, baseY - 44, 28, Math.PI, 0);
          ctx.fill();
        }
        break;

      case 'komodo':
        drawSnowPeak(ctx, x - 30, baseY, 160, 110, '#365314', '#4d7c0f');
        drawSnowPeak(ctx, x + 60, baseY, 140, 95, '#3f6212', '#65a30d');
        break;

      case 'whitsundays':
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 120, baseY - 14, 240, 14);
        ctx.fillStyle = '#06b6d4';
        ctx.fillRect(x - 80, baseY - 8, 160, 8);
        drawPalm(ctx, x - 90, baseY, 48);
        break;

      case 'giants_causeway':
        ctx.fillStyle = '#0f766e';
        for (let bx = -75; bx <= 75; bx += 14) {
          const bh = 25 + Math.abs(Math.cos(bx * 0.5)) * 55;
          ctx.fillRect(x + bx, baseY - bh, 11, bh);
        }
        break;

      case 'venice':
        ctx.fillStyle = '#d97706';
        ctx.fillRect(x - 85, baseY - 135, 18, 135);
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.moveTo(x - 87, baseY - 135);
        ctx.lineTo(x - 76, baseY - 160);
        ctx.lineTo(x - 65, baseY - 135);
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(x - 20, baseY);
        ctx.quadraticCurveTo(x + 40, baseY - 48, x + 100, baseY);
        ctx.fill();
        break;

      case 'mont_saint_michel':
        ctx.fillStyle = '#44403c';
        ctx.beginPath();
        ctx.moveTo(x - 85, baseY);
        ctx.lineTo(x - 55, baseY - 65);
        ctx.lineTo(x + 55, baseY - 65);
        ctx.lineTo(x + 85, baseY);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(x - 28, baseY - 102, 56, 37);
        ctx.beginPath();
        ctx.moveTo(x - 8, baseY - 102);
        ctx.lineTo(x, baseY - 148);
        ctx.lineTo(x + 8, baseY - 102);
        ctx.fill();
        break;

      case 'neuschwanstein':
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 55, baseY - 76, 110, 52);
        ctx.fillRect(x - 42, baseY - 115, 16, 91);
        ctx.fillRect(x + 28, baseY - 105, 14, 81);
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.moveTo(x - 44, baseY - 115);
        ctx.lineTo(x - 34, baseY - 140);
        ctx.lineTo(x - 24, baseY - 115);
        ctx.moveTo(x + 26, baseY - 105);
        ctx.lineTo(x + 35, baseY - 126);
        ctx.lineTo(x + 44, baseY - 105);
        ctx.fill();
        drawPine(ctx, x - 85, baseY, 1.2, '#14532d');
        break;

      case 'sigiriya':
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 58, baseY - 135, 116, 135);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(x - 62, baseY - 140, 124, 10);
        break;

      case 'hong_kong':
        drawSkyscraper(ctx, x - 105, baseY, 36, 128, '#1e293b', 'rgba(56, 189, 248, 0.55)');
        drawSkyscraper(ctx, x - 24, baseY, 42, 168, '#0f172a', 'rgba(167, 139, 250, 0.55)');
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 24, baseY - 120);
        ctx.lineTo(x + 18, baseY - 80);
        ctx.moveTo(x + 18, baseY - 120);
        ctx.lineTo(x - 24, baseY - 80);
        ctx.stroke();
        drawSkyscraper(ctx, x + 42, baseY, 34, 108, '#312e81', 'rgba(244, 114, 182, 0.6)');
        break;
    }
    ctx.restore();
  }

  HCR.drawLandmarks = function (ctx, stage, w, h, cameraX, timeSec) {
    const baseY = h * 0.58;
    const parallaxX = cameraX * 0.22;
    const spacing = 460;
    const firstSlot = Math.floor(parallaxX / spacing) - 1;
    const lastSlot = Math.ceil((parallaxX + w) / spacing) + 1;

    for (let slot = firstSlot; slot <= lastSlot; slot++) {
      const screenX = slot * spacing - parallaxX + spacing * 0.5;
      drawLandmarkAt(ctx, stage.theme, screenX, baseY, Math.abs(slot), timeSec);
    }
  };
})(window.HCR);
