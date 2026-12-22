const SIM_PRESETS = {
  sim1: new Array(
    { he: "עקומה תקינה (Type A)", en: "Normal (Type A)", params: { curve: "A", pressure: 0, comp: 0.9 } },
    { he: "נוזלים באוזן התיכונה (Type B)", en: "Middle Ear Fluid (Type B)", params: { curve: "B", pressure: 0, comp: 0.1 } },
    { he: "תת-לחץ בחצוצרה (Type C)", en: "Eustachian Dysfunction (Type C)", params: { curve: "C", pressure: -220, comp: 0.7 } }
  ),
  sim2: new Array(
    { he: "4 ערוצים (רזולוציה נמוכה)", en: "4 Channels (Coarse)", params: { channels: 4 } },
    { he: "12 ערוצים (בינוני)", en: "12 Channels (Moderate)", params: { channels: 12 } },
    { he: "22 ערוצים (שתל מלא)", en: "22 Channels (Full Array)", params: { channels: 22 } }
  ),
  sim3: new Array(
    { he: "מרכז (0° — ללא הפרש)", en: "Center (0°)", params: { angle: 0, freq: 1000 } },
    { he: "ימין קיצוני (+75° תדר נמוך)", en: "Far Right (+75° Low Freq)", params: { angle: 75, freq: 400 } },
    { he: "שמאל (-60° תדר גבוה)", en: "Left (-60° High Freq)", params: { angle: -60, freq: 4000 } }
  ),
  sim4: new Array(
    { he: "הגברה ליניארית (1:1)", en: "Linear Gain (1:1)", params: { input: 65, ratio: 1.0, gainLow: 25 } },
    { he: "דחיסת WDRC רגילה (2.5:1)", en: "Standard WDRC (2.5:1)", params: { input: 50, ratio: 2.5, gainLow: 35 } },
    { he: "הגנה מרעש חזק (85 dB)", en: "Loud Input Protection (85 dB)", params: { input: 85, ratio: 3.5, gainLow: 35 } }
  ),
  sim5: new Array(
    { he: "קשית שתייה רגילה (20cm)", en: "Standard Straw (20cm)", params: { length: 20, diam: 5 } },
    { he: "קשית דקה (התנגדות גבוהה)", en: "Narrow Stirrer (High Z)", params: { length: 18, diam: 2.5 } },
    { he: "צינור רחב (התנגדות נמוכה)", en: "Wide Tube (Low Z)", params: { length: 15, diam: 8 } }
  ),
  sim6: new Array(
    { he: "קול דיבור תקין (CQ 48%)", en: "Modal Voice (CQ 48%)", params: { cq: 48, f0: 150 } },
    { he: "קול נשיפתי (CQ 28%)", en: "Breathy Voice (CQ 28%)", params: { cq: 28, f0: 180 } },
    { he: "קול לחוץ / יבלות (CQ 72%)", en: "Pressed / Nodules (CQ 72%)", params: { cq: 72, f0: 165 } }
  ),
  sim7: new Array(
    { he: "סגירה מלאה (100% אוראלי)", en: "Full Closure (100%)", params: { closure: 100 } },
    { he: "אי-ספיקה בינונית (65%)", en: "Moderate VPI (65%)", params: { closure: 65 } },
    { he: "אי-ספיקה חמורה (30%)", en: "Severe VPI (30%)", params: { closure: 30 } }
  ),
  sim8: new Array(
    { he: "אפאזיית ברוקה (Broca)", en: "Broca's Aphasia", params: { fluency: 25, comp: 85, rep: 30 } },
    { he: "אפאזיית ורניקה (Wernicke)", en: "Wernicke's Aphasia", params: { fluency: 85, comp: 25, rep: 25 } },
    { he: "אפאזיית הולכה (Conduction)", en: "Conduction Aphasia", params: { fluency: 80, comp: 85, rep: 20 } }
  ),
  sim9: new Array(
    { he: "שאלה (עליית טון בסוף)", en: "Question (Rising)", params: { contour: "question", span: 75 } },
    { he: "הצהרה (ירידת טון)", en: "Statement (Falling)", params: { contour: "statement", span: 55 } },
    { he: "פרוזודיה שטוחה", en: "Flat Aprosodia", params: { contour: "flat", span: 15 } }
  ),
  sim10: new Array(
    { he: "דרגה 0 — נוזל דליל (מים)", en: "Level 0 — Thin Liquid", params: { level: 0 } },
    { he: "דרגה 2 — סמיך במידה קלה", en: "Level 2 — Mildly Thick", params: { level: 2 } },
    { he: "דרגה 4 — מחית / סמיך מאוד", en: "Level 4 — Pureed / Extremely Thick", params: { level: 4 } }
  )
};
