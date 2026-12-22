const Sim2 = (() => {
  let audioCtx = null;
  const state = {
    channels: 12,
    playVoc: "off",
    running: true,
    phase: 0
  };

  function playVocoderChord() {
    if (document.getElementById("btn-sound")?.textContent === "🔇") return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const n = state.channels;
      const master = audioCtx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
      master.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      master.connect(audioCtx.destination);

      for (let i = 0; i < n; i++) {
        const freq = 300 * Math.pow(16, i / Math.max(1, n - 1));
        const osc = audioCtx.createOscillator();
        const chGain = audioCtx.createGain();
        // Formant-like weighting around 500Hz and 1800Hz
        const w1 = Math.exp(-Math.pow((freq - 500) / 300, 2));
        const w2 = Math.exp(-Math.pow((freq - 1800) / 500, 2));
        osc.type = n <= 6 ? "square" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        chGain.gain.setValueAtTime((0.15 + w1 + w2) / n, now);
        osc.connect(chGain);
        chGain.connect(master);
        osc.start(now);
        osc.stop(now + 0.78);
      }
    } catch {}
  }

  function getControls(dict) {
    return [
      { key: "channels", label: dict.channelsLabel, min: 4, max: 22, step: 2, unit: "ch", val: state.channels },
      {
        key: "playVoc", label: dict.playVocoder, type: "toggle", val: state.playVoc,
        options: [{ value: "on", label: "🔊 " + dict.playVocoder }]
      }
    ];
  }

  function setParam(key, val) {
    if (key === "playVoc") {
      playVocoderChord();
      return;
    }
    state[key] = parseInt(val, 10);
    playVocoderChord();
  }

  function reset() {
    state.channels = 12;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    const clarity = Math.min(96, Math.round(28 + (state.channels / 22) * 68));
    const res = state.channels <= 6 ? "גסה (Coarse)" : state.channels <= 14 ? "בינונית (Moderate)" : "גבוהה (Fine)";
    return [
      { label: dict.channelsLabel, value: `${state.channels} / 22` },
      { label: dict.spectralRes, value: res },
      { label: dict.speechClarity, value: `${clarity}%` }
    ];
  }

  function update(dt) {
    if (state.running) state.phase += dt * 4.5;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padL = 60, padR = 60, padT = 50, padB = 55;
    const gw = w - padL - padR;
    const gh = h - padT - padB;

    const n = state.channels;
    const barW = (gw / n) - 6;

    for (let i = 0; i < n; i++) {
      const norm = i / Math.max(1, n - 1);
      const freq = Math.round(300 * Math.pow(16, norm));
      const f1Peak = Math.exp(-Math.pow((norm - 0.25) / 0.14, 2));
      const f2Peak = Math.exp(-Math.pow((norm - 0.68) / 0.16, 2));
      const mod = state.running ? 0.88 + 0.12 * Math.sin(state.phase + i * 0.7) : 1;
      const energy = Math.min(1, (0.18 + f1Peak * 0.8 + f2Peak * 0.65) * mod);

      const x = padL + i * (gw / n) + 3;
      const bh = energy * gh;
      const y = padT + gh - bh;

      ctx.fillStyle = energy > 0.65 ? "#10b981" : "#34d399";
      ctx.beginPath();
      ctx.roundRect(x, y, Math.max(8, barW), bh, 6);
      ctx.fill();

      // Electrode contact dot at bottom
      ctx.fillStyle = "#065f46";
      ctx.beginPath();
      ctx.arc(x + Math.max(8, barW) / 2, padT + gh + 16, 4, 0, Math.PI * 2);
      ctx.fill();

      if (n <= 12 || i % 2 === 0) {
        ctx.fillStyle = "#475569";
        ctx.font = "11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(freq >= 1000 ? `${(freq / 1000).toFixed(1)}k` : `${freq}`, x + Math.max(8, barW) / 2, padT + gh + 34);
      }
    }
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
