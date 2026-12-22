const Sim9 = (() => {
  let audioCtx = null;
  const state = {
    contour: "question",
    span: 75,
    playInt: "off",
    running: true,
    cursor: 0
  };

  function getPitchAt(t) {
    const base = 160;
    const s = state.span;
    if (state.contour === "statement") {
      return base + s * 0.35 - t * s * 0.85;
    }
    if (state.contour === "question") {
      return base - s * 0.1 + Math.pow(t, 2.2) * s * 1.15;
    }
    if (state.contour === "emphasis") {
      const peak = Math.exp(-Math.pow((t - 0.52) / 0.16, 2));
      return base - s * 0.15 + peak * s * 1.25;
    }
    // Flat aprosodia
    return base + Math.sin(t * Math.PI * 2) * (s * 0.08);
  }

  function playProsodyContour() {
    if (document.getElementById("btn-sound")?.textContent === "🔇") return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const dur = 0.95;
      const osc = audioCtx.createOscillator();
      const filt = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      osc.type = "sawtooth";
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(1100, now);

      const steps = 24;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        osc.frequency.setValueAtTime(getPitchAt(t), now + t * dur);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
      gain.gain.setValueAtTime(0.26, now + dur - 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(filt);
      filt.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch {}
  }

  function getControls(dict) {
    return [
      {
        key: "contour", label: dict.contourType, type: "toggle", val: state.contour,
        options: [
          { value: "statement", label: dict.contStatement },
          { value: "question", label: dict.contQuestion },
          { value: "emphasis", label: dict.contEmphasis },
          { value: "flat", label: dict.contFlat }
        ]
      },
      { key: "span", label: dict.pitchSpan, min: 15, max: 120, step: 5, unit: "Hz", val: state.span },
      {
        key: "playInt", label: dict.playContour, type: "toggle", val: state.playInt,
        options: [{ value: "on", label: "🎵 " + dict.playContour }]
      }
    ];
  }

  function setParam(key, val) {
    if (key === "playInt") {
      playProsodyContour();
      return;
    }
    state[key] = key === "span" ? parseFloat(val) : val;
    playProsodyContour();
  }

  function reset() {
    state.contour = "question";
    state.span = 75;
    state.running = true;
    state.cursor = 0;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    let intent = "מסירת מידע עובדתי (ירידת טון)";
    if (state.contour === "question") intent = "בקשת אישור / שאלה (עלייה סופית)";
    else if (state.contour === "emphasis") intent = "מיקוד והדגשת מילת מפתח";
    else if (state.contour === "flat") intent = "שטוח רגשית (אופייני לפגיעת המיספרה ימנית / פרקינסון)";

    return [
      { label: dict.pitchSpan, value: `${state.span} Hz` },
      { label: dict.pragmaticIntent, value: intent }
    ];
  }

  function update(dt) {
    if (state.running) state.cursor = (state.cursor + dt * 0.55) % 1;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padL = 75, padR = 50, padT = 45, padB = 55;
    const gw = w - padL - padR;
    const gh = h - padT - padB;

    const fToY = (f) => padT + gh - ((f - 90) / 220) * gh;

    // Grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.fillStyle = "#64748b";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";
    for (let f = 100; f <= 300; f += 50) {
      const y = fToY(f);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); ctx.stroke();
      ctx.fillText(`${f} Hz`, padL - 10, y + 4);
    }

    // Syllable segments
    const syllables = ["הַ-", "יֶ-", "לֶד", "הוֹ-", "לֵךְ"];
    ctx.textAlign = "center";
    syllables.forEach((syl, idx) => {
      const sx = padL + ((idx + 0.5) / syllables.length) * gw;
      ctx.fillStyle = "#334155";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(syl, sx, padT + gh + 28);
    });

    // F0 Pitch contour curve
    ctx.beginPath();
    ctx.strokeStyle = "#0d9488";
    ctx.lineWidth = 4;
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const x = padL + t * gw;
      const y = fToY(getPitchAt(t));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Animated tracker dot
    const cx = padL + state.cursor * gw;
    const cy = fToY(getPitchAt(state.cursor));
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
