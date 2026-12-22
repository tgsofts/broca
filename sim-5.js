const Sim5 = (() => {
  const state = {
    length: 20,
    diam: 5,
    running: true,
    phase: 0
  };

  function getControls(dict) {
    return [
      { key: "length", label: dict.strawLen, min: 8, max: 30, step: 2, unit: "cm", val: state.length },
      { key: "diam", label: dict.strawDiam, min: 2, max: 10, step: 0.5, unit: "mm", val: state.diam }
    ];
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
  }

  function reset() {
    state.length = 20;
    state.diam = 5;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function calcImpedance() {
    // Acoustic resistance scales roughly with Length / Radius^4
    const r = state.diam / 2;
    const raw = (state.length / 20) * Math.pow(5 / state.diam, 2.2) * 45;
    return Math.min(100, Math.max(10, Math.round(raw)));
  }

  function getMetrics(dict) {
    const z = calcImpedance();
    const ptpRed = Math.min(45, Math.round(z * 0.42));
    const level = z > 70 ? "גבוהה מאוד (קשית דקה)" : z > 35 ? "אופטימלית לתרגול" : "נמוכה (צינור רחב)";

    return [
      { label: dict.impedanceMetric, value: `${z}%` },
      { label: dict.ptpReduction, value: `-${ptpRed}% PTP` },
      { label: dict.exerciseLevel, value: level }
    ];
  }

  function update(dt) {
    if (state.running) state.phase += dt * 5;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const z = calcImpedance();

    // Vocal folds box on left
    const lx = 110, cy = 220;
    ctx.fillStyle = "#fce7f3";
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(lx, cy - 65, 85, 130, 14);
    ctx.fill();
    ctx.stroke();

    // Vocal folds gentle vibration
    const vib = state.running ? Math.sin(state.phase * 2.5) * (12 - z * 0.06) : 6;
    ctx.strokeStyle = "#be185d";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(lx + 42, cy - 45);
    ctx.quadraticCurveTo(lx + 42 - vib, cy, lx + 42, cy + 45);
    ctx.moveTo(lx + 42, cy - 45);
    ctx.quadraticCurveTo(lx + 42 + vib, cy, lx + 42, cy + 45);
    ctx.stroke();

    // Straw tube extending right
    const strawPxLen = 140 + (state.length / 30) * 320;
    const strawPxH = 14 + (state.diam / 10) * 44;
    const sx = lx + 85;
    const sy = cy - strawPxH / 2;

    ctx.fillStyle = "rgba(14, 165, 233, 0.14)";
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(sx, sy, strawPxLen, strawPxH, 6);
    ctx.fill();
    ctx.stroke();

    // Forward airflow & reflected back-pressure waves inside straw
    if (state.running) {
      for (let i = 0; i < 6; i++) {
        const t = ((state.phase * 0.25 + i / 6) % 1);
        const fx = sx + t * strawPxLen;
        ctx.fillStyle = "#0284c7";
        ctx.beginPath();
        ctx.arc(fx, cy - strawPxH * 0.2, 4, 0, Math.PI * 2);
        ctx.fill();

        // Reflected acoustic pressure wave returning toward vocal folds
        const bx = sx + (1 - t) * strawPxLen;
        ctx.fillStyle = "#ec4899";
        ctx.beginPath();
        ctx.arc(bx, cy + strawPxH * 0.2, 3.5 + (z / 45), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = "#334155";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("מיתרי קול (Larynx)", lx + 42, cy + 88);
    ctx.fillText(`קשית: ${state.length}cm × ${state.diam}mm`, sx + strawPxLen / 2, sy - 16);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
