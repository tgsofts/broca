const Sim6 = (() => {
  const state = {
    cq: 48,
    f0: 150,
    running: true,
    phase: 0
  };

  function getControls(dict) {
    return [
      { key: "cq", label: dict.contactQuotient, min: 20, max: 80, step: 2, unit: "%", val: state.cq },
      { key: "f0", label: dict.f0Voice, min: 90, max: 300, step: 10, unit: "Hz", val: state.f0 }
    ];
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
  }

  function reset() {
    state.cq = 48;
    state.f0 = 150;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    let mode = "סגירה תקינה (Modal)";
    let load = "מאוזן ותקין";
    if (state.cq < 36) {
      mode = "קול נשיפתי (סגירה חלקית)";
      load = "נמוך (דליפת אוויר)";
    } else if (state.cq > 60) {
      mode = "קול לחוץ / חשד ליבלות (סגירת יתר)";
      load = "גבוה (עומס התנגשות)";
    }

    return [
      { label: dict.contactQuotient, value: `${state.cq}%` },
      { label: dict.glottalMode, value: mode },
      { label: dict.vocalLoad, value: load }
    ];
  }

  function update(dt) {
    if (state.running) state.phase += dt * (state.f0 / 70);
    return false;
  }

  function eggWave(tNorm, cqNorm) {
    const t = ((tNorm % 1) + 1) % 1;
    if (t > cqNorm) return 0.05;
    const u = t / cqNorm;
    // Rapid closing knee followed by slower opening
    if (u < 0.25) return 0.05 + 0.95 * (u / 0.25);
    return 0.05 + 0.95 * Math.cos(((u - 0.25) / 0.75) * (Math.PI / 2));
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padL = 75, padR = 50, padT = 45, padB = 55;
    const gw = w - padL - padR;
    const gh = h - padT - padB;

    // Grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (i / 4) * gh;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); ctx.stroke();
    }

    const cycles = (state.f0 / 100) * 2.2;
    const cqNorm = state.cq / 100;

    // EGG Waveform
    ctx.beginPath();
    ctx.strokeStyle = "#0891b2";
    ctx.lineWidth = 3.5;
    for (let x = 0; x <= gw; x++) {
      const tNorm = (x / gw) * cycles + state.phase;
      const val = eggWave(tNorm, cqNorm);
      const y = padT + gh - val * (gh * 0.85);
      if (x === 0) ctx.moveTo(padL + x, y); else ctx.lineTo(padL + x, y);
    }
    ctx.stroke();

    // Axis annotations
    ctx.fillStyle = "#475569";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("Closed (מגע מלא)", padL - 10, padT + 25);
    ctx.fillText("Open (פתוח)", padL - 10, padT + gh - 8);

    ctx.textAlign = "center";
    ctx.fillText(`Closed Phase: ${state.cq}% | Open Phase: ${100 - state.cq}%`, w / 2, padT + gh + 30);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
