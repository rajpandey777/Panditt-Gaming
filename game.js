window.HCR = window.HCR || {};

(function (HCR) {
  let save = HCR.loadSave();
  HCR.sound.setMuted(!!save.muted);

  const menuScreen = document.getElementById('menu-screen');
  const gameScreen = document.getElementById('game-screen');
  const menuCoinsEl = document.getElementById('menu-coins');
  const menuSoundBtn = document.getElementById('menu-sound-btn');
  const hudSoundBtn = document.getElementById('hud-sound-btn');
  const hudPauseBtn = document.getElementById('hud-pause-btn');

  const vehiclesGrid = document.getElementById('vehicles-grid');
  const stagesGrid = document.getElementById('stages-grid');
  const upgradesGrid = document.getElementById('upgrades-grid');

  const summaryVehicle = document.getElementById('summary-vehicle');
  const summaryStage = document.getElementById('summary-stage');
  const summaryBest = document.getElementById('summary-best');
  const startBtn = document.getElementById('start-btn');

  const tuneVehicleName = document.getElementById('tune-vehicle-name');
  const tuneVehicleDesc = document.getElementById('tune-vehicle-desc');
  const tunePreviewCanvas = document.getElementById('tune-preview-canvas');

  const gameCanvas = document.getElementById('game-canvas');
  const gaugesCanvas = document.getElementById('gauges-canvas');
  const hudFuelFill = document.getElementById('hud-fuel-fill');
  const hudCoinsEl = document.getElementById('hud-coins');
  const hudDistanceEl = document.getElementById('hud-distance');
  const hudBestEl = document.getElementById('hud-best');
  const lowFuelAlert = document.getElementById('low-fuel-alert');

  const pedalBrake = document.getElementById('pedal-brake');
  const pedalGas = document.getElementById('pedal-gas');

  const pauseModal = document.getElementById('pause-modal');
  const pauseStageLabel = document.getElementById('pause-stage-label');
  const resumeBtn = document.getElementById('resume-btn');
  const restartBtn = document.getElementById('restart-btn');
  const quitBtn = document.getElementById('quit-btn');

  const gameoverModal = document.getElementById('gameover-modal');
  const gameoverCard = gameoverModal.querySelector('.gameover-card');
  const gameoverBadge = document.getElementById('gameover-badge');
  const gameoverTitle = document.getElementById('gameover-title');
  const gameoverReasonText = document.getElementById('gameover-reason-text');
  const goDistanceEl = document.getElementById('go-distance');
  const goBestEl = document.getElementById('go-best');
  const goCoinsEl = document.getElementById('go-coins');
  const goTotalCoinsEl = document.getElementById('go-total-coins');
  const newRecordBanner = document.getElementById('new-record-banner');
  const goRetryBtn = document.getElementById('go-retry-btn');
  const goGarageBtn = document.getElementById('go-garage-btn');

  let renderer = null;
  let terrain = null;
  let physics = null;
  let currentStage = null;
  let currentVehicle = null;
  let animId = null;
  let lastTime = 0;
  let elapsedTime = 0;
  let paused = false;
  let runOver = false;
  let runBanked = false;
  let runCoins = 0;
  let savedRunCoins = 0;
  let lastAutoSaveTime = 0;
  let runStuntCoins = 0;
  let maxDistanceMeters = 0;
  let nextMilestone = 200;
  let cameraX = 0;
  let cameraY = 0;

  const input = { gas: false, brake: false };

  function formatNum(n) {
    return n.toLocaleString('en-IN');
  }

  function updateSoundIcons() {
    const icon = save.muted ? '🔇' : '🔊';
    menuSoundBtn.textContent = icon;
    hudSoundBtn.textContent = icon;
  }

  function toggleMute() {
    save.muted = !save.muted;
    HCR.sound.setMuted(save.muted);
    HCR.writeSave(save);
    updateSoundIcons();
    if (!save.muted && gameScreen.classList.contains('active') && !paused && !runOver) {
      HCR.sound.startEngine();
    }
  }

  menuSoundBtn.addEventListener('click', toggleMute);
  hudSoundBtn.addEventListener('click', toggleMute);

  function getSelectedVehicle() {
    return HCR.VEHICLES.find((v) => v.id === save.selectedVehicle) || HCR.VEHICLES[0];
  }

  function getSelectedStage() {
    return HCR.STAGES.find((s) => s.id === save.selectedStage) || HCR.STAGES[0];
  }

  function renderMenu() {
    menuCoinsEl.textContent = formatNum(save.coins);
    const v = getSelectedVehicle();
    const s = getSelectedStage();
    summaryVehicle.textContent = v.name;
    summaryStage.textContent = s.name;
    summaryBest.textContent = (save.bestDistances[s.id] || 0) + ' m';
    updateSoundIcons();

    renderVehicles();
    renderStages();
    renderUpgrades();
  }

  function renderVehicles() {
    vehiclesGrid.innerHTML = '';

    const sharedCanvas = document.createElement('canvas');
    sharedCanvas.width = 220;
    sharedCanvas.height = 100;

    for (const v of HCR.VEHICLES) {
      const unlocked = save.unlockedVehicles.includes(v.id);
      const selected = save.selectedVehicle === v.id;

      const card = document.createElement('div');
      card.className = `item-card ${selected ? 'selected' : ''} ${!unlocked ? 'locked' : ''}`;

      const previewWrap = document.createElement('div');
      previewWrap.className = 'card-preview';
      try {
        HCR.drawVehiclePreview(sharedCanvas, v);
        if (typeof sharedCanvas.toDataURL === 'function') {
          const img = document.createElement('img');
          img.alt = v.name;
          img.loading = 'lazy';
          img.style.width = '220px';
          img.style.height = '100px';
          img.style.objectFit = 'contain';
          img.src = sharedCanvas.toDataURL();
          previewWrap.appendChild(img);
        }
      } catch {
        // Fallback if preview fails
      }

      const titleRow = document.createElement('div');
      titleRow.className = 'card-title-row';
      titleRow.innerHTML = `
        <span class="card-title">#${v.rank} ${v.name}</span>
        <span class="card-badge ${selected ? 'selected-badge' : ''}">${selected ? 'SELECTED' : `${v.tier} • ${v.inrValue}`}</span>
      `;

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = v.desc;

      const stats = document.createElement('div');
      stats.className = 'card-stats';
      stats.innerHTML = `
        <span class="card-stat-chip">🏷️ ${v.category}</span>
        <span class="card-stat-chip">⚡ ${Math.round(v.baseEngine * 100)}</span>
        <span class="card-stat-chip">🔩 ${Math.round(v.baseSuspension * 100)}</span>
        <span class="card-stat-chip">🛞 ${Math.round(v.baseTires * 100)}</span>
      `;

      const btn = document.createElement('button');
      if (selected) {
        btn.className = 'card-action-btn selected-btn';
        btn.textContent = '✓ READY TO RACE';
      } else if (unlocked) {
        btn.className = 'card-action-btn select-btn';
        btn.textContent = 'SELECT VEHICLE';
      } else {
        btn.className = 'card-action-btn unlock-btn';
        btn.textContent = `UNLOCK — 🪙 ${formatNum(v.cost)}`;
        btn.disabled = save.coins < v.cost;
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (unlocked) {
          save.selectedVehicle = v.id;
          HCR.writeSave(save);
          renderMenu();
        } else if (save.coins >= v.cost) {
          save.coins -= v.cost;
          save.unlockedVehicles.push(v.id);
          save.selectedVehicle = v.id;
          HCR.sound.playUpgrade();
          HCR.writeSave(save);
          renderMenu();
        }
      });

      card.addEventListener('click', () => {
        if (unlocked) {
          save.selectedVehicle = v.id;
          HCR.writeSave(save);
          renderMenu();
        }
      });

      card.append(previewWrap, titleRow, desc, stats, btn);
      vehiclesGrid.appendChild(card);
    }
  }

  function renderStages() {
    stagesGrid.innerHTML = '';
    for (const s of HCR.STAGES) {
      const unlocked = save.unlockedStages.includes(s.id);
      const selected = save.selectedStage === s.id;
      const best = save.bestDistances[s.id] || 0;

      const card = document.createElement('div');
      card.className = `item-card ${selected ? 'selected' : ''} ${!unlocked ? 'locked' : ''}`;

      const preview = document.createElement('div');
      preview.className = 'card-preview';
      preview.style.background = `linear-gradient(180deg, ${s.skyTop} 0%, ${s.skyBottom} 68%, ${s.groundTop} 68%, ${s.groundBody} 100%)`;
      preview.innerHTML = `<strong style="font-size:15px;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,0.8)">${s.subtitle}</strong>`;

      const titleRow = document.createElement('div');
      titleRow.className = 'card-title-row';
      titleRow.innerHTML = `
        <span class="card-title">#${s.rank} ${s.name}</span>
        <span class="card-badge ${selected ? 'selected-badge' : ''}">${selected ? 'ACTIVE' : `🏆 ${best}m`}</span>
      `;

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = s.desc;

      const stats = document.createElement('div');
      stats.className = 'card-stats';
      stats.innerHTML = `
        <span class="card-stat-chip">🛞 Grip ${Math.round(s.traction * 100)}%</span>
        <span class="card-stat-chip">⛰️ Hills ${Math.round(s.roughness * 100)}%</span>
      `;

      const btn = document.createElement('button');
      if (selected) {
        btn.className = 'card-action-btn selected-btn';
        btn.textContent = '✓ SELECTED STAGE';
      } else if (unlocked) {
        btn.className = 'card-action-btn select-btn';
        btn.textContent = 'SELECT STAGE';
      } else {
        btn.className = 'card-action-btn unlock-btn';
        btn.textContent = `UNLOCK — 🪙 ${formatNum(s.cost)}`;
        btn.disabled = save.coins < s.cost;
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (unlocked) {
          save.selectedStage = s.id;
          HCR.writeSave(save);
          renderMenu();
        } else if (save.coins >= s.cost) {
          save.coins -= s.cost;
          save.unlockedStages.push(s.id);
          save.selectedStage = s.id;
          HCR.sound.playUpgrade();
          HCR.writeSave(save);
          renderMenu();
        }
      });

      card.addEventListener('click', () => {
        if (unlocked) {
          save.selectedStage = s.id;
          HCR.writeSave(save);
          renderMenu();
        }
      });

      card.append(preview, titleRow, desc, stats, btn);
      stagesGrid.appendChild(card);
    }
  }

  function renderUpgrades() {
    const v = getSelectedVehicle();
    const lvls = save.upgrades[v.id] || { engine: 1, suspension: 1, tires: 1, fuel: 1 };
    tuneVehicleName.textContent = `#${v.rank} ${v.name}`;
    tuneVehicleDesc.textContent = `${v.category} (${v.inrValue}) — Upgrade parts to climb steeper & go further!`;
    HCR.drawVehiclePreview(tunePreviewCanvas, v);

    upgradesGrid.innerHTML = '';
    for (const upg of HCR.UPGRADES) {
      const curLvl = lvls[upg.id] || 1;
      const cost = HCR.getUpgradeCost(upg, curLvl);

      const card = document.createElement('div');
      card.className = 'upgrade-card';

      let pipsHtml = '';
      for (let i = 1; i <= upg.maxLevel; i++) {
        pipsHtml += `<div class="upgrade-pip ${i <= curLvl ? 'filled' : ''}"></div>`;
      }

      card.innerHTML = `
        <div class="upgrade-top">
          <span class="upgrade-name">${upg.icon} ${upg.name}</span>
          <span class="upgrade-level">LVL ${curLvl}/${upg.maxLevel}</span>
        </div>
        <p class="card-desc">${upg.desc}</p>
        <div class="upgrade-bars">${pipsHtml}</div>
      `;

      const btn = document.createElement('button');
      btn.className = 'upgrade-btn';
      if (cost === null) {
        btn.textContent = 'MAXED OUT ★';
        btn.disabled = true;
      } else {
        btn.textContent = `UPGRADE — 🪙 ${formatNum(cost)}`;
        btn.disabled = save.coins < cost;
        btn.addEventListener('click', () => {
          if (save.coins >= cost) {
            save.coins -= cost;
            lvls[upg.id] = curLvl + 1;
            save.upgrades[v.id] = lvls;
            HCR.sound.playUpgrade();
            HCR.writeSave(save);
            renderMenu();
          }
        });
      }

      card.appendChild(btn);
      upgradesGrid.appendChild(card);
    }
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  function resizeCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    gameCanvas.width = Math.floor(window.innerWidth * dpr);
    gameCanvas.height = Math.floor(window.innerHeight * dpr);
    gameCanvas._dpr = dpr;
    gameCanvas._logicalW = window.innerWidth;
    gameCanvas._logicalH = window.innerHeight;
  }

  window.addEventListener('resize', () => {
    if (gameScreen.classList.contains('active')) {
      resizeCanvas();
    }
  });

  function flushRunProgress() {
    if (!currentStage) return false;
    const prevBest = save.bestDistances[currentStage.id] || 0;
    const isNewRecord = maxDistanceMeters > prevBest;
    if (isNewRecord) {
      save.bestDistances[currentStage.id] = maxDistanceMeters;
    }
    const delta = runCoins - savedRunCoins;
    if (delta > 0) {
      save.coins += delta;
      savedRunCoins = runCoins;
    }
    HCR.writeSave(save);
    return isNewRecord;
  }

  function bankRunProgress() {
    if (runBanked) return false;
    runBanked = true;
    return flushRunProgress();
  }

  window.addEventListener('beforeunload', () => {
    if (gameScreen.classList.contains('active') && !runBanked) {
      flushRunProgress();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && gameScreen.classList.contains('active') && !runBanked) {
      flushRunProgress();
    }
  });

  function startRun() {
    if (gameScreen.classList.contains('active') && !runOver && !runBanked && currentStage) {
      bankRunProgress();
    }

    HCR.sound.init();
    currentVehicle = getSelectedVehicle();
    currentStage = getSelectedStage();
    const lvls = save.upgrades[currentVehicle.id] || { engine: 1, suspension: 1, tires: 1, fuel: 1 };

    menuScreen.classList.remove('active');
    gameScreen.classList.add('active');
    pauseModal.classList.add('hidden');
    gameoverModal.classList.add('hidden');
    lowFuelAlert.classList.add('hidden');

    resizeCanvas();
    renderer = new HCR.Renderer(gameCanvas);
    terrain = new HCR.Terrain(currentStage);
    terrain.ensureGenerated(2400);

    physics = new HCR.VehiclePhysics(currentVehicle, lvls, currentStage, terrain);
    runCoins = 0;
    savedRunCoins = 0;
    lastAutoSaveTime = 0;
    runStuntCoins = 0;
    maxDistanceMeters = 0;
    nextMilestone = 200;
    paused = false;
    runOver = false;
    runBanked = false;
    elapsedTime = 0;
    input.gas = false;
    input.brake = false;

    cameraX = physics.x - (gameCanvas._logicalW || window.innerWidth) * 0.28;
    cameraY = physics.y - (gameCanvas._logicalH || window.innerHeight) * 0.56;

    pauseStageLabel.textContent = `${currentStage.name} • ${currentVehicle.name}`;
    hudBestEl.textContent = (save.bestDistances[currentStage.id] || 0) + ' m';
    hudCoinsEl.textContent = formatNum(save.coins);
    hudDistanceEl.textContent = '0 m';

    physics.onStunt = (label, bonus) => {
      runCoins += bonus;
      runStuntCoins += bonus;
      HCR.sound.playStunt();
      renderer.addPopup(`${label} +${bonus}!`, physics.x, physics.y - 75, '#52e58e');
    };

    physics.onCrash = (reason) => {
      finishRun(reason);
    };

    HCR.sound.startEngine();
    lastTime = performance.now();
    if (animId) cancelAnimationFrame(animId);
    animId = requestAnimationFrame(loop);
  }

  const VICTORY_DISTANCE_METERS = 1000000;

  function formatDistance(meters) {
    if (meters >= 1000) {
      return `${(meters / 1000).toFixed(2)} km (${formatNum(meters)} m)`;
    }
    return `${formatNum(meters)} m`;
  }

  function finishRun(reason) {
    if (runOver) return;
    runOver = true;
    const isVictory = reason === '1000 KM LEGEND!';
    if (isVictory) {
      HCR.sound.playStunt();
      HCR.sound.stopEngine();
    } else {
      HCR.sound.playCrash();
    }

    const isNewRecord = bankRunProgress();
    const best = save.bestDistances[currentStage.id] || 0;

    gameoverBadge.textContent = isVictory ? '🏆 1,000 KM LEGEND 🏆' : reason;
    gameoverBadge.classList.toggle('victory-badge', isVictory);
    gameoverCard.classList.toggle('victory-card', isVictory);

    if (isVictory) {
      gameoverTitle.textContent = 'YOU FINALLY DID IT!';
      gameoverReasonText.textContent =
        'Incredible! You conquered 1,000 kilometers! Your dedication, patience, and driving mastery are truly extraordinary. Few players ever reach this milestone — you are a true Rishuraj Games Legend!';
    } else if (reason === 'OUT OF FUEL!') {
      gameoverTitle.textContent = 'Out of Fuel!';
      gameoverReasonText.textContent = `Your ${currentVehicle.name} ran out of fuel at ${formatDistance(maxDistanceMeters)}.`;
    } else {
      gameoverTitle.textContent = 'Driver Down!';
      gameoverReasonText.textContent = `Your ${currentVehicle.name} crashed at ${formatDistance(maxDistanceMeters)}.`;
    }

    goDistanceEl.textContent = formatDistance(maxDistanceMeters);
    goBestEl.textContent = formatDistance(best);
    goCoinsEl.textContent = '+' + formatNum(runCoins) + ' 🪙';
    goTotalCoinsEl.textContent = formatNum(save.coins) + ' 🪙';
    newRecordBanner.classList.toggle('hidden', !isNewRecord || isVictory);
    gameoverModal.classList.remove('hidden');
  }

  function quitToGarage() {
    if (!runBanked && currentStage) {
      bankRunProgress();
    }
    if (animId) cancelAnimationFrame(animId);
    HCR.sound.stopEngine();
    gameScreen.classList.remove('active');
    menuScreen.classList.add('active');
    renderMenu();
  }

  function togglePause() {
    if (runOver) return;
    paused = !paused;
    pauseModal.classList.toggle('hidden', !paused);
    if (paused) {
      HCR.sound.stopEngine();
    } else {
      HCR.sound.startEngine();
      lastTime = performance.now();
    }
  }

  function checkCollectibles() {
    const px = physics.x;
    const py = physics.y;

    for (const c of terrain.coins) {
      if (c.collected) continue;
      if (Math.hypot(c.x - px, c.y - py) < 52) {
        c.collected = true;
        runCoins += c.value;
        HCR.sound.playCoin();
        renderer.addPopup(`+${c.value}`, c.x, c.y - 20, '#ffd54f');
      }
    }

    for (const f of terrain.fuels) {
      if (f.collected) continue;
      if (Math.hypot(f.x - px, f.y - py) < 56) {
        f.collected = true;
        physics.fuel = physics.fuelCapacity;
        HCR.sound.playFuel();
        renderer.addPopup('FUEL FULL!', f.x, f.y - 28, '#ff5252');
      }
    }
  }

  function loop(now) {
    animId = requestAnimationFrame(loop);
    const rawDt = (now - lastTime) / 1000;
    lastTime = now;
    const dt = Math.min(0.035, Math.max(0.001, rawDt));

    if (!paused && !runOver) {
      elapsedTime += dt;
      terrain.ensureGenerated(physics.x + (gameCanvas._logicalW || window.innerWidth) + 900);
      physics.step(dt, input);
      checkCollectibles();
      renderer.updatePopups(dt);

      const distMeters = Math.max(0, Math.floor((physics.x - 120) / HCR.PIXELS_PER_METER));
      if (distMeters > maxDistanceMeters) {
        maxDistanceMeters = distMeters;
      }

      if (maxDistanceMeters >= VICTORY_DISTANCE_METERS) {
        maxDistanceMeters = VICTORY_DISTANCE_METERS;
        finishRun('1000 KM LEGEND!');
        return;
      }

      if (maxDistanceMeters >= nextMilestone) {
        const bonus = Math.round(nextMilestone * 2.5);
        runCoins += bonus;
        HCR.sound.playStunt();
        renderer.addPopup(`${nextMilestone}m STAGE! +${bonus}`, physics.x, physics.y - 95, '#ff9800');
        nextMilestone += 200;
      }

      const targetCamX = physics.x - (gameCanvas._logicalW || window.innerWidth) * 0.28 + physics.vx * 0.12;
      const targetCamY = physics.y - (gameCanvas._logicalH || window.innerHeight) * 0.56;
      cameraX += (targetCamX - cameraX) * Math.min(1, dt * 8);
      cameraY += (targetCamY - cameraY) * Math.min(1, dt * 6);

      if (elapsedTime - lastAutoSaveTime >= 2.0) {
        lastAutoSaveTime = elapsedTime;
        flushRunProgress();
      }

      const fuelPct = Math.max(0, Math.min(100, (physics.fuel / physics.fuelCapacity) * 100));
      hudFuelFill.style.width = fuelPct + '%';
      lowFuelAlert.classList.toggle('hidden', fuelPct > 25 || physics.fuel <= 0);
      hudCoinsEl.textContent = formatNum(save.coins + (runCoins - savedRunCoins));
      hudDistanceEl.textContent = maxDistanceMeters + ' m';

      HCR.sound.updateEngine(physics.rpm, physics.fuel > 0);
      HCR.drawGauges(gaugesCanvas, physics.rpm, physics.speedKmh);
    }

    renderer.render(
      currentStage,
      terrain,
      physics,
      cameraX,
      cameraY,
      save.bestDistances[currentStage.id] || 0,
      elapsedTime
    );
  }

  function setGas(active) {
    input.gas = active;
    pedalGas.classList.toggle('pressed', active);
  }

  function setBrake(active) {
    input.brake = active;
    pedalBrake.classList.toggle('pressed', active);
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowRight' || e.code === 'KeyD' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      setGas(true);
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowDown' || e.code === 'KeyS') {
      setBrake(true);
    } else if (e.code === 'Escape' && gameScreen.classList.contains('active')) {
      togglePause();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowRight' || e.code === 'KeyD' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      setGas(false);
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowDown' || e.code === 'KeyS') {
      setBrake(false);
    }
  });

  function bindPedal(el, setter) {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      setter(true);
    });
    const release = () => setter(false);
    el.addEventListener('pointerup', release);
    el.addEventListener('pointerleave', release);
    el.addEventListener('pointercancel', release);
  }

  bindPedal(pedalGas, setGas);
  bindPedal(pedalBrake, setBrake);

  startBtn.addEventListener('click', startRun);
  hudPauseBtn.addEventListener('click', togglePause);
  resumeBtn.addEventListener('click', togglePause);
  restartBtn.addEventListener('click', startRun);
  quitBtn.addEventListener('click', quitToGarage);
  goRetryBtn.addEventListener('click', startRun);
  goGarageBtn.addEventListener('click', quitToGarage);

  renderMenu();
})(window.HCR);
