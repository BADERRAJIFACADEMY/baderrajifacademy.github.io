/* =========================================================
   Bader Rajif Academy — تطبيق تعليم الإيطالية
   ========================================================= */
(function(){
"use strict";

/* ===================== إعدادات ===================== */
const LANGS = ["ar","en","it"];
let lang = localStorage.getItem("bra-lang") || "ar";
let theme = localStorage.getItem("bra-theme") || "auto";

/* ===================== نصوص الواجهة ===================== */
const UI = {
  ar:{
    home:"الرئيسية", topics:"المواضيع", quiz:"اختبار", about:"عن الأكاديمية",
    start:"ابدأ التعلم", totalWords:"كلمة إيطالية", chooseTopics:"اختر موضوعاً",
    words:"كلمة", quiz_title:"اختبر نفسك", quiz_btn:"ابدأ الاختبار",
    quiz_score:"نتيجتك", quiz_pass:"ممتاز! 🎉", quiz_fail:"حاول مجدداً 💪",
    next:"التالي", prev:"السابق", check:"تحقق", finish:"إنهاء",
    hear:"استمع", correct:"صحيح ✓", wrong:"خطأ ✗",
    progress:"تقدمك", learned:"تعلمت", of:"من",
    flip:"اقلب البطاقة", knowit:"أعرفها ✓", dontknow:"لا أعرفها ✗",
    ex:"مثال", extr:"الترجمة", back_topics:"← المواضيع",
    all_words:"كل الكلمات", filter_all:"الكل",
    contact:"تواصل معنا", lang_label:"اللغة",
    dark:"وضع داكن", light:"وضع فاتح",
    install:"تثبيت التطبيق",
    login:"تسجيل الدخول", logout:"تسجيل الخروج",
    email:"البريد الإلكتروني", password:"كلمة المرور",
    signup:"إنشاء حساب", signin:"دخول", reset:"نسيت كلمة المرور؟",
    nofire:"التسجيل غير مفعّل بعد.",
    about_title:"عن الأكاديمية",
    flashcard:"بطاقات تعليمية", flashcard_sub:"تعلم بطريقة ممتعة",
  },
  en:{
    home:"Home", topics:"Topics", quiz:"Quiz", about:"About",
    start:"Start Learning", totalWords:"Italian words", chooseTopics:"Choose a Topic",
    words:"words", quiz_title:"Test Yourself", quiz_btn:"Start Quiz",
    quiz_score:"Your Score", quiz_pass:"Excellent! 🎉", quiz_fail:"Try Again 💪",
    next:"Next", prev:"Previous", check:"Check", finish:"Finish",
    hear:"Listen", correct:"Correct ✓", wrong:"Wrong ✗",
    progress:"Your Progress", learned:"Learned", of:"of",
    flip:"Flip Card", knowit:"I Know It ✓", dontknow:"I Don't Know ✗",
    ex:"Example", extr:"Translation", back_topics:"← Topics",
    all_words:"All Words", filter_all:"All",
    contact:"Contact Us", lang_label:"Language",
    dark:"Dark Mode", light:"Light Mode",
    install:"Install App",
    login:"Sign In", logout:"Sign Out",
    email:"Email", password:"Password",
    signup:"Sign Up", signin:"Sign In", reset:"Forgot Password?",
    nofire:"Registration not enabled yet.",
    about_title:"About the Academy",
    flashcard:"Flashcards", flashcard_sub:"Learn the fun way",
  },
  it:{
    home:"Home", topics:"Argomenti", quiz:"Quiz", about:"Chi Siamo",
    start:"Inizia a Studiare", totalWords:"parole italiane", chooseTopics:"Scegli un Argomento",
    words:"parole", quiz_title:"Metti alla Prova", quiz_btn:"Inizia Quiz",
    quiz_score:"Il Tuo Punteggio", quiz_pass:"Eccellente! 🎉", quiz_fail:"Riprova 💪",
    next:"Avanti", prev:"Indietro", check:"Verifica", finish:"Fine",
    hear:"Ascolta", correct:"Corretto ✓", wrong:"Sbagliato ✗",
    progress:"Il Tuo Progresso", learned:"Imparate", of:"di",
    flip:"Gira la Carta", knowit:"La So ✓", dontknow:"Non la So ✗",
    ex:"Esempio", extr:"Traduzione", back_topics:"← Argomenti",
    all_words:"Tutte le Parole", filter_all:"Tutti",
    contact:"Contattaci", lang_label:"Lingua",
    dark:"Modalità Scura", light:"Modalità Chiara",
    install:"Installa App",
    login:"Accedi", logout:"Esci",
    email:"Email", password:"Password",
    signup:"Registrati", signin:"Accedi", reset:"Password Dimenticata?",
    nofire:"Registrazione non ancora attiva.",
    about_title:"Chi Siamo",
    flashcard:"Carte Flash", flashcard_sub:"Impara in modo divertente",
  }
};

function t(k){ return (UI[lang]||UI.ar)[k]||k; }

/* ===================== التقدم ===================== */
let progress = {};
function loadProgress(){
  try{ progress = JSON.parse(localStorage.getItem("bra-prog")||"{}"); }catch(e){ progress={}; }
}
function saveProgress(){
  try{ localStorage.setItem("bra-prog", JSON.stringify(progress)); }catch(e){}
}
function markKnown(topicKey, wordIdx, known){
  if(!progress[topicKey]) progress[topicKey] = {};
  progress[topicKey][wordIdx] = known;
  saveProgress();
}
function getKnown(topicKey){
  return Object.values(progress[topicKey]||{}).filter(Boolean).length;
}
loadProgress();

/* ===================== ثيم ===================== */
function applyTheme(t){
  theme = t;
  document.documentElement.dataset.theme = t;
  localStorage.setItem("bra-theme", t);
}
(function initTheme(){
  const saved = localStorage.getItem("bra-theme") || "auto";
  applyTheme(saved);
})();

/* ===================== لغة ===================== */
function setLang(l){
  lang = l;
  localStorage.setItem("bra-lang", l);
  document.documentElement.lang = l;
  document.documentElement.dir = l==="ar" ? "rtl" : "ltr";
  renderApp();
}

/* ===================== نطق ===================== */
function speak(text){
  if(!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "it-IT";
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

/* ===================== Router ===================== */
function getRoute(){
  const h = location.hash || "#/";
  const parts = h.replace("#/","").split("/").filter(Boolean);
  return { page: parts[0]||"home", param: parts[1]||"" };
}
function navigate(path){ location.hash = "#/" + path; }

/* ===================== Firebase (اختياري) ===================== */
let currentUser = null;
let fbModule = null;
async function initFirebase(){
  if(!CONFIG.firebase || !CONFIG.firebase.apiKey) return;
  try{
    const m = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
    const {initializeApp} = m;
    const {getAuth, onAuthStateChanged} = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
    const app = initializeApp(CONFIG.firebase);
    const auth = getAuth(app);
    onAuthStateChanged(auth, u=>{ currentUser=u; renderTopbar(); });
    fbModule = { auth };
    const authMod = await import("./auth.js");
    fbModule = {...fbModule, ...authMod};
  }catch(e){ console.warn("Firebase:",e); }
}
initFirebase();

/* ===================== PWA ===================== */
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e=>{ e.preventDefault(); deferredInstall=e; renderTopbar(); });
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("./sw.js").catch(()=>{});
}

/* ===================== Topbar ===================== */
function renderTopbar(){
  const tb = document.getElementById("topbar");
  if(!tb) return;
  const isDark = document.documentElement.dataset.theme === "dark";
  tb.innerHTML = `
    <div class="tb-brand" onclick="navigate('home')">
      <img src="icon-192.png" alt="logo" class="tb-logo">
      <span class="tb-name">Bader Rajif Academy</span>
    </div>
    <div class="tb-actions">
      ${deferredInstall ? `<button class="tb-btn" id="installBtn" title="${t('install')}">📲</button>` : ""}
      <button class="tb-btn" id="themeBtn" title="${isDark?t('light'):t('dark')}">${isDark?"☀️":"🌙"}</button>
      <div class="lang-pick" id="langPick">
        <button class="tb-btn" id="langBtn">🌐</button>
        <div class="lang-menu hidden" id="langMenu">
          <button onclick="setLang('ar')">العربية ${lang==='ar'?'✓':''}</button>
          <button onclick="setLang('en')">English ${lang==='en'?'✓':''}</button>
          <button onclick="setLang('it')">Italiano ${lang==='it'?'✓':''}</button>
        </div>
      </div>
      ${CONFIG.firebase && CONFIG.firebase.apiKey ? `<button class="tb-btn" id="userBtn">👤</button>` : ""}
    </div>
  `;
  document.getElementById("themeBtn").onclick = ()=>{
    applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
    renderTopbar();
  };
  document.getElementById("langBtn")?.addEventListener("click", e=>{
    e.stopPropagation();
    document.getElementById("langMenu")?.classList.toggle("hidden");
  });
  document.addEventListener("click", ()=>document.getElementById("langMenu")?.classList.add("hidden"), {once:true});
  document.getElementById("installBtn")?.addEventListener("click", ()=>{
    if(deferredInstall){ deferredInstall.prompt(); deferredInstall.userChoice.then(()=>{ deferredInstall=null; renderTopbar(); }); }
  });
  document.getElementById("userBtn")?.addEventListener("click", openAuthModal);
}
window.setLang = setLang;
window.navigate = navigate;

/* ===================== Tabbar ===================== */
function renderTabbar(){
  const r = getRoute();
  const tb = document.getElementById("tabbar");
  if(!tb) return;
  tb.innerHTML = [
    {page:"home",   icon:"🏠", key:"home"},
    {page:"topics", icon:"📚", key:"topics"},
    {page:"quiz",   icon:"🧪", key:"quiz"},
    {page:"about",  icon:"ℹ️", key:"about"},
  ].map(item=>`
    <button class="tab-btn ${r.page===item.page?'active':''}" onclick="navigate('${item.page}')">
      <span class="tab-icon">${item.icon}</span>
      <span class="tab-label">${t(item.key)}</span>
    </button>
  `).join("");
}

/* ===================== الرئيسية ===================== */
function viewHome(){
  const total = TOTAL_WORDS;
  const totalLearned = Object.values(VOCAB).reduce((s,words,i)=>{
    const key = TOPICS[i]?.key;
    return s + (key ? getKnown(key) : 0);
  },0);
  const pct = Math.round(totalLearned/total*100);

  return `
    <div class="home-hero">
      <div class="hero-logo">
        <img src="icon-192.png" alt="Bader Rajif Academy" class="hero-img">
      </div>
      <h1 class="hero-title">Bader Rajif Academy</h1>
      <p class="hero-sub">تعلّم الإيطالية بطريقة ذكية وفعّالة</p>
      <div class="hero-stats">
        <div class="stat-box">
          <div class="stat-num">${total}</div>
          <div class="stat-label">${t('totalWords')}</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${TOPICS.length}</div>
          <div class="stat-label">${lang==="ar"?"موضوع":lang==="en"?"Topics":"Argomenti"}</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${totalLearned}</div>
          <div class="stat-label">${t('learned')}</div>
        </div>
      </div>
      <div class="global-progress">
        <div class="gp-bar"><div class="gp-fill" style="width:${pct}%"></div></div>
        <div class="gp-label">${pct}% ${t('learned')}</div>
      </div>
      <button class="btn-primary" onclick="navigate('topics')">${t('start')} →</button>
    </div>
    <div class="home-topics">
      <h2>${t('chooseTopics')}</h2>
      <div class="topics-grid">
        ${TOPICS.map(tp=>{
          const words = VOCAB[tp.key]||[];
          const known = getKnown(tp.key);
          const p = Math.round(known/words.length*100);
          return `
            <div class="topic-card" onclick="navigate('topic/${tp.key}')">
              <div class="tc-icon">${tp.icon}</div>
              <div class="tc-name">${tp[lang]||tp.ar}</div>
              <div class="tc-count">${words.length} ${t('words')}</div>
              <div class="tc-bar"><div class="tc-fill" style="width:${p}%"></div></div>
              <div class="tc-pct">${p}%</div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

/* ===================== قائمة المواضيع ===================== */
function viewTopics(){
  return `
    <div class="page-header">
      <h2>${t('chooseTopics')}</h2>
    </div>
    <div class="topics-list">
      ${TOPICS.map(tp=>{
        const words = VOCAB[tp.key]||[];
        const known = getKnown(tp.key);
        const p = Math.round(known/words.length*100);
        return `
          <div class="tl-item" onclick="navigate('topic/${tp.key}')">
            <div class="tl-icon">${tp.icon}</div>
            <div class="tl-info">
              <div class="tl-name">${tp[lang]||tp.ar}</div>
              <div class="tl-sub">${words.length} ${t('words')} · ${known} ${t('learned')}</div>
              <div class="tl-bar"><div class="tl-fill" style="width:${p}%"></div></div>
            </div>
            <div class="tl-arrow">›</div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

/* ===================== موضوع (بطاقات) ===================== */
let flashState = { topicKey:"", idx:0, flipped:false, mode:"cards" }; // mode: cards|list

function viewTopic(key){
  const tp = TOPICS.find(t=>t.key===key);
  if(!tp) return viewTopics();
  const words = VOCAB[key]||[];
  const known = getKnown(key);

  flashState.topicKey = key;
  if(flashState.idx >= words.length) flashState.idx = 0;
  flashState.flipped = false;

  const w = words[flashState.idx];
  const isKnown = (progress[key]||{})[flashState.idx];

  const front = lang==="it" ? w.it : (lang==="ar" ? w.ar : w.en);
  const back_it = w.it;
  const back_ar = w.ar;
  const back_en = w.en;

  return `
    <div class="topic-page">
      <div class="tp-header">
        <button class="btn-back" onclick="navigate('topics')">${t('back_topics')}</button>
        <div class="tp-title">${tp.icon} ${tp[lang]||tp.ar}</div>
        <div class="tp-prog">${known}/${words.length}</div>
      </div>

      <div class="fc-counter">${flashState.idx+1} / ${words.length}</div>

      <div class="flashcard ${flashState.flipped?'flipped':''} ${isKnown?'known':''}"
           id="fc" onclick="flipCard()">
        <div class="fc-inner">
          <div class="fc-front">
            <div class="fc-word">${back_it}</div>
            <button class="fc-speak" onclick="event.stopPropagation();speak('${back_it.replace(/'/g,"\\'")}')">🔊</button>
            <div class="fc-hint">${lang==="it"?"Tocca per traduzione":lang==="en"?"Tap to translate":"اضغط للترجمة"}</div>
          </div>
          <div class="fc-back">
            <div class="fc-word-it">${back_it}</div>
            <div class="fc-word-ar">${back_ar}</div>
            <div class="fc-word-en">${back_en}</div>
            <div class="fc-example">
              <div class="fc-ex-it">${w.ex}</div>
              <div class="fc-ex-ar">${w.exAr}</div>
            </div>
            <button class="fc-speak2" onclick="event.stopPropagation();speak('${w.ex.replace(/'/g,"\\'")}')">🔊 ${t('ex')}</button>
          </div>
        </div>
      </div>

      <div class="fc-actions">
        ${flashState.flipped ? `
          <button class="btn-dontknow" onclick="rateWord(false)">✗ ${t('dontknow')}</button>
          <button class="btn-knowit" onclick="rateWord(true)">✓ ${t('knowit')}</button>
        ` : `
          <button class="btn-nav" onclick="prevWord()">‹ ${t('prev')}</button>
          <button class="btn-flip" onclick="flipCard()">${t('flip')}</button>
          <button class="btn-nav" onclick="nextWord()">${t('next')} ›</button>
        `}
      </div>

      <div class="fc-dots">
        ${words.slice(Math.max(0,flashState.idx-4), Math.min(words.length,flashState.idx+5)).map((_,i)=>{
          const ri = Math.max(0,flashState.idx-4)+i;
          const k2 = (progress[key]||{})[ri];
          return `<span class="dot ${ri===flashState.idx?'active':''} ${k2?'known':''}"
                        onclick="jumpWord(${ri})"></span>`;
        }).join("")}
      </div>

      <button class="btn-list-toggle" onclick="toggleWordList('${key}')">
        ${lang==="ar"?"📋 عرض كل الكلمات":"📋 Show All Words"}
      </button>
      <div class="word-list hidden" id="wordList">
        ${words.map((w2,i)=>{
          const k2 = (progress[key]||{})[i];
          return `
            <div class="wl-row ${k2?'known-row':''}" onclick="jumpWord(${i})">
              <span class="wl-num">${i+1}</span>
              <span class="wl-it">${w2.it}</span>
              <span class="wl-ar">${w2.ar}</span>
              <span class="wl-en">${w2.en}</span>
              <span class="wl-check">${k2?'✓':''}</span>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

window.flipCard = function(){
  flashState.flipped = !flashState.flipped;
  renderApp();
};
window.rateWord = function(known){
  markKnown(flashState.topicKey, flashState.idx, known);
  flashState.idx = Math.min(flashState.idx+1, (VOCAB[flashState.topicKey]||[]).length-1);
  flashState.flipped = false;
  renderApp();
};
window.prevWord = function(){
  flashState.idx = Math.max(0, flashState.idx-1);
  flashState.flipped = false;
  renderApp();
};
window.nextWord = function(){
  const len = (VOCAB[flashState.topicKey]||[]).length;
  flashState.idx = Math.min(flashState.idx+1, len-1);
  flashState.flipped = false;
  renderApp();
};
window.jumpWord = function(i){
  flashState.idx = i;
  flashState.flipped = false;
  renderApp();
};
window.toggleWordList = function(key){
  const el = document.getElementById("wordList");
  if(el) el.classList.toggle("hidden");
};

/* ===================== اختبار ===================== */
let quizState = { active:false, questions:[], idx:0, score:0, chosen:null, done:false, topicKey:"all" };

function buildQuiz(topicKey){
  let pool = [];
  if(topicKey==="all"){
    TOPICS.forEach(tp=>{ (VOCAB[tp.key]||[]).forEach((w,i)=>pool.push({...w, topicKey:tp.key, idx:i})); });
  } else {
    (VOCAB[topicKey]||[]).forEach((w,i)=>pool.push({...w, topicKey, idx:i}));
  }
  // خلط
  for(let i=pool.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  const chosen = pool.slice(0,Math.min(15,pool.length));

  return chosen.map(w=>{
    // 3 إجابات خاطئة من نفس القاموس أو مختلفة
    const all = pool.filter(x=>x.it!==w.it);
    const wrongs = [];
    while(wrongs.length<3 && all.length>0){
      const ri = Math.floor(Math.random()*all.length);
      const c = all.splice(ri,1)[0];
      if(!wrongs.find(x=>x.ar===c.ar)) wrongs.push(c);
    }
    const opts = [...wrongs, w];
    for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [opts[i],opts[j]]=[opts[j],opts[i]]; }
    return { word:w, opts, correct:w };
  });
}

function viewQuiz(){
  if(!quizState.active){
    return `
      <div class="quiz-start">
        <h2>${t('quiz_title')}</h2>
        <p>${lang==="ar"?"اختر موضوعاً أو اختبر كل الكلمات":lang==="en"?"Choose a topic or test all words":"Scegli un argomento o testa tutte le parole"}</p>
        <div class="quiz-topic-sel">
          <button class="qtopic ${quizState.topicKey==='all'?'active':''}" onclick="setQuizTopic('all')">
            ${lang==="ar"?"كل الكلمات":"All / Tutte"}
          </button>
          ${TOPICS.map(tp=>`
            <button class="qtopic ${quizState.topicKey===tp.key?'active':''}" onclick="setQuizTopic('${tp.key}')">
              ${tp.icon} ${tp[lang]||tp.ar}
            </button>
          `).join("")}
        </div>
        <button class="btn-primary" onclick="startQuiz()">${t('quiz_btn')} →</button>
      </div>
    `;
  }
  if(quizState.done){
    const pct = Math.round(quizState.score/quizState.questions.length*100);
    return `
      <div class="quiz-result">
        <div class="qr-circle">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" stroke-width="8"/>
            <circle cx="50" cy="50" r="45" fill="none" stroke="${pct>=60?'#22c55e':'#ef4444'}"
              stroke-width="8" stroke-dasharray="${Math.round(2*Math.PI*45*pct/100)} 999"
              stroke-linecap="round" transform="rotate(-90 50 50)"/>
          </svg>
          <div class="qr-num">${pct}%</div>
        </div>
        <h2>${pct>=60?t('quiz_pass'):t('quiz_fail')}</h2>
        <p>${quizState.score} / ${quizState.questions.length}</p>
        <button class="btn-primary" onclick="restartQuiz()">${lang==="ar"?"اختبار جديد":"New Quiz / Nuovo Quiz"}</button>
      </div>
    `;
  }
  const q = quizState.questions[quizState.idx];
  const answered = quizState.chosen !== null;
  return `
    <div class="quiz-page">
      <div class="quiz-header">
        <div class="quiz-idx">${quizState.idx+1}/${quizState.questions.length}</div>
        <div class="quiz-bar"><div class="quiz-fill" style="width:${Math.round(quizState.idx/quizState.questions.length*100)}%"></div></div>
        <div class="quiz-sc">${quizState.score} ✓</div>
      </div>
      <div class="quiz-q">
        <div class="quiz-word">${q.word.it}</div>
        <button class="quiz-speak" onclick="speak('${q.word.it.replace(/'/g,"\\'")}')">🔊</button>
        <div class="quiz-prompt">${lang==="ar"?"ما معنى هذه الكلمة؟":lang==="en"?"What does this word mean?":"Cosa significa questa parola?"}</div>
      </div>
      <div class="quiz-opts">
        ${q.opts.map((opt,i)=>{
          let cls = "qopt";
          if(answered){
            if(opt.it===q.correct.it) cls+=" correct";
            else if(i===quizState.chosen) cls+=" wrong";
          }
          return `<button class="${cls}" onclick="pickAnswer(${i})" ${answered?"disabled":""}>
            <span dir="${lang==='ar'?'rtl':'ltr'}">${lang==="it"?opt.en:lang==="en"?opt.en:opt.ar}</span>
          </button>`;
        }).join("")}
      </div>
      ${answered ? `
        <div class="quiz-fb ${q.opts[quizState.chosen].it===q.correct.it?'fb-ok':'fb-no'}">
          ${q.opts[quizState.chosen].it===q.correct.it ? t('correct') : t('wrong')+' — '+q.correct[lang==='it'?'en':lang==='en'?'en':'ar']}
        </div>
        <button class="btn-primary quiz-next" onclick="nextQuestion()">
          ${quizState.idx<quizState.questions.length-1?t('next')+' →':t('finish')}
        </button>
      ` : ""}
    </div>
  `;
}

window.setQuizTopic = function(k){
  quizState.topicKey = k;
  renderApp();
};
window.startQuiz = function(){
  quizState.questions = buildQuiz(quizState.topicKey);
  quizState.idx = 0; quizState.score = 0; quizState.chosen = null;
  quizState.done = false; quizState.active = true;
  renderApp();
};
window.pickAnswer = function(i){
  if(quizState.chosen!==null) return;
  quizState.chosen = i;
  if(quizState.questions[quizState.idx].opts[i].it === quizState.questions[quizState.idx].correct.it){
    quizState.score++;
  }
  renderApp();
};
window.nextQuestion = function(){
  quizState.idx++;
  if(quizState.idx>=quizState.questions.length){ quizState.done=true; }
  quizState.chosen = null;
  renderApp();
};
window.restartQuiz = function(){
  quizState.active = false; quizState.done = false;
  renderApp();
};

/* ===================== عن الأكاديمية ===================== */
function viewAbout(){
  const email = CONFIG.email || "";
  return `
    <div class="about-page">
      <div class="about-hero">
        <img src="icon-192.png" alt="logo" class="about-logo">
        <h2>Bader Rajif Academy</h2>
        <p class="about-tagline">
          ${lang==="ar"?"أكاديميتك لتعلم الإيطالية والقبول في الجامعات الإيطالية"
          :lang==="en"?"Your Academy for Italian Language & University Admission"
          :"La tua Accademia per l'Italiano e l'Ammissione Universitaria"}
        </p>
      </div>
      <div class="about-cards">
        <div class="about-card">
          <div class="ac-icon">📚</div>
          <h3>${lang==="ar"?"1000+ كلمة":lang==="en"?"1000+ Words":"1000+ Parole"}</h3>
          <p>${lang==="ar"?"مقسمة على 20 موضوع مع أمثلة حقيقية":"Divided into 20 topics with real examples":"Divise in 20 argomenti con esempi reali"}</p>
        </div>
        <div class="about-card">
          <div class="ac-icon">🧪</div>
          <h3>${lang==="ar"?"اختبارات تفاعلية":lang==="en"?"Interactive Quizzes":"Quiz Interattivi"}</h3>
          <p>${lang==="ar"?"تعلم بطريقة ممتعة مع الاختبارات":"Learn the fun way with quizzes":"Impara in modo divertente con i quiz"}</p>
        </div>
        <div class="about-card">
          <div class="ac-icon">🔊</div>
          <h3>${lang==="ar"?"نطق إيطالي":lang==="en"?"Italian Pronunciation":"Pronuncia Italiana"}</h3>
          <p>${lang==="ar"?"استمع إلى نطق كل كلمة بالإيطالية":"Listen to native Italian pronunciation":"Ascolta la pronuncia italiana di ogni parola"}</p>
        </div>
        <div class="about-card">
          <div class="ac-icon">📱</div>
          <h3>${lang==="ar"?"تطبيق مجاني":lang==="en"?"Free App":"App Gratuita"}</h3>
          <p>${lang==="ar"?"ثبّت التطبيق على هاتفك وتعلم في أي مكان":"Install the app on your phone and learn anywhere":"Installa l'app sul tuo telefono e impara ovunque"}</p>
        </div>
      </div>
      ${email ? `
        <div class="about-contact">
          <h3>${t('contact')}</h3>
          <a href="mailto:${email}" class="contact-link">📧 ${email}</a>
        </div>
      ` : ""}
    </div>
  `;
}

/* ===================== Auth Modal ===================== */
function openAuthModal(){
  if(!CONFIG.firebase || !CONFIG.firebase.apiKey){
    alert(t('nofire')); return;
  }
  const m = document.getElementById("modal");
  m.innerHTML = `
    <div class="modal-box">
      <button class="modal-close" onclick="closeModal()">×</button>
      ${currentUser ? `
        <div class="auth-logged">
          <div class="auth-email">${currentUser.email}</div>
          <button class="btn-primary" onclick="doLogout()">${t('logout')}</button>
        </div>
      ` : `
        <h3>${t('login')}</h3>
        <input id="authEmail" type="email" placeholder="${t('email')}" class="auth-input">
        <input id="authPass" type="password" placeholder="${t('password')}" class="auth-input">
        <div class="auth-btns">
          <button class="btn-primary" onclick="doSignin()">${t('signin')}</button>
          <button class="btn-sec" onclick="doSignup()">${t('signup')}</button>
        </div>
        <button class="btn-link" onclick="doReset()">${t('reset')}</button>
        <div id="authMsg" class="auth-msg"></div>
      `}
    </div>
  `;
  m.classList.remove("hidden");
}
window.closeModal = function(){ document.getElementById("modal").classList.add("hidden"); };
window.doLogout = async function(){
  if(fbModule?.signOut) await fbModule.signOut(fbModule.auth);
  closeModal();
};
window.doSignin = async function(){
  const e=document.getElementById("authEmail").value;
  const p=document.getElementById("authPass").value;
  const msg=document.getElementById("authMsg");
  try{ await fbModule.signIn(fbModule.auth,e,p); closeModal(); }
  catch(err){ msg.textContent=err.message; msg.style.color="red"; }
};
window.doSignup = async function(){
  const e=document.getElementById("authEmail").value;
  const p=document.getElementById("authPass").value;
  const msg=document.getElementById("authMsg");
  try{ await fbModule.signUp(fbModule.auth,e,p); closeModal(); }
  catch(err){ msg.textContent=err.message; msg.style.color="red"; }
};
window.doReset = async function(){
  const e=document.getElementById("authEmail").value;
  const msg=document.getElementById("authMsg");
  try{ await fbModule.reset(fbModule.auth,e); msg.textContent="تم الإرسال / Sent"; msg.style.color="green"; }
  catch(err){ msg.textContent=err.message; msg.style.color="red"; }
};

/* ===================== Render ===================== */
function renderApp(){
  const r = getRoute();
  let html = "";
  if(r.page==="home")       html = viewHome();
  else if(r.page==="topics") html = viewTopics();
  else if(r.page==="topic" && r.param) html = viewTopic(r.param);
  else if(r.page==="quiz")  html = viewQuiz();
  else if(r.page==="about") html = viewAbout();
  else                      html = viewHome();

  document.getElementById("app").innerHTML = html;
  renderTopbar();
  renderTabbar();
  document.getElementById("app").scrollTop = 0;
}

window.addEventListener("hashchange", renderApp);
document.addEventListener("DOMContentLoaded", ()=>{
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
  renderApp();
});

})();
