/* Medical abbreviations dictionary — WHO / NHS / ISMP safety-oriented
   Categories: frequency, route, form, unit, instruction, packaging
   danger:true items should be avoided in handwritten orders; use safer alternative.
*/
window.MED_ABBR = [
  {
    "abbr": "OD",
    "full": {
      "fa": "یک بار در روز",
      "en": "Once daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "معمولاً یعنی یک نوبت در شبانه‌روز.",
      "en": "Usually means one dose per day."
    },
    "danger": true,
    "warn": {
      "fa": "ممکن است با «چشم راست» (oculus dexter) اشتباه شود.",
      "en": "Ambiguous: also means right eye (oculus dexter)."
    },
    "safer": {
      "fa": "بنویسید: once daily یا ۱ بار در روز",
      "en": "Write: once daily"
    }
  },
  {
    "abbr": "BD",
    "full": {
      "fa": "دو بار در روز",
      "en": "Twice daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "معادل BID؛ معمولاً هر ۱۲ ساعت.",
      "en": "Same as BID; typically every 12 hours."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "BID",
    "full": {
      "fa": "دو بار در روز",
      "en": "Twice daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از bis in die؛ دو نوبت در روز.",
      "en": "From bis in die; two times a day."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "TDS",
    "full": {
      "fa": "سه بار در روز",
      "en": "Three times daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "معادل TID؛ معمولاً هر ۸ ساعت.",
      "en": "Same as TID; typically every 8 hours."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "TID",
    "full": {
      "fa": "سه بار در روز",
      "en": "Three times daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از ter in die.",
      "en": "From ter in die."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "QDS",
    "full": {
      "fa": "چهار بار در روز",
      "en": "Four times daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "معادل QID؛ معمولاً هر ۶ ساعت.",
      "en": "Same as QID; typically every 6 hours."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "QID",
    "full": {
      "fa": "چهار بار در روز",
      "en": "Four times daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از quater in die.",
      "en": "From quater in die."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "PRN",
    "full": {
      "fa": "در صورت نیاز",
      "en": "As needed / when required"
    },
    "cat": "frequency",
    "desc": {
      "fa": "فقط وقتی علامت یا درد وجود دارد؛ حداکثر دوز روزانه را مشخص کنید.",
      "en": "Only when symptoms occur; always state maximum daily dose."
    },
    "danger": false,
    "warn": {
      "fa": "بدون حداکثر دوز روزانه خطر مصرف بیش از حد دارد.",
      "en": "Without a max daily dose, overdose risk increases."
    },
    "safer": {
      "fa": "مثلاً: PRN درد، حداکثر ۴ بار در روز",
      "en": "e.g. PRN pain, max 4 times daily"
    }
  },
  {
    "abbr": "STAT",
    "full": {
      "fa": "فوری / بلافاصله",
      "en": "Immediately"
    },
    "cat": "frequency",
    "desc": {
      "fa": "یک نوبت فوری.",
      "en": "One dose without delay."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "QD",
    "full": {
      "fa": "هر روز",
      "en": "Every day / once daily"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از quaque die.",
      "en": "From quaque die."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: خطر اشتباه با QID. استفاده توصیه نمی‌شود.",
      "en": "ISMP: easily confused with QID. Do not use."
    },
    "safer": {
      "fa": "بنویسید: once daily",
      "en": "Write: once daily"
    }
  },
  {
    "abbr": "QOD",
    "full": {
      "fa": "یک روز در میان",
      "en": "Every other day"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از quaque altera die.",
      "en": "From quaque altera die."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: خطر اشتباه با QD و QID.",
      "en": "ISMP: confused with QD and QID."
    },
    "safer": {
      "fa": "بنویسید: every other day",
      "en": "Write: every other day"
    }
  },
  {
    "abbr": "Q4H",
    "full": {
      "fa": "هر ۴ ساعت",
      "en": "Every 4 hours"
    },
    "cat": "frequency",
    "desc": {
      "fa": "در ۲۴ ساعت حداکثر ۶ نوبت مگر خلاف آن نوشته شود.",
      "en": "Up to 6 doses/24h unless stated otherwise."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "Q6H",
    "full": {
      "fa": "هر ۶ ساعت",
      "en": "Every 6 hours"
    },
    "cat": "frequency",
    "desc": {
      "fa": "چهار نوبت در شبانه‌روز.",
      "en": "Four doses per day."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "Q8H",
    "full": {
      "fa": "هر ۸ ساعت",
      "en": "Every 8 hours"
    },
    "cat": "frequency",
    "desc": {
      "fa": "سه نوبت در شبانه‌روز.",
      "en": "Three doses per day."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "Q12H",
    "full": {
      "fa": "هر ۱۲ ساعت",
      "en": "Every 12 hours"
    },
    "cat": "frequency",
    "desc": {
      "fa": "دو نوبت در شبانه‌روز با فاصلهٔ منظم.",
      "en": "Two evenly spaced doses per day."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "HS",
    "full": {
      "fa": "موقع خواب",
      "en": "At bedtime"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از hora somni.",
      "en": "From hora somni."
    },
    "danger": false,
    "warn": {
      "fa": "گاهی با half-strength اشتباه می‌شود.",
      "en": "Occasionally confused with half-strength."
    },
    "safer": {
      "fa": "بنویسید: at bedtime",
      "en": "Write: at bedtime"
    }
  },
  {
    "abbr": "AC",
    "full": {
      "fa": "قبل از غذا",
      "en": "Before meals"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از ante cibum.",
      "en": "From ante cibum."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "PC",
    "full": {
      "fa": "بعد از غذا",
      "en": "After meals"
    },
    "cat": "frequency",
    "desc": {
      "fa": "از post cibum.",
      "en": "From post cibum."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "MANE",
    "full": {
      "fa": "صبح",
      "en": "In the morning"
    },
    "cat": "frequency",
    "desc": {
      "fa": "نوبت صبحگاهی.",
      "en": "Morning dose."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "NOCTE",
    "full": {
      "fa": "شب",
      "en": "At night"
    },
    "cat": "frequency",
    "desc": {
      "fa": "نوبت شبانه.",
      "en": "Night-time dose."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SOS",
    "full": {
      "fa": "در صورت ضرورت",
      "en": "If necessary (once)"
    },
    "cat": "frequency",
    "desc": {
      "fa": "معمولاً یک نوبت در صورت نیاز شدید؛ با PRN فرق دارد.",
      "en": "Often a single dose if urgently needed; differs from ongoing PRN."
    },
    "danger": false,
    "warn": {
      "fa": "معنی در مناطق مختلف یکسان نیست.",
      "en": "Meaning varies by region."
    },
    "safer": {
      "fa": "دستور را کامل بنویسید",
      "en": "Write full instruction"
    }
  },
  {
    "abbr": "PO",
    "full": {
      "fa": "خوراکی",
      "en": "By mouth / orally"
    },
    "cat": "route",
    "desc": {
      "fa": "از per os؛ از راه دهن.",
      "en": "From per os; oral route."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "IV",
    "full": {
      "fa": "وریدی",
      "en": "Intravenous"
    },
    "cat": "route",
    "desc": {
      "fa": "تزریق داخل ورید.",
      "en": "Into a vein."
    },
    "danger": false,
    "warn": {
      "fa": "با IM و SC اشتباه نشود.",
      "en": "Do not confuse with IM or SC."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "IM",
    "full": {
      "fa": "عضلانی",
      "en": "Intramuscular"
    },
    "cat": "route",
    "desc": {
      "fa": "تزریق داخل عضله.",
      "en": "Into a muscle."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SC",
    "full": {
      "fa": "زیرجلدی",
      "en": "Subcutaneous"
    },
    "cat": "route",
    "desc": {
      "fa": "تزریق زیر پوست؛ گاهی SQ یا Subcut.",
      "en": "Under the skin; also SQ or Subcut."
    },
    "danger": false,
    "warn": {
      "fa": "علامت SC گاهی ناخوانا است.",
      "en": "SC can be misread."
    },
    "safer": {
      "fa": "بنویسید: subcutaneous",
      "en": "Write: subcutaneous"
    }
  },
  {
    "abbr": "SQ",
    "full": {
      "fa": "زیرجلدی",
      "en": "Subcutaneous"
    },
    "cat": "route",
    "desc": {
      "fa": "معادل SC.",
      "en": "Same as SC."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: با ۵ و ۰ اشتباه می‌شود.",
      "en": "ISMP: confused with 5 and 0."
    },
    "safer": {
      "fa": "بنویسید: subcutaneous",
      "en": "Write: subcutaneous"
    }
  },
  {
    "abbr": "SL",
    "full": {
      "fa": "زیرزبانی",
      "en": "Sublingual"
    },
    "cat": "route",
    "desc": {
      "fa": "زیر زبان؛ جذب سریع.",
      "en": "Under the tongue; rapid absorption."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "PR",
    "full": {
      "fa": "مقعدی",
      "en": "Per rectum"
    },
    "cat": "route",
    "desc": {
      "fa": "از راه مقعد (شیاف یا انما).",
      "en": "Rectal route (suppository or enema)."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "PV",
    "full": {
      "fa": "مهبلی",
      "en": "Per vagina"
    },
    "cat": "route",
    "desc": {
      "fa": "از راه مهبل.",
      "en": "Vaginal route."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "INH",
    "full": {
      "fa": "استنشاقی",
      "en": "Inhalation"
    },
    "cat": "route",
    "desc": {
      "fa": "از راه تنفس (اسپری، نبولایزر).",
      "en": "By breathing in (inhaler, nebulizer)."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "TOP",
    "full": {
      "fa": "موضعی",
      "en": "Topical"
    },
    "cat": "route",
    "desc": {
      "fa": "روی پوست یا مخاط.",
      "en": "Applied to skin or mucosa."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "ID",
    "full": {
      "fa": "داخل‌جلدی",
      "en": "Intradermal"
    },
    "cat": "route",
    "desc": {
      "fa": "تزریق داخل لایهٔ پوست (مثل تست توبرکولین).",
      "en": "Into the dermis (e.g. tuberculin test)."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "NG",
    "full": {
      "fa": "لوله بینی–معده",
      "en": "Nasogastric"
    },
    "cat": "route",
    "desc": {
      "fa": "از راه لولهٔ بینی به معده.",
      "en": "Via nasogastric tube."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "OU",
    "full": {
      "fa": "هر دو چشم",
      "en": "Both eyes"
    },
    "cat": "route",
    "desc": {
      "fa": "از oculus uterque.",
      "en": "From oculus uterque."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: خطر اشتباه با OD/OS.",
      "en": "ISMP: error-prone with OD/OS."
    },
    "safer": {
      "fa": "بنویسید: both eyes",
      "en": "Write: both eyes"
    }
  },
  {
    "abbr": "OS",
    "full": {
      "fa": "چشم چپ",
      "en": "Left eye"
    },
    "cat": "route",
    "desc": {
      "fa": "از oculus sinister.",
      "en": "From oculus sinister."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: خطر اشتباه.",
      "en": "ISMP: error-prone."
    },
    "safer": {
      "fa": "بنویسید: left eye",
      "en": "Write: left eye"
    }
  },
  {
    "abbr": "OD-EYE",
    "full": {
      "fa": "چشم راست",
      "en": "Right eye"
    },
    "cat": "route",
    "desc": {
      "fa": "از oculus dexter؛ با OD به‌معنی یک‌بار در روز اشتباه نشود.",
      "en": "From oculus dexter; do not confuse with once-daily OD."
    },
    "danger": true,
    "warn": {
      "fa": "بسیار خطرناک در کنار OD خوراکی.",
      "en": "High risk when mixed with oral OD."
    },
    "safer": {
      "fa": "بنویسید: right eye",
      "en": "Write: right eye"
    }
  },
  {
    "abbr": "AU",
    "full": {
      "fa": "هر دو گوش",
      "en": "Both ears"
    },
    "cat": "route",
    "desc": {
      "fa": "از auris uterque.",
      "en": "From auris uterque."
    },
    "danger": true,
    "warn": {
      "fa": "بهتر است کامل نوشته شود.",
      "en": "Prefer full words."
    },
    "safer": {
      "fa": "بنویسید: both ears",
      "en": "Write: both ears"
    }
  },
  {
    "abbr": "AS",
    "full": {
      "fa": "گوش چپ",
      "en": "Left ear"
    },
    "cat": "route",
    "desc": {
      "fa": "از auris sinistra.",
      "en": "From auris sinistra."
    },
    "danger": true,
    "warn": {
      "fa": "",
      "en": "Error-prone."
    },
    "safer": {
      "fa": "بنویسید: left ear",
      "en": "Write: left ear"
    }
  },
  {
    "abbr": "AD",
    "full": {
      "fa": "گوش راست",
      "en": "Right ear"
    },
    "cat": "route",
    "desc": {
      "fa": "از auris dextra.",
      "en": "From auris dextra."
    },
    "danger": true,
    "warn": {
      "fa": "",
      "en": "Error-prone."
    },
    "safer": {
      "fa": "بنویسید: right ear",
      "en": "Write: right ear"
    }
  },
  {
    "abbr": "TAB",
    "full": {
      "fa": "قرص",
      "en": "Tablet"
    },
    "cat": "form",
    "desc": {
      "fa": "شکل جامد خوراکی.",
      "en": "Solid oral dosage form."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "CAP",
    "full": {
      "fa": "کپسول",
      "en": "Capsule"
    },
    "cat": "form",
    "desc": {
      "fa": "پوسته با محتویات پودر یا مایع.",
      "en": "Shell containing powder or liquid."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SYR",
    "full": {
      "fa": "شربت",
      "en": "Syrup"
    },
    "cat": "form",
    "desc": {
      "fa": "مایع شیرین خوراکی.",
      "en": "Sweet oral liquid."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SUSP",
    "full": {
      "fa": "سوسپانسیون",
      "en": "Suspension"
    },
    "cat": "form",
    "desc": {
      "fa": "ذرات معلق در مایع؛ قبل از مصرف تکان دهید.",
      "en": "Particles in liquid; shake before use."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "INJ",
    "full": {
      "fa": "آمپول / تزریقی",
      "en": "Injection"
    },
    "cat": "form",
    "desc": {
      "fa": "فرآورده برای تزریق.",
      "en": "Product for parenteral use."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "AMP",
    "full": {
      "fa": "آمپول",
      "en": "Ampoule"
    },
    "cat": "form",
    "desc": {
      "fa": "ظرف شیشه‌ای یک‌بارمصرف.",
      "en": "Single-use glass container."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "VIAL",
    "full": {
      "fa": "وایل / شیشه",
      "en": "Vial"
    },
    "cat": "form",
    "desc": {
      "fa": "ظرف چندنوبتی یا یک‌نوبتی با درپوش.",
      "en": "Rubber-capped bottle, single or multi-dose."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "CRM",
    "full": {
      "fa": "کرم",
      "en": "Cream"
    },
    "cat": "form",
    "desc": {
      "fa": "موضعی نیمه‌جامد آب‌روغن.",
      "en": "Semi-solid topical emulsion."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "OINT",
    "full": {
      "fa": "پماد",
      "en": "Ointment"
    },
    "cat": "form",
    "desc": {
      "fa": "موضعی چرب‌تر از کرم.",
      "en": "Greasy topical base."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "GTT",
    "full": {
      "fa": "قطره",
      "en": "Drops"
    },
    "cat": "form",
    "desc": {
      "fa": "از guttae؛ قطره چشم، گوش یا بینی.",
      "en": "From guttae; eye, ear or nose drops."
    },
    "danger": false,
    "warn": {
      "fa": "تعداد قطره و محل را مشخص کنید.",
      "en": "Specify number and site."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SUPP",
    "full": {
      "fa": "شیاف",
      "en": "Suppository"
    },
    "cat": "form",
    "desc": {
      "fa": "برای مقعد یا مهبل.",
      "en": "For rectal or vaginal use."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "INH-F",
    "full": {
      "fa": "اسپری استنشاقی",
      "en": "Inhaler"
    },
    "cat": "form",
    "desc": {
      "fa": "افشانه یا پودر استنشاقی.",
      "en": "Metered-dose or dry-powder inhaler."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "PATCH",
    "full": {
      "fa": "برچسب پوستی",
      "en": "Transdermal patch"
    },
    "cat": "form",
    "desc": {
      "fa": "جذب از راه پوست.",
      "en": "Drug absorbed through skin."
    },
    "danger": false,
    "warn": {
      "fa": "محل و زمان تعویض را مشخص کنید.",
      "en": "State site and change interval."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SR",
    "full": {
      "fa": "آزادسازی آهسته",
      "en": "Sustained release"
    },
    "cat": "form",
    "desc": {
      "fa": "اثر طولانی؛ خرد نکنید مگر مجاز باشد.",
      "en": "Long-acting; do not crush unless allowed."
    },
    "danger": false,
    "warn": {
      "fa": "خرد کردن ممکن است خطرناک باشد.",
      "en": "Crushing can cause dose dumping."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "XR",
    "full": {
      "fa": "آزادسازی طولانی",
      "en": "Extended release"
    },
    "cat": "form",
    "desc": {
      "fa": "مشابه SR/ER.",
      "en": "Similar to SR/ER."
    },
    "danger": false,
    "warn": {
      "fa": "خرد نکنید.",
      "en": "Do not crush."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "EC",
    "full": {
      "fa": "روکش روده‌ای",
      "en": "Enteric coated"
    },
    "cat": "form",
    "desc": {
      "fa": "در معده حل نمی‌شود؛ خرد نکنید.",
      "en": "Resists stomach acid; do not crush."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "mg",
    "full": {
      "fa": "میلی‌گرم",
      "en": "Milligram"
    },
    "cat": "unit",
    "desc": {
      "fa": "۰٫۰۰۱ گرم.",
      "en": "0.001 gram."
    },
    "danger": false,
    "warn": {
      "fa": "با mcg اشتباه نشود.",
      "en": "Do not confuse with mcg."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "g",
    "full": {
      "fa": "گرم",
      "en": "Gram"
    },
    "cat": "unit",
    "desc": {
      "fa": "واحد جرم.",
      "en": "Unit of mass."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "mcg",
    "full": {
      "fa": "میکروگرم",
      "en": "Microgram"
    },
    "cat": "unit",
    "desc": {
      "fa": "۰٫۰۰۱ میلی‌گرم.",
      "en": "0.001 milligram."
    },
    "danger": false,
    "warn": {
      "fa": "هرگز به‌صورت µg دست‌نویس ننویسید.",
      "en": "Never handwrite µg."
    },
    "safer": {
      "fa": "بنویسید: mcg یا microgram",
      "en": "Write: mcg or microgram"
    }
  },
  {
    "abbr": "µg",
    "full": {
      "fa": "میکروگرم",
      "en": "Microgram"
    },
    "cat": "unit",
    "desc": {
      "fa": "نماد میکروگرم.",
      "en": "Microgram symbol."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: با mg اشتباه می‌شود؛ ممنوع در نسخهٔ دست‌نویس.",
      "en": "ISMP: confused with mg; ban in handwritten orders."
    },
    "safer": {
      "fa": "بنویسید: mcg",
      "en": "Write: mcg"
    }
  },
  {
    "abbr": "mL",
    "full": {
      "fa": "میلی‌لیتر",
      "en": "Millilitre"
    },
    "cat": "unit",
    "desc": {
      "fa": "واحد حجم؛ معادل cc نیست در استاندارد ایمنی.",
      "en": "Volume unit; avoid equating to cc in safety policies."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "L",
    "full": {
      "fa": "لیتر",
      "en": "Litre"
    },
    "cat": "unit",
    "desc": {
      "fa": "۱۰۰۰ میلی‌لیتر.",
      "en": "1000 millilitres."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "IU",
    "full": {
      "fa": "واحد بین‌المللی",
      "en": "International Unit"
    },
    "cat": "unit",
    "desc": {
      "fa": "برای انسولین، ویتامین‌ها و برخی هورمون‌ها.",
      "en": "For insulin, vitamins and some hormones."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: IU با IV و ۱۰ اشتباه می‌شود.",
      "en": "ISMP: IU confused with IV and 10."
    },
    "safer": {
      "fa": "بنویسید: units",
      "en": "Write: units"
    }
  },
  {
    "abbr": "U",
    "full": {
      "fa": "واحد",
      "en": "Unit"
    },
    "cat": "unit",
    "desc": {
      "fa": "معمولاً برای انسولین.",
      "en": "Often used for insulin."
    },
    "danger": true,
    "warn": {
      "fa": "ISMP: U با ۰ اشتباه می‌شود → دوز ۱۰ برابر.",
      "en": "ISMP: U mistaken for 0 → 10-fold overdose."
    },
    "safer": {
      "fa": "بنویسید: units",
      "en": "Write: units"
    }
  },
  {
    "abbr": "mEq",
    "full": {
      "fa": "میلی‌اکی‌والان",
      "en": "Milliequivalent"
    },
    "cat": "unit",
    "desc": {
      "fa": "برای الکترولیت‌ها مثل پتاسیم.",
      "en": "For electrolytes such as potassium."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "mmol",
    "full": {
      "fa": "میلی‌مول",
      "en": "Millimole"
    },
    "cat": "unit",
    "desc": {
      "fa": "واحد مقدار ماده.",
      "en": "Amount-of-substance unit."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "%",
    "full": {
      "fa": "درصد",
      "en": "Percent"
    },
    "cat": "unit",
    "desc": {
      "fa": "غلظت؛ نوع % (w/v، v/v) را مشخص کنید.",
      "en": "Concentration; specify w/v or v/v when needed."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "Rx",
    "full": {
      "fa": "نسخه",
      "en": "Prescription / take"
    },
    "cat": "instruction",
    "desc": {
      "fa": "شروع نسخه.",
      "en": "Prescription heading."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "Disp",
    "full": {
      "fa": "تحویل / تعداد",
      "en": "Dispense"
    },
    "cat": "instruction",
    "desc": {
      "fa": "مقدار قابل تحویل به بیمار.",
      "en": "Quantity to supply."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "Sig",
    "full": {
      "fa": "دستور مصرف",
      "en": "Label directions"
    },
    "cat": "instruction",
    "desc": {
      "fa": "از signa؛ چگونه مصرف شود.",
      "en": "From signa; how to take."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "c/c",
    "full": {
      "fa": "با غذا",
      "en": "With food"
    },
    "cat": "instruction",
    "desc": {
      "fa": "همراه غذا مصرف شود.",
      "en": "Take with food."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "c/w",
    "full": {
      "fa": "با آب",
      "en": "With water"
    },
    "cat": "instruction",
    "desc": {
      "fa": "با آب کافی.",
      "en": "With sufficient water."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "NPO",
    "full": {
      "fa": "ناشتا / چیزی از دهن نخورد",
      "en": "Nothing by mouth"
    },
    "cat": "instruction",
    "desc": {
      "fa": "از nil per os.",
      "en": "From nil per os."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "AA",
    "full": {
      "fa": "به مقدار مساوی",
      "en": "Of each"
    },
    "cat": "instruction",
    "desc": {
      "fa": "از ana.",
      "en": "From ana."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "ad lib",
    "full": {
      "fa": "به میل بیمار",
      "en": "As desired"
    },
    "cat": "instruction",
    "desc": {
      "fa": "محدودیت سخت ندارد.",
      "en": "Freely / as wanted."
    },
    "danger": false,
    "warn": {
      "fa": "برای داروهای خطرناک مناسب نیست.",
      "en": "Inappropriate for high-risk drugs."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "NR",
    "full": {
      "fa": "بدون تکرار",
      "en": "No repeat / no refill"
    },
    "cat": "instruction",
    "desc": {
      "fa": "نسخه تکرار نشود.",
      "en": "Do not refill."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "rep",
    "full": {
      "fa": "تکرار",
      "en": "Repeat / refill"
    },
    "cat": "instruction",
    "desc": {
      "fa": "تعداد تکرار را عدد بنویسید.",
      "en": "State number of repeats."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "BLISTER",
    "full": {
      "fa": "بلیستر",
      "en": "Blister pack"
    },
    "cat": "packaging",
    "desc": {
      "fa": "بستهٔ آلومینیومی تک‌عدد.",
      "en": "Unit-dose foil pack."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "BOTTLE",
    "full": {
      "fa": "شیشه / بطری",
      "en": "Bottle"
    },
    "cat": "packaging",
    "desc": {
      "fa": "ظرف مایع یا قرص.",
      "en": "Container for liquid or tablets."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SACHET",
    "full": {
      "fa": "ساشه",
      "en": "Sachet"
    },
    "cat": "packaging",
    "desc": {
      "fa": "بستهٔ پودر یک‌نوبتی.",
      "en": "Single-dose powder packet."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "TUBE",
    "full": {
      "fa": "تیوب",
      "en": "Tube"
    },
    "cat": "packaging",
    "desc": {
      "fa": "برای کرم و پماد.",
      "en": "For cream or ointment."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "STRIP",
    "full": {
      "fa": "نوار دارو",
      "en": "Strip"
    },
    "cat": "packaging",
    "desc": {
      "fa": "نوار قرص.",
      "en": "Tablet strip."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "MDV",
    "full": {
      "fa": "ویال چندنوبتی",
      "en": "Multi-dose vial"
    },
    "cat": "packaging",
    "desc": {
      "fa": "چند بار استفاده؛ تاریخ باز شدن را بنویسید.",
      "en": "Used more than once; record opening date."
    },
    "danger": false,
    "warn": {
      "fa": "خطر آلودگی در استفادهٔ مشترک.",
      "en": "Contamination risk if shared improperly."
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  },
  {
    "abbr": "SDV",
    "full": {
      "fa": "ویال یک‌نوبتی",
      "en": "Single-dose vial"
    },
    "cat": "packaging",
    "desc": {
      "fa": "فقط یک بار؛ باقیمانده دور انداخته شود.",
      "en": "Single use; discard remainder."
    },
    "danger": false,
    "warn": {
      "fa": "",
      "en": ""
    },
    "safer": {
      "fa": "",
      "en": ""
    }
  }
];
window.MED_ABBR_CATS = {
  frequency: { fa: "تعداد دفعات مصرف", en: "Dose frequency" },
  route: { fa: "راه مصرف", en: "Route of administration" },
  form: { fa: "شکل دارو", en: "Dosage form" },
  unit: { fa: "واحد اندازه‌گیری", en: "Measurement unit" },
  instruction: { fa: "دستور نسخه", en: "Prescription instruction" },
  packaging: { fa: "بسته‌بندی", en: "Packaging" }
};
