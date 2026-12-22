const Sim8 = (() => {
  const state = {
    fluency: 25,
    comp: 85,
    rep: 30,
    running: true,
    pulse: 0
  };

  function getControls(dict) {
    return [
      { key: "fluency", label: dict.fluencyScore, min: 10, max: 100, step: 5, unit: "%", val: state.fluency },
      { key: "comp", label: dict.compScore, min: 10, max: 100, step: 5, unit: "%", val: state.comp },
      { key: "rep", label: dict.repScore, min: 10, max: 100, step: 5, unit: "%", val: state.rep }
    ];
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
  }

  function reset() {
    state.fluency = 25;
    state.comp = 85;
    state.rep = 30;
    state.running = true;
  }

  function togglePlay() {
    state.running = !state.running;
  }

  function diagnoseAphasia() {
    const fl = state.fluency >= 55;
    const co = state.comp >= 55;
    const rp = state.rep >= 55;

    if (!fl && co && !rp) return { name: "אפאזיית ברוקה (Broca)", area: "אונה מצחית תחתונה (IFG)", rx: 245, ry: 175 };
    if (fl && !co && !rp) return { name: "אפאזיית ורניקה (Wernicke)", area: "אונה רקתית עליונה (STG)", rx: 415, ry: 220 };
    if (fl && co && !rp) return { name: "אפאזיית הולכה (Conduction)", area: "Arcuate Fasciculus", rx: 345, ry: 185 };
    if (!fl && !co && !rp) return { name: "אפאזיה גלובלית (Global)", area: "פגיעה פרי-סילביאנית נרחבת", rx: 325, ry: 195 };
    if (!fl && co && rp) return { name: "אפאזיה מוטורית טרנס-קורטיקלית", area: "קדמית לאזור ברוקה", rx: 205, ry: 145 };
    if (fl && !co && rp) return { name: "אפאזיה סנסורית טרנס-קורטיקלית", area: "אחורית לאזור ורניקה", rx: 465, ry: 205 };
    if (fl && co && rp) return { name: "אפאזיה אנומית / תקין", area: "גירוס אנגולרי / שמור", rx: 435, ry: 165 };
    return { name: "אפאזיה טרנס-קורטיקלית מעורבת", area: "אזורי גבול קורטיקליים", rx: 310, ry: 130 };
  }

  function getMetrics(dict) {
    const dx = diagnoseAphasia();
    return [
      { label: dict.aphasiaType, value: dx.name },
      { label: dict.brainRegion, value: dx.area }
    ];
  }

  function update(dt) {
    if (state.running) state.pulse += dt * 4.5;
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const dx = diagnoseAphasia();

    // Left Hemisphere schematic silhouette (facing left)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(165, 220);
    ctx.bezierCurveTo(155, 110, 270, 65, 395, 75);
    ctx.bezierCurveTo(510, 85, 565, 155, 545, 245);
    ctx.bezierCurveTo(530, 310, 460, 325, 420, 315);
    // Cerebellum bump
    ctx.bezierCurveTo(445, 355, 375, 375, 345, 330);
    // Temporal lobe bottom
    ctx.bezierCurveTo(285, 345, 210, 315, 215, 265);
    ctx.bezierCurveTo(185, 265, 168, 245, 165, 220);
    ctx.fillStyle = "#fef2f2";
    ctx.fill();
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Sylvian fissure & Arcuate fasciculus arc
    ctx.strokeStyle = "#fca5a5";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(235, 235);
    ctx.quadraticCurveTo(320, 215, 410, 195);
    ctx.stroke();

    ctx.setLineDash(new Array(5, 5));
    ctx.strokeStyle = "#64748b";
    ctx.beginPath();
    ctx.arc(335, 215, 75, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.setLineDash(new Array());

    // Reference landmarks (Broca & Wernicke)
    ctx.fillStyle = "#475569";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Broca's Area", 245, 152);
    ctx.fillText("Wernicke's Area", 425, 250);

    // Active lesion highlight
    const r = 24 + (state.running ? Math.sin(state.pulse) * 4 : 0);
    ctx.beginPath();
    ctx.arc(dx.rx, dx.ry, r + 10, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(220, 38, 38, 0.22)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(dx.rx, dx.ry, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.restore();
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
