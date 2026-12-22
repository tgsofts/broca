const Sim7 = (() => {
  const state = {
    closure: 95,
    running: true,
    phase: 0
  };

  function getControls(dict) {
    return [
      { key: "closure", label: dict.velarClosure, min: 20, max: 100, step: 5, unit: "%", val: state.closure }
    ];
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
  }

  function reset() {
    state.closure = 95;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    const nasalance = Math.round(12 + (100 - state.closure) * 0.72);
    const escape = state.closure >= 90 ? "אין (תקין)" : state.closure >= 65 ? "קלה–בינונית" : "משמעותית (היפר-נזאליות)";
    const stops = state.closure >= 85 ? "חדים וברורים (/p, b, t, d/)" : "חלשים / מרוככים עקב בריחת אוויר";

    return [
      { label: dict.nasalanceScore, value: `${nasalance}%` },
      { label: dict.airEscape, value: escape },
      { label: dict.stopQuality, value: stops }
    ];
  }

  function update(dt) {
    if (state.running) state.phase += dt * 6;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const cx = 250, cy = 220;

    // Pharyngeal back wall
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(cx + 120, 70, 22, 300);

    // Nasal cavity upper channel
    ctx.fillStyle = "rgba(99, 102, 241, 0.12)";
    ctx.strokeStyle = "#6366f1";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - 140, 85, 250, 75, 14);
    ctx.fill();
    ctx.stroke();

    // Oral cavity lower channel
    ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
    ctx.strokeStyle = "#10b981";
    ctx.beginPath();
    ctx.roundRect(cx - 140, 225, 250, 85, 14);
    ctx.fill();
    ctx.stroke();

    // Velum (soft palate) hinge closing gap to pharyngeal wall
    const gap = (1 - state.closure / 100) * 65;
    ctx.strokeStyle = "#4f46e5";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx + 35, 185);
    ctx.lineTo(cx + 118 - gap, 165 + gap * 0.7);
    ctx.stroke();

    // Animated airflow particles splitting between Oral and Nasal
    if (state.running) {
      const nasalRatio = (100 - state.closure) / 100;
      for (let i = 0; i < 8; i++) {
        const t = ((state.phase * 0.25 + i / 8) % 1);
        const isNasal = (i / 8) < nasalRatio;
        if (isNasal) {
          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(cx + 95 - t * 220, 122, 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#10b981";
          ctx.beginPath();
          ctx.arc(cx + 95 - t * 220, 268, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Dual bar meter on the right (Oral vs Nasal energy)
    const bx = 520, by = 95, bw = 55, bh = 250;
    const nasalPct = (12 + (100 - state.closure) * 0.72) / 100;
    const oralPct = 1 - nasalPct;

    ctx.fillStyle = "#10b981";
    ctx.fillRect(bx, by + bh * (1 - oralPct), bw, bh * oralPct);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(bx + 95, by + bh * (1 - nasalPct), bw, bh * nasalPct);

    ctx.fillStyle = "#334155";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Nasal Cavity (חלל האף)", cx - 15, 75);
    ctx.fillText("Oral Cavity (חלל הפה)", cx - 15, 330);
    ctx.fillText("Oral", bx + bw / 2, by + bh + 22);
    ctx.fillText("Nasal", bx + 95 + bw / 2, by + bh + 22);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
