const I18N = {
  he: {
    pageTitle: "broca — מעבדה קלינית לקלינאות תקשורת",
    subtitle: "מעבדה קלינית לקלינאות תקשורת",
    shareBtn: "שלח לחבר",
    copiedMsg: "הקישור לניסוי הועתק! מוכן לשליחה",
    btnPlay: "▶ הפעל",
    btnPause: "⏸ השהה",
    btnReset: "↺ איפוס",
    paramsTitle: "פרמטרים לניסוי",

    tabSim1: "טימפנומטריה ואוזן תיכונה",
    formulaSim1: "Compliance (mL) vs Pressure (daPa) | נורמה: לחץ ±50 daPa, היענות 0.3–1.6 mL",

    tabSim2: "שתל שבלול (Vocoder)",
    formulaSim2: "N_channels: מספר אלקטרודות פעילות בשבלול קובע את הרזולוציה הספקטרלית",

    tabSim3: "מיקום מקור קול (ITD/ILD)",
    formulaSim3: "ITD ≈ (d / c)·sin(θ) (עד ~660μs) | ILD: הצללת ראש בתדרים גבוהים",

    tabSim4: "דחיסת טווח דינמי (WDRC)",
    formulaSim4: "CR = ΔInput / ΔOutput | הגברה גבוהה לקלט חלש, הגנה לקלט חזק",

    tabSim5: "תהודת קשית (SOVT)",
    formulaSim5: "Z_tract ↑ (אימפדנס אקוסטי) ← הפחתת לחץ סף לפונציה (PTP) ועומס מיתרים",

    tabSim6: "אלקטרוגלוטוגרפיה (EGG)",
    formulaSim6: "CQ (Contact Quotient) = t_closed / T_cycle | טווח תקין: 40%–55%",

    tabSim7: "אי-ספיקת חיך-לוע (VPI)",
    formulaSim7: "Nasalance (%) = A_nasal / (A_nasal + A_oral) × 100 | סף תקין: <25%",

    tabSim8: "מיפוי מוקדי אפאזיה",
    formulaSim8: "אבחנה מבדלת קלינית לפי שטף דיבור, הבנה שמיעתית ויכולת חזרה",

    tabSim9: "פרוזודיה והנגנה",
    formulaSim9: "שאלה: עליית F₀ בסוף מבע | הצהרה: ירידת F₀ | הדגשה: שיא F₀ + הארכת הברה",

    tabSim10: "סולם בליעה IDDSI",
    formulaSim10: "מבחן מזרק 10mL (10 שניות): דרגה 0 (<1mL) עד דרגה 4 (10mL נשאר)",

    tympType: "סוג עקומה",
    typeA: "Type A (תקין)",
    typeB: "Type B (שטוחה — נוזלים/נקב)",
    typeC: "Type C (לחץ שלילי)",
    typeAs: "Type As (נוקשות עצמימים)",
    earPressure: "לחץ אוויר",
    compliance: "היענות שיא",
    clinicalFinding: "ממצא משוער",

    channelsLabel: "מספר ערוצים (אלקטרודות)",
    playVocoder: "השמע סינתזת שתל",
    spectralRes: "הפרדה ספקטרלית",
    speechClarity: "זיהוי דיבור בשקט",

    angleLabel: "זווית מקור הקול",
    testFreq: "תדר בדיקה",
    playStereo: "השמע בסטריאו",
    itdMetric: "הפרש זמן (ITD)",
    ildMetric: "הפרש עוצמה (ILD)",
    perceivedSide: "כיוון נתפס",

    inputDb: "עוצמת קלט",
    compRatio: "יחס דחיסה (Ratio)",
    gainLow: "הגברה לצליל חלש",
    outputDb: "עוצמת פלט לאוזן",
    appliedGain: "הגברה בפועל",
    comfortStatus: "נוחות שמיעתית",

    strawLen: "אורך קשית",
    strawDiam: "קוטר קשית",
    impedanceMetric: "אימפדנס אקוסטי",
    ptpReduction: "הפחתת עומס מיתרים",
    exerciseLevel: "רמת התנגדות",

    contactQuotient: "אחוז מגע (CQ)",
    f0Voice: "תדר יסודי (F₀)",
    glottalMode: "תבנית סגירה",
    vocalLoad: "עומס מכני",

    velarClosure: "סגירת חיך-לוע",
    nasalanceScore: "מדד נזאליות (Nasalance)",
    airEscape: "בריחת אוויר אפית",
    stopQuality: "איכות עיצורים סותמים",

    fluencyScore: "שטף דיבור",
    compScore: "הבנה שמיעתית",
    repScore: "יכולת חזרה",
    aphasiaType: "סוג אפאזיה",
    brainRegion: "מוקד פגיעה מוחי",

    contourType: "תבנית הנגנה",
    contStatement: "הצהרה רגילה",
    contQuestion: "שאלת כן/לא",
    contEmphasis: "הדגשה רגשית",
    contFlat: "פרוזודיה שטוחה (אפרוזודיה)",
    pitchSpan: "מנעד טונאלי (ΔF₀)",
    playContour: "השמע הנגנה",
    pragmaticIntent: "כוונה תקשורתית",

    iddsiLevel: "דרגת IDDSI",
    flowRate: "מהירות זרימה",
    syringeRem: "נשאר במזרק (10 שנ')",
    aspirationRisk: "סיכון לאספירציה בנוזל דליל"
  },
    en: {
    pageTitle: "broca — Clinical Speech-Language Pathology Lab",
    subtitle: "Clinical Speech & Audiology Lab",
    shareBtn: "Share with a Friend",
    copiedMsg: "Experiment link copied! Ready to share",
    btnPlay: "▶ Play",
    btnPause: "⏸ Pause",
    btnReset: "↺ Reset",
    paramsTitle: "Experiment Parameters",

    tabSim1: "Tympanometry (Middle Ear)",
    formulaSim1: "Compliance (mL) vs Pressure (daPa) | Normal: ±50 daPa, 0.3–1.6 mL",

    tabSim2: "Cochlear Implant Vocoder",
    formulaSim2: "N_channels: Active intracochlear electrodes determine spectral resolution",

    tabSim3: "Sound Localization (ITD/ILD)",
    formulaSim3: "ITD ≈ (d / c)·sin(θ) (up to ~660μs) | ILD: Head shadow at high frequencies",

    tabSim4: "WDRC Hearing Aid Compression",
    formulaSim4: "CR = ΔInput / ΔOutput | High gain for soft inputs, protection for loud inputs",

    tabSim5: "Straw Phonation (SOVT)",
    formulaSim5: "Z_tract ↑ (Acoustic Impedance) → Lowers Phonation Threshold Pressure (PTP)",

    tabSim6: "Electroglottography (EGG)",
    formulaSim6: "CQ (Contact Quotient) = t_closed / T_cycle | Typical Modal: 40%–55%",

    tabSim7: "Velopharyngeal Function (VPI)",
    formulaSim7: "Nasalance (%) = A_nasal / (A_nasal + A_oral) × 100 | Normal Oral: <25%",

    tabSim8: "Aphasia Brain Localization",
    formulaSim8: "Clinical differential diagnosis by Fluency, Auditory Comprehension & Repetition",

    tabSim9: "Prosody & Pitch Contour",
    formulaSim9: "Question: Terminal F₀ Rise | Statement: Terminal F₀ Fall | Focus: Peak + Duration",

    tabSim10: "IDDSI Swallowing Scale",
    formulaSim10: "10mL Syringe Flow Test (10s): Level 0 (<1mL left) to Level 4 (10mL left)",

    tympType: "Tympanogram Type",
    typeA: "Type A (Normal)",
    typeB: "Type B (Flat — Fluid/Perf)",
    typeC: "Type C (Negative Pressure)",
    typeAs: "Type As (Stiff Ossicles)",
    earPressure: "Peak Pressure",
    compliance: "Static Compliance",
    clinicalFinding: "Clinical Impression",

    channelsLabel: "Active Channels",
    playVocoder: "Play CI Vocoder",
    spectralRes: "Spectral Resolution",
    speechClarity: "Quiet Recognition",

    angleLabel: "Azimuth Angle",
    testFreq: "Test Frequency",
    playStereo: "Play Stereo Cue",
    itdMetric: "Time Diff (ITD)",
    ildMetric: "Level Diff (ILD)",
    perceivedSide: "Perceived Direction",

    inputDb: "Input Level",
    compRatio: "Compression Ratio",
    gainLow: "Soft-Level Gain",
    outputDb: "Output to Ear",
    appliedGain: "Applied Gain",
    comfortStatus: "Loudness Comfort",

    strawLen: "Straw Length",
    strawDiam: "Straw Diameter",
    impedanceMetric: "Acoustic Impedance",
    ptpReduction: "Vocal Fold Unloading",
    exerciseLevel: "Resistance Level",

    contactQuotient: "Contact Quotient (CQ)",
    f0Voice: "Fundamental Freq (F₀)",
    glottalMode: "Glottal Pattern",
    vocalLoad: "Mechanical Stress",

    velarClosure: "Velopharyngeal Closure",
    nasalanceScore: "Nasalance Score",
    airEscape: "Nasal Air Emission",
    stopQuality: "Stop Consonant Clarity",

    fluencyScore: "Speech Fluency",
    compScore: "Comprehension",
    repScore: "Repetition",
    aphasiaType: "Aphasia Syndrome",
    brainRegion: "Lesion Localization",

    contourType: "Intonation Pattern",
    contStatement: "Declarative Statement",
    contQuestion: "Yes/No Question",
    contEmphasis: "Emphatic Stress",
    contFlat: "Flat (Aprosodia)",
    pitchSpan: "Pitch Excursion (ΔF₀)",
    playContour: "Play Contour",
    pragmaticIntent: "Pragmatic Meaning",

    iddsiLevel: "IDDSI Level",
    flowRate: "Flow Speed",
    syringeRem: "Syringe Remaining (10s)",
    aspirationRisk: "Thin-Liquid Aspiration Risk"
  }
};

