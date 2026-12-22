const Sim3 = (() => {
  let audioCtx = null;
  const state = {
    angle: 45,
    freq: 1000,
    playSt: "off",
    running: true,
    wave: 0
  };

  function playStereoCue() {
    if (document.getElementById("btn-sound")?.textContent === "🔇") return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const panner = audioCtx.createStereoPanner();

      osc.type = "sine";
      osc.frequency.setValueAtTime(state.freq, now);
      panner.pan.setValueAtTime(Math.sin((state.angle * Math.PI) / 180), now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.connect(gain);
      gain.connect(panner);
      panner.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    } catch {}
  }

  function getControls(dict) {
    return [
      { key: "angle", label: dict.angleLabel, min: -90, max: 90, step: 5, unit: "°", val: state.angle },
      { key: "freq", label: dict.testFreq, min: 250, max: 4000, step: 250, unit: "Hz", val: state.freq },
      {
        key: "playSt", label: dict.playStereo, type: "toggle", val: state.playSt,
        options: [{ value: "on", label: "🎧 " + dict.playStereo }]
      }
    ];
  }

  function setParam(key, val) {
    if (key === "playSt") {
      playStereoCue();
      return;
    }
    state[key] = parseFloat(val);
    playStereoCue();
  }

  function reset() {
    state.angle = 45;
    state.freq = 1000;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    const rad = (state.angle * Math.PI) / 180;
    const itd = Math.round(660 * Math.sin(rad));
    const headFactor = Math.min(1, state.freq / 3000);
    const ild = (14 * Math.sin(rad) * headFactor).toFixed(1);
    const side = state.angle === 0 ? "מרכז (0°)" : state.angle > 0 ? `ימין (+${state.angle}°)` : `שמאל (${state.angle}°)`;

    return [
      { label: dict.itdMetric, value: `${itd} μs` },
      { label: dict.ildMetric, value: `${ild} dB` },
      { label: dict.perceivedSide, value: side }
    ];
  }

  function update(dt) {
    if (state.running) state.wave = (state.wave + dt * 1.4) % 1;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = 275;

    // Semicircular azimuth arc
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.setLineDash(new Array(6, 6));
    ctx.beginPath();
    ctx.arc(cx, cy, 185, Math.PI, 0);
    ctx.stroke();
    ctx.setLineDash(new Array());

    // Head circle (top-down view)
    ctx.fillStyle = "#f3e8ff";
    ctx.strokeStyle = "#9333ea";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nose pointing up (0°)
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 50);
    ctx.lineTo(cx, cy - 66);
    ctx.lineTo(cx + 10, cy - 50);
    ctx.fillStyle = "#9333ea";
    ctx.fill();

    // Left & Right ears
    ctx.fillStyle = "#7e22ce";
    ctx.beginPath();
    ctx.ellipse(cx - 56, cy, 7, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 56, cy, 7, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sound source position on arc
    const rad = ((state.angle - 90) * Math.PI) / 180;
    const sx = cx + Math.cos(rad) * 185;
    const sy = cy + Math.sin(rad) * 185;

    // Expanding sound rings from source
    if (state.running) {
      ctx.strokeStyle = `rgba(147, 51, 234, ${1 - state.wave})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 14 + state.wave * 65, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Speaker icon circle
    ctx.beginPath();
    ctx.arc(sx, sy, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#7e22ce";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#334155";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("L (-90°)", cx - 215, cy + 5);
    ctx.fillText("R (+90°)", cx + 215, cy + 5);
    ctx.fillText("0°", cx, cy - 200);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
