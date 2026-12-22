const Sim1 = (() => {
  const state = {
    curve: "A",
    pressure: 0,
    comp: 0.9,
    running: true,
    sweep: 0
  };

  function getControls(dict) {
    return [
      {
        key: "curve", label: dict.tympType, type: "toggle", val: state.curve,
        options: [
          { value: "A", label: dict.typeA },
          { value: "B", label: dict.typeB },
          { value: "C", label: dict.typeC },
          { value: "As", label: dict.typeAs }
        ]
      },
      { key: "pressure", label: dict.earPressure, min: -300, max: 150, step: 10, unit: "daPa", val: state.pressure },
      { key: "comp", label: dict.compliance, min: 0.1, max: 2.0, step: 0.1, unit: "mL", val: state.comp }
    ];
  }

  function setParam(key, val) {
    if (key === "curve") {
      state.curve = val;
      if (val === "A") { state.pressure = 0; state.comp = 0.9; }
      else if (val === "B") { state.pressure = 0; state.comp = 0.1; }
      else if (val === "C") { state.pressure = -220; state.comp = 0.7; }
      else if (val === "As") { state.pressure = 0; state.comp = 0.2; }
    } else {
      state[key] = parseFloat(val);
    }
  }

  function reset() {
    state.curve = "A";
    state.pressure = 0;
    state.comp = 0.9;
    state.running = true;
    state.sweep = 0;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function getMetrics(dict) {
    let finding = "תנועתיות עור תוף תקינה";
    if (state.curve === "B" || state.comp <= 0.15) finding = "חשד לנוזלים באוזן התיכונה / נקב";
    else if (state.curve === "C" || state.pressure < -100) finding = "תת-לחץ (תפקוד לקוי של חצוצרת השמע)";
    else if (state.curve === "As" || state.comp < 0.3) finding = "נוקשות בעצמימי השמע (אוטוסקלרוזיס)";

    return [
      { label: dict.earPressure, value: `${state.pressure} daPa` },
      { label: dict.compliance, value: `${state.comp.toFixed(1)} mL` },
      { label: dict.clinicalFinding, value: finding }
    ];
  }

  function update(dt) {
    if (state.running) state.sweep = (state.sweep + dt * 0.4) % 1;
    return false;
  }

  function complianceAt(p) {
    if (state.curve === "B") return 0.08 + 0.02 * Math.exp(-Math.pow((p - state.pressure) / 150, 2));
    const width = state.curve === "As" ? 75 : 55;
    return 0.08 + state.comp * Math.exp(-Math.pow((p - state.pressure) / width, 2));
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padL = 75, padR = 45, padT = 40, padB = 45;
    const gw = w - padL - padR;
    const gh = h - padT - padB;

    const pToX = (p) => padL + ((p + 400) / 600) * gw;
    const cToY = (c) => padT + gh - (c / 2.2) * gh;

    // Normal normative box (-100 to +50 daPa, 0.3 to 1.6 mL)
    ctx.fillStyle = "rgba(16, 185, 129, 0.10)";
    ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
    ctx.lineWidth = 1.5;
    const nx1 = pToX(-100), nx2 = pToX(50);
    const ny1 = cToY(1.6), ny2 = cToY(0.3);
    ctx.fillRect(nx1, ny1, nx2 - nx1, ny2 - ny1);
    ctx.strokeRect(nx1, ny1, nx2 - nx1, ny2 - ny1);

    // Grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.fillStyle = "#64748b";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";
    for (let c = 0; c <= 2.0; c += 0.5) {
      const y = cToY(c);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); ctx.stroke();
      ctx.fillText(`${c.toFixed(1)} mL`, padL - 10, y + 4);
    }

    ctx.textAlign = "center";
    for (let p = -400; p <= 200; p += 100) {
      const x = pToX(p);
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + gh); ctx.stroke();
      ctx.fillText(`${p} daPa`, x, padT + gh + 20);
    }

    // Tympanogram curve
    ctx.beginPath();
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3.5;
    for (let p = -400; p <= 200; p += 5) {
      const x = pToX(p);
      const y = cToY(complianceAt(p));
      if (p === -400) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Animated pressure probe dot
    const curP = -400 + state.sweep * 600;
    const px = pToX(curP);
    const py = cToY(complianceAt(curP));
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#1d4ed8";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
