(function () {
  "use strict";

  window.SUBJECTS = window.SUBJECTS || {};

  // تسجيل الكفايات اللغوية من الملفات الحالية
  window.SUBJECTS.kifayat = {
    id: "kifayat",
    name: "الكفايات اللغوية 1-2",
    subtitle: "أسئلة كفايات 209 · 5 وحدات",
    chapters: window.CHEMISTRY_CHAPTERS || [],
    questions: window.CHEMISTRY_QUESTIONS || []
  };

  // ربط كل مادة بملف المصدر الأصلي داخل مجلد pdfs
  const SOURCE_MAP = {
    kifayat: {
      type: "pdf",
      files: ["pdfs/كفايات/اسئلة كفايات 209.pdf"],
      label: "اسئلة كفايات 209.pdf"
    },
    biology: {
      type: "pdf",
      files: ["pdfs/احياء/اوراق عمل الاحياء.pdf"],
      label: "اوراق عمل الاحياء.pdf"
    },
    chemistry: {
      type: "pdf",
      files: ["pdfs/كيمياء/أوراق العمل كيمياء2-1.pdf"],
      label: "أوراق العمل كيمياء2-1.pdf"
    },
    math: {
      label: "أوراق عمل الرياضيات 2-1 (8 ملفات)",
      items: [
        {
          type: "images",
          label: "أوراق العمل المصورة (4 صور كمستند واحد)",
          files: [
            "pdfs/رياضيات/PHOTO-2026-09-08-19-58-00.jpg.jpeg",
            "pdfs/رياضيات/PHOTO-2026-10-06-05-29-35.jpg.jpeg",
            "pdfs/رياضيات/PHOTO-2026-10-26-10-22-21.jpg.jpeg",
            "pdfs/رياضيات/PHOTO-2026-12-05-20-25-35.jpg.jpeg"
          ]
        },
        {
          type: "pdf",
          label: "ورقة عمل الفصل الأول كاملاً (PDF)",
          files: ["pdfs/رياضيات/الفصل الأول كاملاً-1.pdf"]
        },
        {
          type: "pdf",
          label: "ورقة عمل الباب الثاني — المصفوفات (عمل2.pdf)",
          files: ["pdfs/رياضيات/عمل2.pdf"]
        },
        {
          type: "pdf",
          label: "ورقة عمل الباب الثالث — كثيرات الحدود (عمل3.pdf)",
          files: ["pdfs/رياضيات/عمل3.pdf"]
        },
        {
          type: "pdf",
          label: "ورقة عمل الباب الرابع — الدوال العكسية والجذرية (عمل4.pdf)",
          files: ["pdfs/رياضيات/عمل4.pdf"]
        }
      ]
    },
    english: {
      label: "أوراق عمل ومراجعات الإنجليزي MG 2.1 (Units 1–6 + Writing)",
      items: [
        {
          type: "images",
          label: "قطع القراءة والتعبير (U1, U2 & Online Learning — 4 صور كمستند واحد)",
          files: [
            "pdfs/لغة انجليزية/photo_2026-12-30_13-33-08.jpg",
            "pdfs/لغة انجليزية/photo_2026-12-30_13-32-55.jpg",
            "pdfs/لغة انجليزية/photo_2026-12-30_13-33-12.jpg",
            "pdfs/لغة انجليزية/WhatsApp Image 2026-12-29 at 9.17.23 AM.jpeg"
          ]
        },
        {
          type: "pdf",
          label: "Unit 1 — Connected by Technology (PDF محلول)",
          files: ["pdfs/لغة انجليزية/MG2.1- Revision unit 1- 48 (1).pdf"]
        },
        {
          type: "pdf",
          label: "Unit 2 — Crime Doesn't Pay (PDF محلول)",
          files: ["pdfs/لغة انجليزية/حل ورقة عمل mega goal 2.1 unit2.pdf"]
        },
        {
          type: "pdf",
          label: "Unit 3 — Far and Away (PDF محلول)",
          files: ["pdfs/لغة انجليزية/مراجعة الوحدة 3- Mega2.1-48.pdf"]
        },
        {
          type: "pdf",
          label: "Unit 4 — TV Around the World (PDF محلول)",
          files: ["pdfs/لغة انجليزية/_MG2_1_مراجعة_الوحدة_الرابعة4_Revision4_48_حل_الوحدة.pdf"]
        },
        {
          type: "pdf",
          label: "Unit 5 — Working 9 to 5 (PDF محلول)",
          files: ["pdfs/لغة انجليزية/حل اسئلة الوحدة 5 - mega goal 2.1 unit5.pdf"]
        },
        {
          type: "pdf",
          label: "Unit 6 — Going Green (PDF محلول)",
          files: ["pdfs/لغة انجليزية/MG2.1-Revision Unit 6- 48.pdf"]
        }
      ]
    },
    physics: {
      type: "pdf",
      files: ["pdfs/فيزياء/physicsbookletsorted.pdf"],
      label: "ملزمة فيزياء 2 (physicsbookletsorted.pdf)"
    }
  };

  Object.keys(window.SUBJECTS).forEach((k) => {
    if (SOURCE_MAP[k]) {
      window.SUBJECTS[k].source = SOURCE_MAP[k];
    }
  });

  // تسجيل الفيزياء من ملزمة فيزياء 2 + المحاكاة ثلاثية الأبعاد
  if (window.PHYSICS_DATA) {
    window.SUBJECTS.physics = window.PHYSICS_DATA;
    window.SUBJECTS.physics.source = SOURCE_MAP.physics;
  }

  // المواد المجدولة (المجلدات الفارغة حالياً)
  window.UPCOMING_SUBJECTS = [];
})();
