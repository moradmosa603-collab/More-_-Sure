// =========================================================
// 1. إعداد مفتاح الـ API والاتصال المباشر
// =========================================================
const API_KEY = "AQ.Ab8RN6I3UW7T8W2Y5KAPPp4rcHvdFBOKYxGLY57o2P3HT5iK2A";
const GEMINI_MODEL = "gemini-2.5-flash";

async function connectApi(promptText) {
  if (!API_KEY || API_KEY.includes("ضع_مفتاح")) {
    throw new Error("يرجى وضع مفتاح API صحيح في أعلى ملف script.js");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }]
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || "حدث خطأ أثناء الاتصال بالـ API.");
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("لم يتم استلام رد نصي من الخدمة.");
  return text.trim();
}

async function callAI(prompt) {
  return await connectApi(prompt);
}

window.connectApi = connectApi;
window.callAI = callAI;

// =========================================================
// 2. منهج البكالوريا المصرية الرسمي (أولى وتانية بكالوريا)
//    بدون اللغة الأجنبية الثانية والثقافة المالية/الأنشطة خارج المجموع
// =========================================================
const STORAGE_KEY = "more_sure_app_data_v4";

const CURRICULUM = {
  "أولى بكالوريا (المرحلة التمهيدية)": {
    tracks: ["المسار العام"],
    subjects: {
      "المسار العام": [
        {
          name: "اللغة العربية",
          units: [
            {
              title: "الوحدة الأولى: القراءة والنصوص الأدبية",
              lessons: [
                "الدرس الأول: مهارات القراءة التحليلية والفهم",
                "الدرس الثاني: النصوص الأدبية والموازنة",
                "الدرس الثالث: التعبير الوظيفي والإبداعي"
              ]
            },
            {
              title: "الوحدة الثانية: النحو والصرف والبلاغة",
              lessons: [
                "الدرس الأول: الأساليب النحوية والجمل",
                "الدرس الثاني: المشتقات والميزان الصرفي",
                "الدرس الثالث: الصور البيانية والمحسنات البديعية"
              ]
            }
          ]
        },
        {
          name: "اللغة الأجنبية الأولى",
          units: [
            {
              title: "الوحدة الأولى: القواعد والمفردات",
              lessons: [
                "الدرس الأول: الأزمنة والتراكيب الأساسية",
                "الدرس الثاني: القراءة والفهم والتحليل",
                "الدرس الثالث: الكتابة والترجمة"
              ]
            }
          ]
        },
        {
          name: "الرياضيات",
          units: [
            {
              title: "الوحدة الأولى: الجبر والدوال",
              lessons: [
                "الدرس الأول: أنواع الدوال وتمثيلها البياني",
                "الدرس الثاني: المعادلات والمتباينات",
                "الدرس الثالث: المتتابعات والمتسلسلات"
              ]
            },
            {
              title: "الوحدة الثانية: الهندسة التحليلية وحساب المثلثات",
              lessons: [
                "الدرس الأول: النسب المثلثية",
                "الدرس الثاني: الهندسة التحليلية",
                "الدرس الثالث: المتجهات"
              ]
            }
          ]
        },
        {
          name: "العلوم المتكاملة",
          units: [
            {
              title: "الوحدة الأولى: المادة والطاقة والبيئة",
              lessons: [
                "الدرس الأول: تركيب المادة والروابط",
                "الدرس الثاني: تحولات الطاقة",
                "الدرس الثالث: التوازن البيئي والاستدامة"
              ]
            }
          ]
        },
        {
          name: "التاريخ المصري",
          units: [
            {
              title: "الوحدة الأولى: الحضارة المصرية وتاريخها",
              lessons: [
                "الدرس الأول: نشأة الحضارة المصرية ودولها",
                "الدرس الثاني: الحياة الاقتصادية والاجتماعية",
                "الدرس الثالث: مصر في العصور الإسلامية والحديثة"
              ]
            }
          ]
        },
        {
          name: "الفلسفة والمنطق",
          units: [
            {
              title: "الوحدة الأولى: التفكير الفلسفي والمنطقي",
              lessons: [
                "الدرس الأول: مبادئ التفكير الفلسفي",
                "الدرس الثاني: المنطق والاستدلال",
                "الدرس الثالث: مهارات النقد والتحليل"
              ]
            }
          ]
        },
        {
          name: "البرمجة وعلوم الحاسب",
          units: [
            {
              title: "الوحدة الأولى: أساسيات البرمجة والذكاء الاصطناعي",
              lessons: [
                "الدرس الأول: الخوارزميات وحل المشكلات",
                "الدرس الثاني: أساسيات كتابة الأكواد",
                "الدرس الثالث: مدخل إلى الذكاء الاصطناعي"
              ]
            }
          ]
        }
      ]
    }
  },
  "تانية بكالوريا (المرحلة الأساسية)": {
    tracks: [
      "مسار الطب وعلوم الحياة",
      "مسار الهندسة وعلوم الحاسب",
      "مسار الأعمال",
      "مسار الآداب والفنون"
    ],
    subjects: {
      "مسار الطب وعلوم الحياة": [
        {
          name: "اللغة العربية (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الأدب والنصوص والبلاغة",
              lessons: [
                "الدرس الأول: المدارس الأدبية والنصوص",
                "الدرس الثاني: النحو والتطبيقات",
                "الدرس الثالث: البلاغة والقراءة المتحررة"
              ]
            }
          ]
        },
        {
          name: "اللغة الأجنبية الأولى (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الفهم والتعبير والقواعد",
              lessons: [
                "الدرس الأول: التراكيب المتقدمة",
                "الدرس الثاني: قراءة النصوص العلمية",
                "الدرس الثالث: مهارات الكتابة الأكاديمية"
              ]
            }
          ]
        },
        {
          name: "التاريخ (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: التاريخ الحديث والمعاصر",
              lessons: [
                "الدرس الأول: التحولات السياسية في العالم",
                "الدرس الثاني: قضايا مصر والمنطقة",
                "الدرس الثالث: تحليل الوثائق التاريخية"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: الرياضيات (اختر واحدة مع الفيزياء)",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: التفاضل والإحصاء التطبيقي",
              lessons: [
                "الدرس الأول: النهايات والاتصال",
                "الدرس الثاني: قواعد الاشتقاق وتطبيقاتها",
                "الدرس الثالث: الاحتمالات والتوزيعات"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: الفيزياء (اختر واحدة مع الرياضيات)",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: الحركة الموجية والضوء والكهربية",
              lessons: [
                "الدرس الأول: الحركة الموجية والصوت",
                "الدرس الثاني: انعكاس وانكسار الضوء",
                "الدرس الثالث: أساسيات التيار الكهربائي"
              ]
            }
          ]
        }
      ],
      "مسار الهندسة وعلوم الحاسب": [
        {
          name: "اللغة العربية (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الأدب والنصوص والبلاغة",
              lessons: [
                "الدرس الأول: المدارس الأدبية والنصوص",
                "الدرس الثاني: النحو والتطبيقات",
                "الدرس الثالث: البلاغة والقراءة المتحررة"
              ]
            }
          ]
        },
        {
          name: "اللغة الأجنبية الأولى (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الفهم والتعبير والقواعد",
              lessons: [
                "الدرس الأول: التراكيب المتقدمة",
                "الدرس الثاني: قراءة النصوص التقنية",
                "الدرس الثالث: مهارات الكتابة الأكاديمية"
              ]
            }
          ]
        },
        {
          name: "التاريخ (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: التاريخ الحديث والمعاصر",
              lessons: [
                "الدرس الأول: التحولات السياسية في العالم",
                "الدرس الثاني: قضايا مصر والمنطقة",
                "الدرس الثالث: تحليل الوثائق التاريخية"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: الكيمياء (اختر واحدة مع البرمجة)",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: بنية الذرة والروابط والحساب الكيميائي",
              lessons: [
                "الدرس الأول: التوزيع الإلكتروني والجدول الدوري",
                "الدرس الثاني: الروابط الكيميائية",
                "الدرس الثالث: المول والمعادلة الكيميائية"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: البرمجة والذكاء الاصطناعي (اختر واحدة مع الكيمياء)",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: هياكل البيانات والبرمجة التطبيقية",
              lessons: [
                "الدرس الأول: الدوال وهياكل البيانات",
                "الدرس الثاني: أساسيات البرمجة كائنية التوجه",
                "الدرس الثالث: تطبيقات الذكاء الاصطناعي"
              ]
            }
          ]
        }
      ],
      "مسار الأعمال": [
        {
          name: "اللغة العربية (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الأدب والنصوص والبلاغة",
              lessons: [
                "الدرس الأول: المدارس الأدبية والنصوص",
                "الدرس الثاني: النحو والتطبيقات",
                "الدرس الثالث: البلاغة والقراءة المتحررة"
              ]
            }
          ]
        },
        {
          name: "اللغة الأجنبية الأولى (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الفهم والتعبير والقواعد",
              lessons: [
                "الدرس الأول: التراكيب المتقدمة",
                "الدرس الثاني: مصطلحات الأعمال والقراءة",
                "الدرس الثالث: مهارات الكتابة والتقارير"
              ]
            }
          ]
        },
        {
          name: "التاريخ (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: التاريخ الحديث والمعاصر",
              lessons: [
                "الدرس الأول: التحولات السياسية والاقتصادية",
                "الدرس الثاني: قضايا مصر والمنطقة",
                "الدرس الثالث: تحليل الوثائق التاريخية"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: المحاسبة (اختر واحدة مع إدارة الأعمال)",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: المبادئ المحاسبية والقوائم المالية",
              lessons: [
                "الدرس الأول: المعادلة المحاسبية والقيود",
                "الدرس الثاني: دفتر الأستاذ وميزان المراجعة",
                "الدرس الثالث: إعداد القوائم المالية"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: إدارة الأعمال (اختر واحدة مع المحاسبة)",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: التخطيط والتنظيم والقيادة",
              lessons: [
                "الدرس الأول: وظائف الإدارة الحديثة",
                "الدرس الثاني: التسويق وإدارة المشروعات",
                "الدرس الثالث: اتخاذ القرار الإداري"
              ]
            }
          ]
        }
      ],
      "مسار الآداب والفنون": [
        {
          name: "اللغة العربية (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الأدب والنصوص والبلاغة",
              lessons: [
                "الدرس الأول: المدارس الأدبية والنصوص",
                "الدرس الثاني: النحو والتطبيقات",
                "الدرس الثالث: البلاغة والقراءة المتحررة"
              ]
            }
          ]
        },
        {
          name: "اللغة الأجنبية الأولى (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: الفهم والتعبير والقواعد",
              lessons: [
                "الدرس الأول: التراكيب المتقدمة",
                "الدرس الثاني: الأدب والنصوص الثقافية",
                "الدرس الثالث: مهارات الكتابة التحليلية"
              ]
            }
          ]
        },
        {
          name: "التاريخ (أساسي)",
          units: [
            {
              title: "الوحدة الأولى: التاريخ الحديث والمعاصر",
              lessons: [
                "الدرس الأول: التحولات السياسية في العالم",
                "الدرس الثاني: قضايا مصر والمنطقة",
                "الدرس الثالث: تحليل الوثائق التاريخية"
              ]
            }
          ]
        },
        {
          name: "مادة تخصص: علم النفس",
          specialtyPair: true,
          units: [
            {
              title: "الوحدة الأولى: مدارس علم النفس والعمليات المعرفية",
              lessons: [
                "الدرس الأول: نشأة علم النفس ومناهجه",
                "الدرس الثاني: الإدراك والانتباه والذاكرة",
                "الدرس الثالث: الدوافع والانفعالات"
              ]
            }
          ]
        }
      ]
    }
  }
};

function loadAppState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      grade: saved.grade || "أولى بكالوريا (المرحلة التمهيدية)",
      track: saved.track || "المسار العام",
      subject: saved.subject || "",
      examDate: saved.examDate || "",
      dailyHours: saved.dailyHours || 2,
      ratings: saved.ratings || {},
      selectedLesson: null
    };
  } catch {
    return {
      grade: "أولى بكالوريا (المرحلة التمهيدية)",
      track: "المسار العام",
      subject: "",
      examDate: "",
      dailyHours: 2,
      ratings: {},
      selectedLesson: null
    };
  }
}

const state = loadAppState();

function saveAppState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      grade: state.grade,
      track: state.track,
      subject: state.subject,
      examDate: state.examDate,
      dailyHours: state.dailyHours,
      ratings: state.ratings
    })
  );
}

const el = {
  ex: document.getElementById("ex"),
  left: document.getElementById("left"),
  g: document.getElementById("g"),
  t: document.getElementById("t"),
  s: document.getElementById("s"),
  hint: document.getElementById("hint"),
  l: document.getElementById("l"),
  plan: document.getElementById("plan"),
  hrs: document.getElementById("hrs"),
  mk: document.getElementById("mk"),
  em: document.getElementById("em"),
  pout: document.getElementById("pout"),
  panel: document.getElementById("panel")
};

function escapeText(val) {
  return String(val)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatMultiline(val) {
  return escapeText(val).replace(/\n/g, "<br>");
}

function parseJsonResponse(raw) {
  const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
  return JSON.parse(cleaned);
}

function renderExamCountdown() {
  if (!el.left) return;
  if (!state.examDate) {
    el.left.textContent = "اختر تاريخ الامتحان";
    return;
  }
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(state.examDate + "T00:00:00");
  const days = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(days)) el.left.textContent = "";
  else if (days > 0) el.left.textContent = `متبقي ${days} يوم`;
  else if (days === 0) el.left.textContent = "الامتحان اليوم";
  else el.left.textContent = `مرّ ${Math.abs(days)} يوم`;
}

function getCurrentSubject() {
  const list = CURRICULUM[state.grade]?.subjects?.[state.track] || [];
  return list.find((item) => item.name === state.subject) || list[0];
}

function getLessonId(unitTitle, lessonTitle) {
  const sub = getCurrentSubject();
  return `${state.grade}|${state.track}|${sub ? sub.name : ""}|${unitTitle}|${lessonTitle}`;
}

function renderGrades() {
  if (!el.g) return;
  el.g.innerHTML = "<span>الصف:</span>";
  Object.keys(CURRICULUM).forEach((gradeName) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = gradeName;
    if (state.grade === gradeName) btn.classList.add("on");
    btn.onclick = () => {
      state.grade = gradeName;
      const tracks = CURRICULUM[gradeName].tracks;
      if (!tracks.includes(state.track)) state.track = tracks[0];
      const subs = CURRICULUM[gradeName].subjects[state.track] || [];
      state.subject = subs[0]?.name || "";
      state.selectedLesson = null;
      if (el.panel) el.panel.hidden = true;
      saveAppState();
      renderPage();
    };
    el.g.appendChild(btn);
  });
}

function renderTracks() {
  if (!el.t) return;
  const tracks = CURRICULUM[state.grade].tracks;
  if (!tracks.includes(state.track)) state.track = tracks[0];
  el.t.innerHTML = "<span>المسار:</span>";
  tracks.forEach((trackName) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = trackName;
    if (state.track === trackName) btn.classList.add("on");
    btn.onclick = () => {
      state.track = trackName;
      const subs = CURRICULUM[state.grade].subjects[trackName] || [];
      state.subject = subs[0]?.name || "";
      state.selectedLesson = null;
      if (el.panel) el.panel.hidden = true;
      saveAppState();
      renderPage();
    };
    el.t.appendChild(btn);
  });
}

function renderSubjects() {
  if (!el.s) return;
  const subs = CURRICULUM[state.grade].subjects[state.track] || [];
  if (!subs.some((item) => item.name === state.subject)) {
    state.subject = subs[0]?.name || "";
  }
  el.s.innerHTML = "<span>المادة:</span>";
  let showHint = false;
  subs.forEach((subObj) => {
    if (subObj.specialtyPair) showHint = true;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = subObj.name;
    if (state.subject === subObj.name) btn.classList.add("on");
    btn.onclick = () => {
      state.subject = subObj.name;
      state.selectedLesson = null;
      if (el.panel) el.panel.hidden = true;
      saveAppState();
      renderSubjects();
      renderLessons();
    };
    el.s.appendChild(btn);
  });
  if (el.hint) el.hint.hidden = !showHint;
}

function renderLessons() {
  if (!el.l) return;
  const subObj = getCurrentSubject();
  el.l.innerHTML = "";
  if (!subObj) {
    if (el.plan) el.plan.hidden = true;
    return;
  }

  subObj.units.forEach((unit) => {
    const unitEl = document.createElement("div");
    unitEl.className = "unit";
    unitEl.textContent = unit.title;
    el.l.appendChild(unitEl);

    unit.lessons.forEach((lessonTitle) => {
      const key = getLessonId(unit.title, lessonTitle);
      const level = state.ratings[key] || "";
      const active =
        state.selectedLesson &&
        state.selectedLesson.unitTitle === unit.title &&
        state.selectedLesson.lessonTitle === lessonTitle;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lesson${active ? " sel" : ""}`;

      const dot = document.createElement("span");
      dot.className = `dot${level ? " " + level : ""}`;

      const label = document.createElement("span");
      label.textContent = lessonTitle;

      btn.append(dot, label);
      btn.onclick = () => {
        state.selectedLesson = {
          grade: state.grade,
          track: state.track,
          subject: subObj.name,
          unitTitle: unit.title,
          lessonTitle,
          key
        };
        renderLessons();
        openLessonPanel(state.selectedLesson);
      };

      el.l.appendChild(btn);
    });
  });

  if (el.plan) el.plan.hidden = false;
}

function openLessonPanel(lessonObj) {
  if (!el.panel) return;
  el.panel.hidden = false;
  const current = state.ratings[lessonObj.key] || "";

  el.panel.innerHTML = `
    <h2>${escapeText(lessonObj.lessonTitle)}</h2>
    <p class="sub">${escapeText(lessonObj.grade)} • ${escapeText(lessonObj.track)} • ${escapeText(lessonObj.subject)}</p>
    <div class="row" id="rate-row">
      <span>تقييمك:</span>
      <button type="button" data-rate="red" class="${current === "red" ? "on" : ""}">ضعيف</button>
      <button type="button" data-rate="yellow" class="${current === "yellow" ? "on" : ""}">متوسط</button>
      <button type="button" data-rate="green" class="${current === "green" ? "on" : ""}">متقن</button>
    </div>
    <div class="row" id="action-row">
      <button type="button" data-action="explain">شرح</button>
      <button type="button" data-action="cards">كروت مراجعة</button>
      <button type="button" data-action="quiz">اختبار قصير</button>
    </div>
    <div id="out"><p class="note">اختر شرح أو كروت مراجعة أو اختبار قصير.</p></div>
  `;

  el.panel.querySelectorAll("#rate-row button[data-rate]").forEach((btn) => {
    btn.onclick = () => {
      const val = btn.dataset.rate;
      state.ratings[lessonObj.key] = state.ratings[lessonObj.key] === val ? "" : val;
      saveAppState();
      renderLessons();
      openLessonPanel(lessonObj);
    };
  });

  el.panel.querySelectorAll("#action-row button[data-action]").forEach((btn) => {
    btn.onclick = () => handleLessonAction(btn.dataset.action, lessonObj, btn);
  });
}

async function handleLessonAction(action, lessonObj, btn) {
  const out = document.getElementById("out");
  if (!out) return;

  el.panel.querySelectorAll("#action-row button").forEach((b) => b.classList.remove("on"));
  btn.classList.add("on");
  out.innerHTML = `<p class="note">جاري التحميل...</p>`;

  try {
    if (action === "explain") {
      const prompt = `اشرح درس "${lessonObj.lessonTitle}" ضمن "${lessonObj.unitTitle}" في مادة "${lessonObj.subject}" لصف "${lessonObj.grade}" (${lessonObj.track}) بأسلوب واضح ومنظم مع أمثلة مبسطة.`;
      const reply = await connectApi(prompt);
      out.innerHTML = `<div class="note">${formatMultiline(reply)}</div>`;
    }

    if (action === "cards") {
      const prompt = `أنشئ 5 كروت مراجعة لدرس "${lessonObj.lessonTitle}" في مادة "${lessonObj.subject}" لصف "${lessonObj.grade}" (${lessonObj.track}).
أعد النتيجة كـ JSON فقط بدون أي نص إضافي بهذا الشكل:
[{"q":"سؤال","a":"إجابة"}]`;
      const reply = await connectApi(prompt);
      const cards = parseJsonResponse(reply);
      if (!Array.isArray(cards) || !cards.length) throw new Error("تعذر قراءة كروت المراجعة.");

      out.innerHTML = cards
        .map(
          (c) => `
          <div class="card">
            <div><b>س:</b> ${escapeText(c.q || "")}</div>
            <div class="a"><b>ج:</b> ${escapeText(c.a || "")}</div>
          </div>`
        )
        .join("");
    }

    if (action === "quiz") {
      const prompt = `أنشئ اختبارًا قصيرًا من 4 أسئلة اختيار من متعدد لدرس "${lessonObj.lessonTitle}" في مادة "${lessonObj.subject}" لصف "${lessonObj.grade}" (${lessonObj.track}).
أعد النتيجة كـ JSON فقط بدون أي نص إضافي بهذا الشكل:
[{"q":"سؤال","options":["خيار 1","خيار 2","خيار 3","خيار 4"],"answerIndex":0,"explain":"توضيح قصير"}]`;
      const reply = await connectApi(prompt);
      const questions = parseJsonResponse(reply);
      if (!Array.isArray(questions) || !questions.length) throw new Error("تعذر قراءة الاختبار.");

      out.innerHTML = "";
      questions.forEach((qItem, idx) => {
        const box = document.createElement("div");
        box.className = "card";
        const qHead = document.createElement("div");
        qHead.innerHTML = `<b>${idx + 1}. ${escapeText(qItem.q || "")}</b>`;
        box.appendChild(qHead);

        (qItem.options || []).forEach((optText, optIdx) => {
          const optBtn = document.createElement("button");
          optBtn.type = "button";
          optBtn.className = "opt";
          optBtn.textContent = optText;
          optBtn.onclick = () => {
            box.querySelectorAll(".opt").forEach((b) => {
              b.disabled = true;
              b.classList.remove("ok", "no");
            });
            if (optIdx === Number(qItem.answerIndex)) {
              optBtn.classList.add("ok");
            } else {
              optBtn.classList.add("no");
              const correctBtn = box.querySelectorAll(".opt")[Number(qItem.answerIndex)];
              if (correctBtn) correctBtn.classList.add("ok");
            }
            if (qItem.explain && !box.querySelector(".a")) {
              const exp = document.createElement("div");
              exp.className = "a";
              exp.textContent = qItem.explain;
              box.appendChild(exp);
            }
          };
          box.appendChild(optBtn);
        });

        out.appendChild(box);
      });
    }
  } catch (err) {
    out.innerHTML = `<p class="note">${escapeText(err.message)}</p>`;
  }
}

async function buildStudySchedule(emergencyMode) {
  const subObj = getCurrentSubject();
  if (!subObj || !el.pout) return;

  const hours = Math.max(1, Math.min(10, Number(el.hrs?.value) || 2));
  state.dailyHours = hours;
  saveAppState();

  const lessonsData = [];
  subObj.units.forEach((u) => {
    u.lessons.forEach((l) => {
      const key = getLessonId(u.title, l);
      lessonsData.push({
        unit: u.title,
        lesson: l,
        level: state.ratings[key] || "unrated"
      });
    });
  });

  el.pout.innerHTML = `<p class="note">جاري إعداد الجدول...</p>`;

  try {
    const prompt = `أعد جدول مذاكرة لمادة "${subObj.name}" لصف "${state.grade}" (${state.track}).
تاريخ الامتحان: ${state.examDate || "غير محدد"} | الساعات اليومية: ${hours}
الوضع: ${emergencyMode ? "وضع الطوارئ (التركيز على الدروس الضعيفة وغير المقيّمة)" : "جدول مذاكرة منظم"}
الدروس: ${JSON.stringify(lessonsData)}

أعد النتيجة كـ JSON فقط بدون أي نص إضافي بهذا الشكل:
[{"day":"اليوم 1","tasks":["مهمة 1","مهمة 2"]}]`;

    const reply = await connectApi(prompt);
    const days = parseJsonResponse(reply);
    if (!Array.isArray(days) || !days.length) throw new Error("تعذر قراءة الجدول.");

    el.pout.innerHTML = days
      .map(
        (d) => `
        <div class="day">
          <b>${escapeText(d.day || "")}</b>
          <ul>${(d.tasks || []).map((t) => `<li>${escapeText(t)}</li>`).join("")}</ul>
        </div>`
      )
      .join("");
  } catch (err) {
    el.pout.innerHTML = `<p class="note">${escapeText(err.message)}</p>`;
  }
}

function renderPage() {
  if (el.ex) el.ex.value = state.examDate;
  if (el.hrs) el.hrs.value = state.dailyHours;
  renderExamCountdown();
  renderGrades();
  renderTracks();
  renderSubjects();
  renderLessons();
}

if (el.ex) {
  el.ex.addEventListener("change", () => {
    state.examDate = el.ex.value;
    saveAppState();
    renderExamCountdown();
  });
}

if (el.mk) {
  el.mk.addEventListener("click", () => buildStudySchedule(false));
}

if (el.em) {
  el.em.addEventListener("click", () => buildStudySchedule(true));
}

renderPage();
