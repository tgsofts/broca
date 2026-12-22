const Sim10 = (() => {
  const state = {
    level: 2,
    running: true,
    timer: 0
  };

  const IDDSI_SPECS = [
    { lvl: 0, name: "0 — דליל (Thin)", rem: 0.4, color: "#38bdf8", desc: "מהירה מאוד (מים)" },
    { lvl: 1, name: "1 — סמיך מעט (Slightly Thick)", rem: 2.5, color: "#2dd4bf", desc: "מהירה (מיץ סמיך)" },
    { lvl: 2, name: "2 — סמיך במידה קלה (Mildly Thick)", rem: 6.0, color: "#f59e0b", desc: "בינונית (נקטר)" },
    { lvl: 3, name: "3 — סמיך בינוני (Moderately Thick)", rem: 8.8, color: "#ea580c", desc: "איטית (דבש נוזלי)" },
    { lvl: 4, name: "4 — סמיך מאוד / מחית (Extremely Thick)", rem: 10.0, color: "#9333ea", desc: "אין טפטוף (פירה)" }
  ];

  function getControls(dict) {
    return [
      { key: "level", label: dict.iddsiLevel, min: 0, max: 4, step: 1, unit: "IDDSI", val: state.level }
    ];
  }

  function setParam(key, val) {
    state.level = parseInt(val, 10);
    state.timer = 0;
  }

  function reset() {
    state.level = 2;
    state.timer = 0;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    const spec = IDDSI_SPECS[state.level];
    return [
      { label: dict.iddsiLevel, value: spec.name },
      { label: dict.syringeRem, value: `${spec.rem.toFixed(1)} mL` },
      { label: dict.flowRate, value: spec.desc }
    ];
  }

  function update(dt) {
    if (state.running) {
      state.timer = (state.timer + dt * 1.2) % 12; // 10s test + 2s pause
    }
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const spec = IDDSI_SPECS[state.level];
    const elapsed = Math.min(10, state.timer);
    const drained = ((10 - spec.rem) * (elapsed / 10));
    const currentVol = Math.max(spec.rem, 10 - drained);

    // Syringe body centered
    const sx = 220, sy = 75, sw = 90, sh = 210;

    // Liquid inside syringe
    const liqH = (currentVol / 10) * sh;
    ctx.fillStyle = spec.color;
    ctx.beginPath();
    ctx.roundRect(sx + 4, sy + sh - liqH, sw - 8, liqH, 6);
    ctx.fill();

    // Syringe glass outline & 1mL ticks
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(sx, sy, sw, sh, 8);
    ctx.stroke();

    // Syringe nozzle
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(sx + sw / 2 - 7, sy + sh, 14, 24);

    ctx.fillStyle = "#334155";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "right";
    for (let m = 2; m <= 10; m += 2) {
      const ty = sy + sh - (m / 10) * sh;
      ctx.beginPath();
      ctx.moveTo(sx, ty);
      ctx.lineTo(sx + 16, ty);
      ctx.stroke();
      ctx.fillText(`${m} mL`, sx - 10, ty + 4);
    }

    // Falling drops from nozzle while draining
    if (state.running && state.timer < 10 && spec.rem < 10) {
      const dropY = sy + sh + 30 + ((state.timer * 140) % 95);
      ctx.fillStyle = spec.color;
      ctx.beginPath();
      ctx.arc(sx + sw / 2, dropY, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Right side: 10-second timer & IDDSI scale ladder
    const rx = 430;
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`⏱️ מבחן זרימה: ${elapsed.toFixed(1)}s / 10.0s`, rx, 105);
    ctx.font = "15px sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText(`נפח שנותר במזרק: ${currentVol.toFixed(1)} mL`, rx, 138);

    // IDDSI level badges
    IDDSI_SPECS.forEach((item, idx) => {
      const by = 175 + idx * 38;
      const active = idx === state.level;
      ctx.fillStyle = active ? item.color : "#f1f5f9";
      ctx.beginPath();
      ctx.roundRect(rx, by, 280, 30, 8);
      ctx.fill();
      ctx.fillStyle = active ? "#ffffff" : "#475569";
      ctx.font = active ? "bold 13px sans-serif" : "13px sans-serif";
      ctx.fillText(item.name, rx + 12, by + 20);
    });
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
