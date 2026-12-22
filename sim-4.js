const Sim4 = (() => {
  const state = {
    input: 55,
    ratio: 2.5,
    gainLow: 30,
    running: true,
    pulse: 0
  };

  function calcOutput(inp) {
    const tk = 45; // Compression kneepoint at 45 dB SPL
    let out;
    if (inp <= tk) {
      out = inp + state.gainLow;
    } else {
      out = (tk + state.gainLow) + (inp - tk) / state.ratio;
    }
    return Math.min(105, out); // MPO limiting at 105 dB
  }

  function getControls(dict) {
    return [
      { key: "input", label: dict.inputDb, min: 30, max: 90, step: 5, unit: "dB SPL", val: state.input },
      { key: "ratio", label: dict.compRatio, min: 1.0, max: 4.0, step: 0.5, unit: ":1", val: state.ratio },
      { key: "gainLow", label: dict.gainLow, min: 10, max: 45, step: 5, unit: "dB", val: state.gainLow }
    ];
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
  }

  function reset() {
    state.input = 55;
    state.ratio = 2.5;
    state.gainLow = 30;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    const out = calcOutput(state.input);
    const applied = out - state.input;
    const comfort = out > 95 ? "חזק מדי (קרוב לסף אי-נוחות)" : out >= 60 ? "אופטימלי וברור" : "חלש יחסית";
    return [
      { label: dict.outputDb, value: `${out.toFixed(1)} dB` },
      { label: dict.appliedGain, value: `+${applied.toFixed(1)} dB` },
      { label: dict.comfortStatus, value: comfort }
    ];
  }

  function update(dt) {
    if (state.running) state.pulse += dt * 4;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padL = 75, padR = 50, padT = 35, padB = 45;
    const gw = w - padL - padR;
    const gh = h - padT - padB;

    const inToX = (v) => padL + ((v - 20) / 80) * gw;
    const outToY = (v) => padT + gh - ((v - 20) / 95) * gh;

    // Grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.fillStyle = "#64748b";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";
    for (let o = 30; o <= 110; o += 20) {
      const y = outToY(o);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); ctx.stroke();
      ctx.fillText(`${o} dB`, padL - 10, y + 4);
    }

    ctx.textAlign = "center";
    for (let i = 20; i <= 100; i += 20) {
      const x = inToX(i);
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + gh); ctx.stroke();
      ctx.fillText(`${i} dB`, x, padT + gh + 20);
    }

    // 1:1 Unamplified reference line
    ctx.strokeStyle = "#94a3b8";
    ctx.setLineDash(new Array(6, 6));
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(inToX(20), outToY(20));
    ctx.lineTo(inToX(100), outToY(100));
    ctx.stroke();
    ctx.setLineDash(new Array());

    // WDRC I/O Curve
    ctx.beginPath();
    ctx.strokeStyle = "#ea580c";
    ctx.lineWidth = 3.5;
    for (let inp = 20; inp <= 100; inp += 1) {
      const x = inToX(inp);
      const y = outToY(calcOutput(inp));
      if (inp === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Operating point dot
    const cx = inToX(state.input);
    const cy = outToY(calcOutput(state.input));
    const r = 9 + (state.running ? Math.sin(state.pulse) * 2.5 : 0);

    ctx.beginPath();
    ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(234, 88, 12, 0.25)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#c2410c";
    ctx.fill();
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
