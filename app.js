/* Bader Rajif Academy — تشغيل الموقع (لا تحتاج تعديل هذا الملف) */
(function () {
  "use strict";

  /* ================= أدوات ================= */
  const $ = s => document.querySelector(s);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = store.get("bra-lang");
  if (!I18N[lang]) lang = null;
  const t = k => (I18N[lang || "ar"][k] !== undefined ? I18N[lang || "ar"][k] : I18N.en[k]);
  const L = x => x == null ? "" : typeof x === "string" ? x : (x[lang] || x.en || x.ar || "");
  const isRTL = () => I18N[lang || "ar"].dir === "rtl";
  const backArrow = () => isRTL() ? "→" : "←";
  const fwdArrow = () => isRTL() ? "←" : "→";

  /* ================= التقدّم ================= */
  function loadProgress() {
    let p = null;
    try { p = JSON.parse(store.get("bra-progress")); } catch (e) {}
    if (!p || typeof p !== "object") p = {};
    if (!p.subj) p = { subj: p.subj || {}, done: {} };   // ترحيل من النسخة الأولى
    p.subj = p.subj || {}; p.done = p.done || {};
    return p;
  }
  let progress = loadProgress();
  let user = null, syncTimer = null;

  function sp(key) {
    if (!progress.subj[key]) progress.subj[key] = { solved: [], right: 0, tries: 0 };
    return progress.subj[key];
  }
  function saveProgress() {
    store.set("bra-progress", JSON.stringify(progress));
    if (user && window.Auth) {
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => window.Auth.saveProgress(user.uid, progress), 1200);
    }
  }
  function mergeProgress(a, b) {
    if (!b) return a;
    const out = { subj: {}, done: Object.assign({}, b.done || {}, a.done || {}) };
    const keys = new Set([...Object.keys(a.subj || {}), ...Object.keys(b.subj || {})]);
    keys.forEach(k => {
      const x = (a.subj || {})[k] || { solved: [], right: 0, tries: 0 };
      const y = (b.subj || {})[k] || { solved: [], right: 0, tries: 0 };
      out.subj[k] = {
        solved: [...new Set([...(x.solved || []), ...(y.solved || [])])],
        right: Math.max(x.right || 0, y.right || 0),
        tries: Math.max(x.tries || 0, y.tries || 0)
      };
    });
    return out;
  }
  function stats() {
    let solved = 0, right = 0, tries = 0, total = 0;
    Object.entries(SUBJECTS).forEach(([k, s]) => {
      const p = sp(k), n = s.questions.length;
      solved += p.solved.filter(i => i < n).length; right += p.right; tries += p.tries; total += n;
    });
    const lessons = ITALIAN_COURSE.filter(l => progress.done[l.id]).length;
    return { solved, total, acc: tries ? Math.round(right / tries * 100) + "%" : "—", lessons };
  }

  /* ================= واجهة ثابتة ================= */
  const TABS = [
    ["#/", "🏠", "navHome", ""], ["#/italian", "🇮🇹", "navItalian", "italian"], ["#/subjects", "📚", "navSubjects", "subjects"],
    ["#/exam", "⏱️", "navExam", "exam"], ["#/about", "💬", "navAbout", "about"]
  ];
  function renderChrome() {
    const d = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = d.dir;
    $("#tagline").textContent = t("tagline");
    $("#langCode").textContent = lang.toUpperCase();
    $("#installBtn").textContent = "📲 " + t("install");
    $("#links").innerHTML = TABS.map(x => `<a href="${x[0]}" data-r="${x[3]}">${t(x[2])}</a>`).join("");
    $("#tabbar").innerHTML = TABS.map(x => `<a href="${x[0]}" data-r="${x[3]}"><b>${x[1]}</b>${t(x[2])}</a>`).join("");
    updateThemeIcon();
    updateUserBtn();
  }
  function markTab(r) {
    document.querySelectorAll("[data-r]").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  }

  /* ================= اللغة ================= */
  function setLang(l) {
    lang = l; store.set("bra-lang", l);
    renderChrome(); render();
  }
  function showLangPicker() {
    const o = document.createElement("div");
    o.className = "langpick"; o.id = "langpick";
    o.innerHTML = `<div>
      <img src="icon-512.png" alt="Bader Rajif Academy">
      <h1>Bader Rajif Academy</h1>
      <p>اختر لغتك · Choose your language · Scegli la lingua</p>
      <div class="langs">
        <button data-l="ar"><span>🇲🇦</span> العربية</button>
        <button data-l="en"><span>🇬🇧</span> English</button>
        <button data-l="it"><span>🇮🇹</span> Italiano</button>
      </div></div>`;
    o.addEventListener("click", e => {
      const b = e.target.closest("button[data-l]");
      if (!b) return;
      o.remove(); setLang(b.dataset.l);
    });
    document.body.appendChild(o);
  }
  function langMenu() {
    openMenu(["ar", "en", "it"].map(l => ({ label: (lang === l ? "✓ " : "") + I18N[l].name, fn: () => setLang(l) })));
  }

  /* ================= قائمة منسدلة ================= */
  function openMenu(items, headHTML) {
    closeMenu();
    const m = document.createElement("div");
    m.className = "menu"; m.id = "menu";
    m.innerHTML = (headHTML || "") + items.map((it, i) => `<button data-i="${i}">${esc(it.label)}</button>`).join("");
    m.addEventListener("click", e => {
      const b = e.target.closest("button[data-i]");
      if (b) { closeMenu(); items[+b.dataset.i].fn(); }
    });
    $("#topbar").appendChild(m);
    setTimeout(() => document.addEventListener("click", outside), 0);
  }
  function outside(e) { if (!e.target.closest("#menu")) closeMenu(); }
  function closeMenu() {
    const m = $("#menu"); if (m) m.remove();
    document.removeEventListener("click", outside);
  }

  /* ================= الوضع الليلي ================= */
  function updateThemeIcon() {
    $("#themeBtn").textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
  }
  $("#themeBtn").onclick = () => {
    const n = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", n);
    store.set("bra-theme", n); updateThemeIcon();
  };
  $("#langBtn").onclick = e => { e.stopPropagation(); langMenu(); };

  function toast(msg) {
    const old = $(".toast"); if (old) old.remove();
    const d = document.createElement("div");
    d.className = "toast"; d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3200);
  }

  /* ================= النطق 🔊 ================= */
  const canSpeak = "speechSynthesis" in window;
  let itVoice = null;
  function pickVoice() {
    if (!canSpeak) return;
    const v = speechSynthesis.getVoices();
    itVoice = v.find(x => /^it[-_]IT/i.test(x.lang)) || v.find(x => /^it/i.test(x.lang)) || null;
  }
  if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text, btn) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[→·—]/g, ", ").replace(/\(.*?\)/g, ""));
    u.lang = "it-IT"; u.rate = 0.88;
    if (itVoice) u.voice = itVoice;
    if (btn) { btn.classList.add("on"); u.onend = u.onerror = () => btn.classList.remove("on"); }
    speechSynthesis.speak(u);
  }

  /* ================= أجزاء مشتركة ================= */
  function contactHTML() {
    const c = CONFIG, list = [];
    if (c.whatsapp) list.push(`<a class="social" style="background:#25d366" href="https://wa.me/${esc(c.whatsapp.replace(/\D/g, ""))}" target="_blank" rel="noopener">💬 WhatsApp</a>`);
    if (c.instagram) list.push(`<a class="social" style="background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af)" href="https://instagram.com/${esc(c.instagram.replace("@", ""))}" target="_blank" rel="noopener">📸 Instagram</a>`);
    if (c.tiktok) list.push(`<a class="social" style="background:#111" href="https://www.tiktok.com/@${esc(c.tiktok.replace("@", ""))}" target="_blank" rel="noopener">🎵 TikTok</a>`);
    if (c.youtube) list.push(`<a class="social" style="background:#e62117" href="${esc(c.youtube)}" target="_blank" rel="noopener">▶️ YouTube</a>`);
    if (c.email) list.push(`<a class="social" style="background:#0e7c86" href="mailto:${esc(c.email)}">✉️ Email</a>`);
    return `<div class="card contact-box">
      <h2 style="margin:0 0 4px">${t("contactTitle")}</h2>
      <p style="margin:0">${list.length ? t("contactText") : t("contactSoon")}</p>
      ${list.length ? `<div class="socials">${list.join("")}</div>` : ""}
    </div>`;
  }
  function footerHTML() {
    return `<footer>
      <img src="icon-192.png" alt="">
      <b>Bader Rajif Academy</b><i>${t("footer")}</i>
      <div class="fl">${TABS.map(x => `<a href="${x[0]}">${t(x[2])}</a>`).join("")}</div>
      © ${new Date().getFullYear()} Bader Rajif Academy
    </footer>`;
  }
  function subjectCards() {
    return Object.entries(SUBJECTS).map(([k, s]) => {
      const p = sp(k), n = s.questions.length;
      const pct = Math.round(p.solved.filter(i => i < n).length / n * 100);
      return `<a class="subject" href="#/subject/${k}">
        <div class="ico" style="background:${s.color}1f">${s.icon}</div>
        <h3>${esc(L(s.name))}</h3>
        <div class="meta">${s.lessons.length} ${t("lessons")} · ${n} ${t("questions")} · ${pct}%</div>
        <div class="bar"><i style="width:${pct}%;background:${s.color}"></i></div>
      </a>`;
    }).join("");
  }
  function examCard() {
    return `<div class="card exam-card">
      <div><h3>⏱️ ${t("examTitle")}</h3><p>${t("examText")}</p></div>
      <a class="btn btn-navy" href="#/exam">${t("startNow")} ${fwdArrow()}</a>
    </div>`;
  }
  function levelCounts() {
    const lv = {};
    ITALIAN_COURSE.forEach(l => {
      lv[l.level] = lv[l.level] || [0, 0];
      lv[l.level][1]++; if (progress.done[l.id]) lv[l.level][0]++;
    });
    return lv;
  }

  /* ================= الصفحة الرئيسية ================= */
  function viewHome() {
    const s = stats(), lv = levelCounts();
    return `
    <section class="hero">
      <div class="flag"></div>
      <div class="wrap">
        <div>
          <div class="badge">🇮🇹 ${t("tagline")}</div>
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroText")}</p>
          <div class="cta">
            <a class="btn btn-gold" href="#/italian">🇮🇹 ${t("startItalian")}</a>
            <a class="btn btn-ghost" href="#/exam">⏱️ ${t("startExam")}</a>
          </div>
        </div>
        <img class="hero-logo" src="icon-512.png" alt="Bader Rajif Academy">
      </div>
    </section>
    <div class="wrap">
      <div class="stats">
        <div class="stat"><b>${s.solved}</b><span>${t("statSolved")}</span></div>
        <div class="stat"><b>${s.acc}</b><span>${t("statAcc")}</span></div>
        <div class="stat"><b>${s.lessons}/${ITALIAN_COURSE.length}</b><span>${t("statLessons")}</span></div>
      </div>

      <section class="block">
        <div class="card course-hero">
          <div>
            <h3>🇮🇹 ${t("italianCourse")}</h3>
            <p>${t("italianCourseSub")}</p>
            <div class="levels">${Object.entries(lv).map(([k, v]) => `<span class="lvl">${k} <i>${v[0]}/${v[1]}</i></span>`).join("")}</div>
            <a class="btn btn-gold" href="#/italian">${t("startItalian")} ${fwdArrow()}</a>
          </div>
          <div class="big">🎓</div>
        </div>
      </section>

      <section class="block">
        <div class="head"><h2>📚 ${t("subjectsTitle")}</h2><p>${t("subjectsSub")}</p></div>
        <div class="grid g2">${subjectCards()}</div>
        ${examCard()}
      </section>

      <section class="block">
        <div class="head"><h2>${t("whyTitle")}</h2></div>
        <div class="grid g4">
          ${[["🎁", 1], ["🌍", 2], ["📱", 3], ["☁️", 4]].map(([ic, n]) => `
            <div class="card feature"><div class="fi">${ic}</div><div><h3>${t("why" + n + "t")}</h3><p>${t("why" + n + "d")}</p></div></div>`).join("")}
        </div>
      </section>

      <section class="block">
        <div class="head"><h2>❓ ${t("faqTitle")}</h2></div>
        ${t("faq").map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}
      </section>

      <section class="block">${contactHTML()}</section>
    </div>`;
  }

  /* ================= دورة الإيطالية ================= */
  function viewCourse() {
    const levels = {};
    ITALIAN_COURSE.forEach(l => (levels[l.level] = levels[l.level] || []).push(l));
    return `
    <section class="page-head"><div class="wrap">
      <a class="backlink" href="#/">${backArrow()} ${t("navHome")}</a>
      <h1>🇮🇹 ${t("italianCourse")}</h1><p>${t("italianCourseSub")}</p>
    </div></section>
    <div class="wrap">
      ${Object.entries(levels).map(([lv, list]) => `
        <div class="level-title"><span>${lv}</span></div>
        ${list.map(l => `
          <a class="lesson-item" href="#/italian/${l.id}">
            <div class="li-ico">${l.icon}</div>
            <div><b>${esc(L(l.title))}</b><small>${l.rows.length} · ${t("practice")}</small></div>
            <span class="chk ${progress.done[l.id] ? "ok" : ""}">${progress.done[l.id] ? "✓ " + t("completed") : fwdArrow()}</span>
          </a>`).join("")}
      `).join("")}
    </div>`;
  }

  function miniQuizHTML(qs, prefix) {
    return qs.map((q, qi) => `
      <div class="mini-q" data-q="${prefix}${qi}">
        <h4>${qi + 1}. ${esc(L(q.q))}</h4>
        ${q.o.map((o, oi) => {
          const txt = L(o);
          return `<button class="opt" data-o="${oi}"><span class="k">${"ABCD"[oi]}</span><span${/[؀-ۿ]/.test(txt) ? "" : ' dir="ltr"'}>${esc(txt)}</span></button>`;
        }).join("")}
      </div>`).join("");
  }
  function bindMiniQuiz(root, qs) {
    root.querySelectorAll(".mini-q").forEach((box, qi) => {
      box.addEventListener("click", e => {
        const b = e.target.closest(".opt");
        if (!b || b.disabled) return;
        const q = qs[qi], btns = box.querySelectorAll(".opt");
        btns.forEach(x => x.disabled = true);
        btns[q.a].classList.add("ok");
        if (+b.dataset.o !== q.a) b.classList.add("bad");
      });
    });
  }

  function viewLesson(id) {
    const i = ITALIAN_COURSE.findIndex(l => l.id === id);
    if (i < 0) return viewCourse();
    const l = ITALIAN_COURSE[i], next = ITALIAN_COURSE[i + 1];
    setTimeout(() => {
      const root = $("#app");
      root.querySelectorAll(".speak").forEach(b => b.onclick = () => speak(b.dataset.say, b));
      bindMiniQuiz(root, l.quiz);
      const md = $("#markDone");
      md.onclick = () => {
        progress.done[l.id] = true; saveProgress();
        md.textContent = t("done"); md.disabled = true;
        toast("✓ " + L(l.title));
      };
    });
    return `
    <section class="page-head"><div class="wrap">
      <a class="backlink" href="#/italian">${backArrow()} ${t("italianCourse")}</a>
      <h1>${l.icon} ${esc(L(l.title))}</h1>
      <p><span class="lvl" style="display:inline-block">${l.level}</span>${lang === "it" ? "" : ` · <span dir="ltr">${esc(l.title.it)}</span>`}</p>
    </div></section>
    <div class="wrap">
      <section class="block" style="padding-top:20px">
        <div class="card">
          <p class="lesson-intro" style="margin-top:0">${esc(L(l.intro))}</p>
          ${l.tip ? `<div class="tip">💡 ${esc(L(l.tip))}</div>` : ""}
          ${l.rows.map(r => `
            <div class="vocab">
              ${canSpeak ? `<button class="speak" data-say="${esc(r[0])}" aria-label="${t("listen")}">🔊</button>` : ""}
              <div class="txt"><div class="it">${esc(r[0])}</div><div class="tr">${esc(L(r[1]))}</div></div>
            </div>`).join("")}
        </div>
      </section>
      <section class="block">
        <div class="card">
          <h3 style="margin:0">✍️ ${t("practice")}</h3>
          ${miniQuizHTML(l.quiz, "m")}
        </div>
      </section>
      <section class="block">
        <button class="btn btn-primary btn-block" id="markDone" ${progress.done[l.id] ? "disabled" : ""}>${progress.done[l.id] ? t("done") : t("markDone")}</button>
        ${next ? `<a class="lesson-item" style="margin-top:12px" href="#/italian/${next.id}">
          <div class="li-ico">${next.icon}</div><div><small>${next.level}</small><b>${esc(L(next.title))}</b></div><span class="chk">${fwdArrow()}</span></a>` : ""}
      </section>
    </div>`;
  }

  /* ================= المواد ================= */
  function viewSubjects() {
    return `
    <section class="page-head"><div class="wrap">
      <a class="backlink" href="#/">${backArrow()} ${t("navHome")}</a>
      <h1>📚 ${t("subjectsTitle")}</h1><p>${t("subjectsSub")}</p>
    </div></section>
    <div class="wrap"><section class="block" style="padding-top:20px">
      <div class="grid g2">${subjectCards()}</div>${examCard()}
    </section></div>`;
  }
  function viewSubject(k) {
    const s = SUBJECTS[k];
    if (!s) return viewSubjects();
    return `
    <section class="page-head"><div class="wrap">
      <a class="backlink" href="#/subjects">${backArrow()} ${t("navSubjects")}</a>
      <h1>${s.icon} ${esc(L(s.name))}</h1><p>${s.lessons.length} ${t("lessons")} · ${s.questions.length} ${t("questions")}</p>
    </div></section>
    <div class="wrap">
      <section class="block" style="padding-top:20px">
        ${s.lessons.map((ls, i) => `
          <div class="card" style="margin-bottom:12px">
            <h3 style="margin-top:0">${i + 1}. ${esc(L(ls.title))}</h3>
            <ul class="points">${ls.points.map(p => `<li>${esc(L(p))}</li>`).join("")}</ul>
          </div>`).join("")}
        <button class="btn btn-primary btn-block" id="goQuiz">📝 ${t("startQuiz")} (${s.questions.length})</button>
      </section>
    </div>`;
  }

  /* ================= من نحن ================= */
  function viewAbout() {
    return `
    <section class="page-head"><div class="wrap">
      <a class="backlink" href="#/">${backArrow()} ${t("navHome")}</a>
      <h1>💬 ${t("aboutTitle")}</h1><p>Bader Rajif Academy</p>
    </div></section>
    <div class="wrap">
      <section class="block" style="padding-top:20px">
        <div class="card" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
          <img src="icon-192.png" alt="" style="width:90px;border-radius:24px">
          <p style="margin:0;flex:1;min-width:220px;font-size:16px">${t("aboutText")}</p>
        </div>
        <div class="card" style="margin-top:12px">
          <h3 style="margin-top:0">🎯 ${t("mission")}</h3><p style="margin:0">${t("missionText")}</p>
        </div>
      </section>
      <section class="block">${contactHTML()}</section>
      <section class="block" style="text-align:center">
        <button class="btn btn-soft" id="resetBtn">🔄 ${t("reset")}</button>
      </section>
    </div>`;
  }

  /* ================= الاختبار ================= */
  let quiz = null, timerId = null;
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function startSubject(k) {
    const s = SUBJECTS[k];
    quiz = { mode: "subject", key: k, items: shuffle(s.questions.map((q, i) => ({ q, key: k, i }))), seconds: 0 };
    location.hash = "#/quiz";
  }
  function startExam() {
    const all = [];
    Object.entries(SUBJECTS).forEach(([k, s]) => s.questions.forEach((q, i) => all.push({ q, key: k, i })));
    quiz = { mode: "exam", items: shuffle(all).slice(0, 15), seconds: 20 * 60 };
    location.replace("#/quiz");
  }
  function quizTitle() {
    return quiz.mode === "exam" ? "⏱️ " + t("examName") : SUBJECTS[quiz.key].icon + " " + L(SUBJECTS[quiz.key].name);
  }
  function viewQuiz() {
    quiz.idx = 0; quiz.score = 0;
    setTimeout(() => {
      $("#qExit").onclick = () => { location.hash = quiz.mode === "subject" ? "#/subject/" + quiz.key : "#/"; };
      $("#nextBtn").onclick = nextQuestion;
      $("#retryBtn").onclick = () => { quiz.mode === "exam" ? startExam() : (quiz = Object.assign(quiz, { items: shuffle(quiz.items) }), render()); };
      clearInterval(timerId);
      if (quiz.seconds) { quiz.left = quiz.seconds; tick(); timerId = setInterval(tick, 1000); }
      showQuestion();
    });
    return `
    <div class="quiz-top">
      <div class="wrap">
        <button class="icon-btn" id="qExit">✕ ${t("exit")}</button>
        <b>${esc(quizTitle())}</b>
        <span class="timer ${quiz.seconds ? "" : "hidden"}" id="timer">20:00</span>
      </div>
      <div class="qprog"><i id="qprog"></i></div>
    </div>
    <div class="qbox">
      <div id="qArea">
        <div class="qnum" id="qnum"></div>
        <div class="qtext" id="qtext"></div>
        <div id="opts"></div>
        <div class="explain hidden" id="explain"></div>
        <button class="btn btn-primary btn-block hidden" id="nextBtn"></button>
      </div>
      <div class="result hidden" id="rArea">
        <div class="ring" id="ring"><div id="ringText"></div></div>
        <h2 id="rTitle" style="margin:0 0 6px"></h2>
        <p class="muted" id="rText" style="margin:0 0 20px"></p>
        <button class="btn btn-primary btn-block" id="retryBtn">🔁 ${t("retry")}</button>
        <a class="btn btn-soft btn-block" href="#/">${t("home")}</a>
      </div>
    </div>`;
  }
  function tick() {
    const el = $("#timer"); if (!el) { clearInterval(timerId); return; }
    el.textContent = String(Math.floor(quiz.left / 60)).padStart(2, "0") + ":" + String(quiz.left % 60).padStart(2, "0");
    if (quiz.left <= 60) el.classList.add("low");
    if (quiz.left <= 0) { clearInterval(timerId); showResult(true); return; }
    quiz.left--;
  }
  function showQuestion() {
    quiz.answered = false;
    const it = quiz.items[quiz.idx], q = it.q;
    $("#qnum").textContent = `${t("question")} ${quiz.idx + 1} ${t("of")} ${quiz.items.length}` + (quiz.mode === "exam" ? " · " + L(SUBJECTS[it.key].name) : "");
    $("#qtext").textContent = L(q.q);
    $("#qprog").style.width = (quiz.idx / quiz.items.length * 100) + "%";
    $("#explain").classList.add("hidden");
    $("#nextBtn").classList.add("hidden");
    const box = $("#opts"); box.innerHTML = "";
    q.o.forEach((o, i) => {
      const txt = L(o);
      const b = document.createElement("button");
      b.className = "opt";
      b.innerHTML = `<span class="k">${"ABCDE"[i]}</span><span></span>`;
      b.lastChild.textContent = txt;
      if (!/[؀-ۿ]/.test(txt)) b.lastChild.dir = "ltr";   // الأرقام والمعادلات
      b.onclick = () => answer(i);
      box.appendChild(b);
    });
  }
  function answer(i) {
    if (quiz.answered) return;
    quiz.answered = true;
    const it = quiz.items[quiz.idx], q = it.q;
    const btns = document.querySelectorAll("#opts .opt");
    btns.forEach(b => b.disabled = true);
    btns[q.a].classList.add("ok");
    const p = sp(it.key);
    p.tries++;
    if (!p.solved.includes(it.i)) p.solved.push(it.i);
    const ex = $("#explain");
    ex.innerHTML = "";
    const head = document.createElement("b");
    if (i === q.a) { quiz.score++; p.right++; head.textContent = "✅ " + t("correct"); }
    else {
      btns[i].classList.add("bad");
      head.textContent = "❌ " + t("wrongAns") + " ";
      const bd = document.createElement("bdi"); bd.textContent = L(q.o[q.a]); head.appendChild(bd);
    }
    ex.appendChild(head);
    if (q.e) { ex.appendChild(document.createElement("br")); ex.appendChild(document.createTextNode(L(q.e))); }
    ex.classList.remove("hidden");
    saveProgress();
    const nb = $("#nextBtn");
    nb.textContent = quiz.idx === quiz.items.length - 1 ? "🏁 " + t("finish") : t("next") + " " + fwdArrow();
    nb.classList.remove("hidden");
    nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function nextQuestion() {
    quiz.idx++;
    if (quiz.idx < quiz.items.length) { showQuestion(); window.scrollTo(0, 0); }
    else showResult(false);
  }
  function showResult(timeUp) {
    clearInterval(timerId);
    $("#qprog").style.width = "100%";
    $("#qArea").classList.add("hidden");
    $("#rArea").classList.remove("hidden");
    const pct = Math.round(quiz.score / quiz.items.length * 100);
    const col = pct >= 70 ? "var(--ok)" : pct >= 40 ? "var(--gold)" : "var(--bad)";
    $("#ring").style.background = `conic-gradient(${col} ${pct * 3.6}deg, var(--line) 0)`;
    $("#ringText").textContent = pct + "%";
    $("#rTitle").textContent = timeUp ? "⏰ " + t("timeUp") : pct >= 70 ? "🎉 " + t("great") : pct >= 40 ? "👍 " + t("good") : "💪 " + t("keep");
    $("#rText").textContent = t("resultText").replace("{s}", quiz.score).replace("{n}", quiz.items.length);
    window.scrollTo(0, 0);
  }

  /* ================= الموجّه (Router) ================= */
  function render() {
    if (!lang) return;
    closeMenu();
    clearInterval(timerId);
    if (canSpeak) speechSynthesis.cancel();
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const r = parts[0] || "";
    const inQuiz = r === "quiz";
    $("#topbar").classList.toggle("hidden", inQuiz);
    $("#tabbar").classList.toggle("hidden", inQuiz);

    if (r === "exam") { startExam(); return; }
    if (inQuiz && !quiz) { location.replace("#/"); return; }

    let html;
    if (r === "italian") html = parts[1] ? viewLesson(parts[1]) : viewCourse();
    else if (r === "subjects") html = viewSubjects();
    else if (r === "subject") html = viewSubject(parts[1]);
    else if (r === "about") html = viewAbout();
    else if (inQuiz) html = viewQuiz();
    else html = viewHome();

    markTab(r === "subject" ? "subjects" : r === "quiz" ? "exam" : r);
    $("#app").innerHTML = `<div class="view">${html}</div>` + (inQuiz ? "" : footerHTML());
    window.scrollTo(0, 0);

    const gq = $("#goQuiz"); if (gq) gq.onclick = () => startSubject(parts[1]);
    const rb = $("#resetBtn");
    if (rb) rb.onclick = () => {
      if (confirm(t("resetQ"))) { progress = { subj: {}, done: {} }; saveProgress(); render(); }
    };
  }
  window.addEventListener("hashchange", render);

  /* ================= الحساب (Firebase) ================= */
  const authOn = !!(CONFIG.firebase && CONFIG.firebase.apiKey);
  let firstUserEvent = true;
  function updateUserBtn() {
    const b = $("#userBtn");
    if (!authOn) { b.classList.add("hidden"); return; }
    b.classList.remove("hidden");
    if (user) {
      const n = (user.displayName || user.email || "?").trim();
      b.innerHTML = `<span class="avatar">${esc(n[0].toUpperCase())}</span>`;
    } else {
      b.textContent = "👤 " + t("login");
    }
  }
  $("#userBtn").onclick = e => {
    e.stopPropagation();
    if (!window.Auth) return;
    if (user) {
      openMenu([{ label: "🚪 " + t("logout"), fn: () => window.Auth.signOut() }],
        `<div class="who"><b>${esc(user.displayName || t("welcome"))}</b>${esc(user.email || "")}</div>`);
    } else openAuth("in");
  };
  function openAuth(mode) {
    const o = document.createElement("div");
    o.className = "overlay"; o.id = "authBox";
    o.innerHTML = `<div class="modal">
      <button class="close" id="aClose">✕</button>
      <img src="icon-192.png" alt="" style="width:64px;border-radius:18px;display:block;margin:0 auto 10px">
      <h2>Bader Rajif Academy</h2>
      <div class="tabs"><button data-m="in">${t("signIn")}</button><button data-m="up">${t("signUp")}</button></div>
      <form id="aForm">
        <label class="field" id="nameF"><input id="aName" type="text" autocomplete="name" placeholder="${t("name")}"></label>
        <label class="field"><input id="aEmail" type="email" required autocomplete="email" placeholder="${t("email")}" dir="ltr"></label>
        <label class="field"><input id="aPass" type="password" required minlength="6" autocomplete="current-password" placeholder="${t("password")}" dir="ltr"></label>
        <div class="msg" id="aMsg"></div>
        <button class="btn btn-primary btn-block" id="aSubmit" type="submit"></button>
      </form>
      <div style="text-align:center;margin-top:6px"><button class="linkbtn" id="aForgot" type="button">${t("forgot")}</button></div>
    </div>`;
    document.body.appendChild(o);
    const setMode = m => {
      mode = m;
      o.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.m === m));
      $("#nameF").classList.toggle("hidden", m !== "up");
      $("#aSubmit").textContent = m === "up" ? t("signUp") : t("signIn");
      $("#aForgot").classList.toggle("hidden", m === "up");
      $("#aMsg").textContent = "";
    };
    setMode(mode);
    o.querySelectorAll(".tabs button").forEach(b => b.onclick = () => setMode(b.dataset.m));
    const close = () => o.remove();
    $("#aClose").onclick = close;
    o.addEventListener("click", e => { if (e.target === o) close(); });
    const msg = (k, ok) => { const m = $("#aMsg"); m.textContent = t(k); m.className = "msg " + (ok ? "ok" : "err"); };
    $("#aForm").onsubmit = async e => {
      e.preventDefault();
      const btn = $("#aSubmit"); btn.disabled = true;
      const email = $("#aEmail").value.trim(), pass = $("#aPass").value;
      const err = mode === "up" ? await window.Auth.signUp($("#aName").value.trim(), email, pass) : await window.Auth.signIn(email, pass);
      btn.disabled = false;
      if (err) msg(err); else close();
    };
    $("#aForgot").onclick = async () => {
      const email = $("#aEmail").value.trim();
      if (!email) { msg("badEmail"); return; }
      const err = await window.Auth.reset(email);
      err ? msg(err) : msg("resetSent", true);
    };
  }
  window.App = {
    async onUser(u) {
      const was = user;
      user = u;
      updateUserBtn();
      if (u && (!was || was.uid !== u.uid)) {
        const remote = await window.Auth.loadProgress(u.uid);
        progress = mergeProgress(progress, remote);
        saveProgress();
        if (!firstUserEvent || !remote) toast("👋 " + t("welcome") + (u.displayName ? " " + u.displayName : "") + " · " + t("synced"));
        render();
      }
      firstUserEvent = false;
    }
  };
  if (authOn) import("./auth.js").catch(() => $("#userBtn").classList.add("hidden"));

  /* ================= تطبيق قابل للتثبيت ================= */
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); installEvt = e; $("#installBtn").classList.remove("hidden");
  });
  $("#installBtn").onclick = async () => {
    if (!installEvt) return;
    installEvt.prompt(); await installEvt.userChoice;
    installEvt = null; $("#installBtn").classList.add("hidden");
  };
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  /* ================= البداية ================= */
  if (lang) { renderChrome(); render(); }
  else { lang = "ar"; renderChrome(); lang = null; showLangPicker(); }
})();
