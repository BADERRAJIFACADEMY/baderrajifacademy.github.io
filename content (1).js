/* =========================================================
   Bader Rajif Academy — المحتوى (الدروس والأسئلة)
   ---------------------------------------------------------
   كل نص مكتوب بثلاث لغات: ar (عربي) و en (إنجليزي) و it (إيطالي).
   إذا كتبت نصاً عادياً بدون لغات، مثل "x = 6"، فسيظهر كما هو في كل اللغات.

   إضافة سؤال جديد إلى مادة (انسخ هذا وعدّله):
   { q: { ar: "السؤال", en: "Question", it: "Domanda" },
     o: ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
     a: 0,
     e: { ar: "شرح", en: "Explanation", it: "Spiegazione" } },

   a = رقم الإجابة الصحيحة، والعدّ يبدأ من 0 (0 = الخيار الأول).
   ========================================================= */

/* ================= دورة اللغة الإيطالية ================= */

const ITALIAN_COURSE = [

  /* -------- A1 -------- */
  {
    id: "alfabeto", level: "A1", icon: "🔤",
    title: { ar: "الحروف والنطق", en: "Alphabet & pronunciation", it: "Alfabeto e pronuncia" },
    intro: {
      ar: "الإيطالية تُقرأ كما تُكتب تقريباً. انتبه لهذه الحالات الخاصة: C وG تتغيران حسب الحرف الذي بعدهما.",
      en: "Italian is read almost exactly as it is written. Watch these special cases: C and G change sound depending on the next letter.",
      it: "L'italiano si legge quasi come si scrive. Attenzione a questi casi speciali: C e G cambiano suono in base alla lettera che segue."
    },
    rows: [
      ["ciao · cena", { ar: "ci / ce تُنطق «تش»", en: "ci / ce sound like “ch”", it: "ci / ce: suono dolce" }],
      ["casa · chiave", { ar: "ca / chi تُنطق «ك»", en: "ca / chi sound like “k”", it: "ca / chi: suono duro" }],
      ["gelato · giorno", { ar: "ge / gi تُنطق «ج»", en: "ge / gi sound like “j”", it: "ge / gi: suono dolce" }],
      ["gatto · ghiaccio", { ar: "ga / ghi تُنطق «ﮔ» (g مصرية)", en: "ga / ghi sound like “g” in go", it: "ga / ghi: suono duro" }],
      ["gnocchi · bagno", { ar: "gn تُنطق «ني»", en: "gn sounds like “ny”", it: "gn: come in «bagno»" }],
      ["famiglia · figlio", { ar: "gli تُنطق «لي» ناعمة", en: "gli sounds like “lli” in million", it: "gli: come in «figlio»" }],
      ["scuola · scienza", { ar: "sc + a/o/u = «سك»، sc + e/i = «ش»", en: "sca/sco = “sk”, sce/sci = “sh”", it: "sca/sco duro, sce/sci dolce" }]
    ],
    quiz: [
      { q: { ar: "كيف تُنطق «ci» في كلمة ciao؟", en: "How is “ci” pronounced in ciao?", it: "Come si pronuncia «ci» in ciao?" }, o: ["k", "ch / تش", "s", "g"], a: 1 },
      { q: { ar: "أي كلمة تبدأ بصوت «ك»؟", en: "Which word starts with a “k” sound?", it: "Quale parola inizia con un suono duro «k»?" }, o: ["cena", "ciao", "chiave", "cibo"], a: 2 }
    ]
  },

  {
    id: "saluti", level: "A1", icon: "👋",
    title: { ar: "التحية والتعارف", en: "Greetings & introductions", it: "Saluti e presentazioni" },
    intro: {
      ar: "أول جمل تحتاجها عند وصولك إلى إيطاليا. Ciao غير رسمية للأصدقاء، وBuongiorno رسمية.",
      en: "The first phrases you need when you arrive in Italy. Ciao is informal; Buongiorno is formal.",
      it: "Le prime frasi che ti servono appena arrivi in Italia. Ciao è informale, Buongiorno è formale."
    },
    rows: [
      ["Ciao!", { ar: "مرحباً / إلى اللقاء (غير رسمي)", en: "Hi / Bye (informal)", it: "saluto informale" }],
      ["Buongiorno", { ar: "صباح الخير / نهارك سعيد", en: "Good morning / Good day", it: "saluto formale (mattina)" }],
      ["Buonasera", { ar: "مساء الخير", en: "Good evening", it: "saluto formale (sera)" }],
      ["Mi chiamo Bader.", { ar: "اسمي بدر.", en: "My name is Bader.", it: "per presentarsi" }],
      ["Come ti chiami?", { ar: "ما اسمك؟", en: "What's your name?", it: "domanda informale" }],
      ["Piacere!", { ar: "تشرّفت بمعرفتك!", en: "Nice to meet you!", it: "quando conosci qualcuno" }],
      ["Come stai? — Bene, grazie.", { ar: "كيف حالك؟ — بخير، شكراً.", en: "How are you? — Fine, thanks.", it: "domanda e risposta" }],
      ["Di dove sei? — Sono marocchino.", { ar: "من أين أنت؟ — أنا مغربي.", en: "Where are you from? — I'm Moroccan.", it: "provenienza" }],
      ["Arrivederci", { ar: "إلى اللقاء (رسمي)", en: "Goodbye (formal)", it: "saluto formale" }]
    ],
    quiz: [
      { q: { ar: "ماذا تقول لأستاذك في الصباح؟", en: "What do you say to your professor in the morning?", it: "Cosa dici al professore la mattina?" }, o: ["Ciao!", "Buongiorno", "Buonanotte", "Piacere"], a: 1 },
      { q: { ar: "«Come ti chiami?» تعني:", en: "“Come ti chiami?” means:", it: "«Come ti chiami?» serve per chiedere:" }, o: [{ ar: "كيف حالك؟", en: "How are you?", it: "come stai" }, { ar: "ما اسمك؟", en: "What's your name?", it: "il nome" }, { ar: "من أين أنت؟", en: "Where are you from?", it: "la provenienza" }, { ar: "كم عمرك؟", en: "How old are you?", it: "l'età" }], a: 1 }
    ]
  },

  {
    id: "articoli", level: "A1", icon: "📌",
    title: { ar: "أدوات التعريف", en: "Definite articles", it: "Articoli determinativi" },
    intro: {
      ar: "في الإيطالية «الـ» لها عدة أشكال حسب جنس الكلمة (مذكر/مؤنث) وعددها وأول حرف فيها.",
      en: "Italian “the” has several forms, depending on gender, number and the first letter of the word.",
      it: "L'articolo determinativo cambia in base a genere, numero e lettera iniziale della parola."
    },
    rows: [
      ["il libro → i libri", { ar: "مذكر عادي", en: "masculine, most words", it: "maschile, consonante" }],
      ["lo studente → gli studenti", { ar: "مذكر يبدأ بـ s+حرف ساكن، z، gn، ps", en: "masculine before s+consonant, z, gn, ps", it: "maschile davanti a s+cons., z, gn, ps" }],
      ["l'esame → gli esami", { ar: "مذكر يبدأ بحرف متحرك", en: "masculine before a vowel", it: "maschile davanti a vocale" }],
      ["la scuola → le scuole", { ar: "مؤنث", en: "feminine", it: "femminile" }],
      ["l'università → le università", { ar: "مؤنث يبدأ بحرف متحرك", en: "feminine before a vowel", it: "femminile davanti a vocale" }]
    ],
    tip: { ar: "قاعدة سريعة: الكلمات التي تنتهي بـ o غالباً مذكرة، والتي تنتهي بـ a غالباً مؤنثة.", en: "Quick rule: words ending in -o are usually masculine, words ending in -a usually feminine.", it: "Regola veloce: le parole in -o sono di solito maschili, quelle in -a femminili." },
    quiz: [
      { q: { ar: "اختر الأداة الصحيحة: ___ studente", en: "Choose the right article: ___ studente", it: "Scegli l'articolo: ___ studente" }, o: ["il", "lo", "la", "i"], a: 1 },
      { q: { ar: "جمع «la lezione» هو:", en: "The plural of “la lezione” is:", it: "Il plurale di «la lezione» è:" }, o: ["le lezioni", "gli lezioni", "i lezioni", "la lezioni"], a: 0 }
    ]
  },

  {
    id: "essere-avere", level: "A1", icon: "⭐",
    title: { ar: "فعلا essere وavere", en: "The verbs essere & avere", it: "I verbi essere e avere" },
    intro: {
      ar: "أهم فعلين في الإيطالية: essere (يكون) وavere (يملك). ستحتاجهما في كل جملة تقريباً، وفي تكوين الماضي.",
      en: "The two most important verbs: essere (to be) and avere (to have). You need them in almost every sentence and to form the past tense.",
      it: "I due verbi più importanti: essere e avere. Servono quasi in ogni frase e per formare il passato."
    },
    rows: [
      ["io sono · io ho", { ar: "أنا أكون · أنا أملك", en: "I am · I have", it: "1ª persona singolare" }],
      ["tu sei · tu hai", { ar: "أنتَ تكون · أنتَ تملك", en: "you are · you have", it: "2ª persona singolare" }],
      ["lui/lei è · lui/lei ha", { ar: "هو/هي يكون · يملك", en: "he/she is · has", it: "3ª persona singolare" }],
      ["noi siamo · noi abbiamo", { ar: "نحن نكون · نملك", en: "we are · we have", it: "1ª persona plurale" }],
      ["voi siete · voi avete", { ar: "أنتم تكونون · تملكون", en: "you (pl.) are · have", it: "2ª persona plurale" }],
      ["loro sono · loro hanno", { ar: "هم يكونون · يملكون", en: "they are · have", it: "3ª persona plurale" }],
      ["Ho vent'anni.", { ar: "عمري عشرون سنة. (العمر بفعل avere)", en: "I'm twenty. (age uses avere)", it: "l'età si dice con avere" }]
    ],
    quiz: [
      { q: { ar: "أكمل: Noi ___ studenti.", en: "Complete: Noi ___ studenti.", it: "Completa: Noi ___ studenti." }, o: ["siete", "sono", "siamo", "abbiamo"], a: 2 },
      { q: { ar: "أكمل: Lei ___ un libro.", en: "Complete: Lei ___ un libro.", it: "Completa: Lei ___ un libro." }, o: ["ha", "è", "hai", "ho"], a: 0 }
    ]
  },

  {
    id: "presente", level: "A1", icon: "🔁",
    title: { ar: "المضارع للأفعال المنتظمة", en: "Present tense of regular verbs", it: "Presente dei verbi regolari" },
    intro: {
      ar: "الأفعال الإيطالية تنتهي بـ ‎-are أو ‎-ere أو ‎-ire. احذف النهاية وأضف اللاحقة المناسبة للضمير.",
      en: "Italian verbs end in -are, -ere or -ire. Remove the ending and add the right ending for each person.",
      it: "I verbi italiani finiscono in -are, -ere o -ire. Togli la desinenza e aggiungi quella giusta per ogni persona."
    },
    rows: [
      ["parlare: parlo, parli, parla, parliamo, parlate, parlano", { ar: "يتكلّم", en: "to speak", it: "1ª coniugazione (-are)" }],
      ["scrivere: scrivo, scrivi, scrive, scriviamo, scrivete, scrivono", { ar: "يكتب", en: "to write", it: "2ª coniugazione (-ere)" }],
      ["dormire: dormo, dormi, dorme, dormiamo, dormite, dormono", { ar: "ينام", en: "to sleep", it: "3ª coniugazione (-ire)" }],
      ["capire: capisco, capisci, capisce, capiamo, capite, capiscono", { ar: "يفهم (يضيف isc)", en: "to understand (adds -isc-)", it: "-ire con -isc-" }],
      ["Studio ingegneria.", { ar: "أدرس الهندسة.", en: "I study engineering.", it: "esempio" }]
    ],
    quiz: [
      { q: { ar: "أكمل: Io ___ italiano. (parlare)", en: "Complete: Io ___ italiano. (parlare)", it: "Completa: Io ___ italiano. (parlare)" }, o: ["parla", "parlo", "parli", "parlano"], a: 1 },
      { q: { ar: "أكمل: Loro ___ una lettera. (scrivere)", en: "Complete: Loro ___ una lettera. (scrivere)", it: "Completa: Loro ___ una lettera. (scrivere)" }, o: ["scrivono", "scrivete", "scrive", "scriviamo"], a: 0 }
    ]
  },

  /* -------- A2 -------- */
  {
    id: "passato", level: "A2", icon: "⏪",
    title: { ar: "الماضي القريب Passato prossimo", en: "Past tense: passato prossimo", it: "Il passato prossimo" },
    intro: {
      ar: "يتكوّن من فعل مساعد (avere أو essere) + اسم المفعول: ‎-are ← ‎-ato، ‎-ere ← ‎-uto، ‎-ire ← ‎-ito. أفعال الحركة تأخذ essere ويتغير آخرها حسب الجنس.",
      en: "Formed with an auxiliary (avere or essere) + past participle: -are → -ato, -ere → -uto, -ire → -ito. Verbs of movement take essere and agree in gender.",
      it: "Si forma con l'ausiliare (avere o essere) + participio passato: -are → -ato, -ere → -uto, -ire → -ito. I verbi di movimento vogliono essere e concordano."
    },
    rows: [
      ["Ho studiato.", { ar: "درستُ.", en: "I studied.", it: "avere + studiato" }],
      ["Ho mangiato.", { ar: "أكلتُ.", en: "I ate.", it: "avere + mangiato" }],
      ["Ho ricevuto la mail.", { ar: "استلمتُ البريد.", en: "I received the email.", it: "avere + ricevuto" }],
      ["Sono andato / andata.", { ar: "ذهبتُ (مذكر / مؤنث).", en: "I went (m / f).", it: "essere + andato/a" }],
      ["Siamo arrivati ieri.", { ar: "وصلنا أمس.", en: "We arrived yesterday.", it: "essere + arrivati" }],
      ["Ho fatto l'esame.", { ar: "أجريتُ الامتحان. (fare ← fatto شاذ)", en: "I took the exam. (fare → fatto, irregular)", it: "participio irregolare" }]
    ],
    quiz: [
      { q: { ar: "أكمل: Ieri ___ andata all'università.", en: "Complete: Ieri ___ andata all'università.", it: "Completa: Ieri ___ andata all'università." }, o: ["ho", "sono", "hai", "abbiamo"], a: 1 },
      { q: { ar: "اسم المفعول من «finire» هو:", en: "The past participle of “finire” is:", it: "Il participio di «finire» è:" }, o: ["finato", "finuto", "finito", "finsto"], a: 2 }
    ]
  },

  {
    id: "numeri", level: "A2", icon: "🔢",
    title: { ar: "الأرقام والوقت", en: "Numbers & time", it: "Numeri e orari" },
    intro: {
      ar: "ستحتاج الأرقام للمواعيد والأسعار ومواعيد الامتحانات. للسؤال عن الوقت نقول: Che ore sono?",
      en: "You need numbers for appointments, prices and exam dates. To ask the time: Che ore sono?",
      it: "I numeri servono per appuntamenti, prezzi e date d'esame. Per chiedere l'ora: Che ore sono?"
    },
    rows: [
      ["uno, due, tre, quattro, cinque", { ar: "1، 2، 3، 4، 5", en: "1, 2, 3, 4, 5", it: "1–5" }],
      ["sei, sette, otto, nove, dieci", { ar: "6، 7، 8، 9، 10", en: "6, 7, 8, 9, 10", it: "6–10" }],
      ["venti, trenta, cento, mille", { ar: "20، 30، 100، 1000", en: "20, 30, 100, 1000", it: "decine e centinaia" }],
      ["Che ore sono? — Sono le tre.", { ar: "كم الساعة؟ — الساعة الثالثة.", en: "What time is it? — It's three.", it: "chiedere l'ora" }],
      ["È l'una e mezza.", { ar: "الساعة الواحدة والنصف.", en: "It's half past one.", it: "con l'una si usa è" }],
      ["L'esame è alle nove.", { ar: "الامتحان في الساعة التاسعة.", en: "The exam is at nine.", it: "alle + ora" }]
    ],
    quiz: [
      { q: { ar: "«diciotto» تساوي:", en: "“diciotto” equals:", it: "«diciotto» è:" }, o: ["16", "17", "18", "80"], a: 2 },
      { q: { ar: "كيف تسأل عن الوقت؟", en: "How do you ask the time?", it: "Come chiedi l'ora?" }, o: ["Quanti anni hai?", "Che ore sono?", "Come stai?", "Dove sei?"], a: 1 }
    ]
  },

  /* -------- B1 · الحياة الجامعية -------- */
  {
    id: "universita", level: "B1", icon: "🎓",
    title: { ar: "مفردات الجامعة", en: "University vocabulary", it: "Il lessico universitario" },
    intro: {
      ar: "كلمات ستسمعها من أول يوم في الجامعة الإيطالية: في التسجيل والامتحانات والمنح.",
      en: "Words you'll hear from day one at an Italian university: enrolment, exams and scholarships.",
      it: "Parole che sentirai dal primo giorno in un ateneo italiano: iscrizione, esami e borse di studio."
    },
    rows: [
      ["l'ateneo", { ar: "الجامعة (المؤسسة)", en: "the university (institution)", it: "sinonimo di università" }],
      ["il corso di laurea", { ar: "التخصص / البرنامج الدراسي", en: "degree programme", it: "percorso di studi" }],
      ["l'iscrizione / iscriversi", { ar: "التسجيل / يسجّل", en: "enrolment / to enrol", it: "procedura di ammissione" }],
      ["la matricola", { ar: "رقم الطالب / طالب السنة الأولى", en: "student number / first-year student", it: "numero di matricola" }],
      ["i CFU (crediti formativi)", { ar: "الوحدات الدراسية (الساعات المعتمدة)", en: "university credits (ECTS)", it: "crediti" }],
      ["l'appello d'esame", { ar: "موعد / دورة الامتحان", en: "exam session / date", it: "data dell'esame" }],
      ["la segreteria studenti", { ar: "شؤون الطلاب", en: "student office", it: "ufficio amministrativo" }],
      ["la borsa di studio", { ar: "المنحة الدراسية", en: "scholarship", it: "aiuto economico" }],
      ["le tasse universitarie / l'ISEE", { ar: "الرسوم الجامعية / شهادة الدخل", en: "tuition fees / income certificate", it: "contributo e indicatore economico" }],
      ["il permesso di soggiorno", { ar: "تصريح الإقامة", en: "residence permit", it: "documento per stranieri" }]
    ],
    quiz: [
      { q: { ar: "«la borsa di studio» تعني:", en: "“la borsa di studio” means:", it: "«la borsa di studio» è:" }, o: [{ ar: "حقيبة الدراسة", en: "school bag", it: "uno zaino" }, { ar: "المنحة الدراسية", en: "scholarship", it: "un aiuto economico" }, { ar: "المكتبة", en: "library", it: "una biblioteca" }, { ar: "الامتحان", en: "exam", it: "un esame" }], a: 1 },
      { q: { ar: "أين تذهب لحل مشكلة في التسجيل؟", en: "Where do you go to fix an enrolment problem?", it: "Dove vai per un problema con l'iscrizione?" }, o: ["la mensa", "la segreteria studenti", "l'aula", "la biblioteca"], a: 1 }
    ]
  },

  {
    id: "frasi", level: "B1", icon: "💬",
    title: { ar: "جمل مفيدة في الجامعة", en: "Useful phrases at university", it: "Frasi utili all'università" },
    intro: {
      ar: "جمل مهذبة تستعملها مع الأساتذة وشؤون الطلاب. «Vorrei» (أودّ) أكثر أدباً من «Voglio» (أريد).",
      en: "Polite phrases for professors and the student office. “Vorrei” (I would like) is more polite than “Voglio” (I want).",
      it: "Frasi cortesi con professori e segreteria. «Vorrei» è più gentile di «Voglio»."
    },
    rows: [
      ["Vorrei iscrivermi al corso di ingegneria.", { ar: "أودّ التسجيل في تخصص الهندسة.", en: "I'd like to enrol in the engineering programme.", it: "richiesta cortese" }],
      ["Scusi, dove si trova l'aula 5?", { ar: "عفواً، أين توجد القاعة 5؟", en: "Excuse me, where is room 5?", it: "chiedere indicazioni (formale)" }],
      ["Quando è il prossimo appello?", { ar: "متى موعد الامتحان القادم؟", en: "When is the next exam date?", it: "informazioni sugli esami" }],
      ["Può ripetere più lentamente, per favore?", { ar: "هل يمكنك أن تعيد ببطء، من فضلك؟", en: "Could you repeat more slowly, please?", it: "molto utile!" }],
      ["Non ho capito.", { ar: "لم أفهم.", en: "I didn't understand.", it: "quando non capisci" }],
      ["Quali documenti servono?", { ar: "ما الوثائق المطلوبة؟", en: "Which documents are needed?", it: "in segreteria" }],
      ["Gentile Professore, le scrivo per…", { ar: "أستاذي المحترم، أكتب إليك من أجل…", en: "Dear Professor, I'm writing to…", it: "inizio di una mail formale" }]
    ],
    quiz: [
      { q: { ar: "أيّ جملة أكثر أدباً؟", en: "Which sentence is more polite?", it: "Quale frase è più cortese?" }, o: ["Voglio un'informazione.", "Vorrei un'informazione.", "Dammi un'informazione.", "Informazione!"], a: 1 },
      { q: { ar: "«Non ho capito» تعني:", en: "“Non ho capito” means:", it: "«Non ho capito» si usa quando:" }, o: [{ ar: "لم أفهم", en: "I didn't understand", it: "non hai capito" }, { ar: "لا أملك", en: "I don't have", it: "non hai qualcosa" }, { ar: "لم آكل", en: "I didn't eat", it: "non hai mangiato" }, { ar: "لا أعرف", en: "I don't know", it: "non sai" }], a: 0 }
    ]
  }
];

/* ================= مواد امتحان TOLC ================= */

const SUBJECTS = {

  math: {
    icon: "🧮", color: "#2563eb",
    name: { ar: "الرياضيات", en: "Mathematics", it: "Matematica" },
    lessons: [
      {
        title: { ar: "أساسيات الجبر", en: "Algebra basics", it: "Basi di algebra" },
        points: [
          { ar: "ترتيب العمليات: الأقواس ← القوى ← الضرب والقسمة ← الجمع والطرح.", en: "Order of operations: brackets → powers → × ÷ → + −.", it: "Ordine delle operazioni: parentesi → potenze → × ÷ → + −." },
          { ar: "قوى الأساس نفسه: aᵐ · aⁿ = aᵐ⁺ⁿ  و  aᵐ ÷ aⁿ = aᵐ⁻ⁿ.", en: "Same base: aᵐ · aⁿ = aᵐ⁺ⁿ and aᵐ ÷ aⁿ = aᵐ⁻ⁿ.", it: "Stessa base: aᵐ · aⁿ = aᵐ⁺ⁿ e aᵐ : aⁿ = aᵐ⁻ⁿ." },
          { ar: "المعادلة من الدرجة الثانية ax² + bx + c = 0 حلها: x = (−b ± √Δ) / 2a حيث Δ = b² − 4ac.", en: "Quadratic ax² + bx + c = 0: x = (−b ± √Δ) / 2a with Δ = b² − 4ac.", it: "Equazione di 2° grado: x = (−b ± √Δ) / 2a con Δ = b² − 4ac." },
          { ar: "اللوغاريتم: log_a(b) = c يعني aᶜ = b.", en: "Logarithm: log_a(b) = c means aᶜ = b.", it: "Logaritmo: log_a(b) = c significa aᶜ = b." }
        ]
      },
      {
        title: { ar: "الهندسة والدوال", en: "Geometry & functions", it: "Geometria e funzioni" },
        points: [
          { ar: "المستقيم: y = mx + q، حيث m هو الميل.", en: "Line: y = mx + q, where m is the slope.", it: "Retta: y = mx + q, dove m è il coefficiente angolare." },
          { ar: "مساحة الدائرة πr² ومحيطها 2πr.", en: "Circle: area πr², circumference 2πr.", it: "Cerchio: area πr², circonferenza 2πr." },
          { ar: "فيثاغورس: c² = a² + b² في المثلث القائم.", en: "Pythagoras: c² = a² + b² in a right triangle.", it: "Pitagora: c² = a² + b² nel triangolo rettangolo." },
          { ar: "sin²x + cos²x = 1 لأي زاوية x.", en: "sin²x + cos²x = 1 for any angle x.", it: "sin²x + cos²x = 1 per ogni angolo x." }
        ]
      }
    ],
    questions: [
      { q: { ar: "احسب: 5 × (4 + 2) − 8", en: "Calculate: 5 × (4 + 2) − 8", it: "Calcola: 5 × (4 + 2) − 8" }, o: ["22", "30", "18", "24"], a: 0, e: { ar: "القوس أولاً: 6، ثم 5×6=30، ثم 30−8=22.", en: "Brackets first: 6, then 5×6=30, then 30−8=22.", it: "Prima la parentesi: 6, poi 5×6=30, poi 30−8=22." } },
      { q: { ar: "حل المعادلة: 2x + 6 = 18", en: "Solve: 2x + 6 = 18", it: "Risolvi: 2x + 6 = 18" }, o: ["x = 5", "x = 6", "x = 7", "x = 8"], a: 1, e: { ar: "2x = 12 إذن x = 6.", en: "2x = 12, so x = 6.", it: "2x = 12, quindi x = 6." } },
      { q: { ar: "ما قيمة √169 ؟", en: "What is √169?", it: "Quanto vale √169?" }, o: ["11", "12", "13", "14"], a: 2, e: "13 × 13 = 169" },
      { q: { ar: "احسب 25% من 200", en: "What is 25% of 200?", it: "Quanto è il 25% di 200?" }, o: ["25", "40", "50", "60"], a: 2, e: { ar: "25% هي الربع، وربع 200 هو 50.", en: "25% is a quarter; a quarter of 200 is 50.", it: "25% è un quarto; un quarto di 200 è 50." } },
      { q: { ar: "إذا كانت f(x) = 2x + 3، فما قيمة f(4)؟", en: "If f(x) = 2x + 3, what is f(4)?", it: "Se f(x) = 2x + 3, quanto vale f(4)?" }, o: ["8", "10", "11", "12"], a: 2, e: "2·4 + 3 = 11" },
      { q: { ar: "ما قيمة log₁₀(1000)؟", en: "What is log₁₀(1000)?", it: "Quanto vale log₁₀(1000)?" }, o: ["2", "3", "10", "100"], a: 1, e: "10³ = 1000" },
      { q: { ar: "ما ناتج 2³ × 2² ؟", en: "What is 2³ × 2²?", it: "Quanto fa 2³ × 2²?" }, o: ["2⁵", "2⁶", "4⁵", "2¹"], a: 0, e: { ar: "نجمع الأسس: 3 + 2 = 5.", en: "Add the exponents: 3 + 2 = 5.", it: "Si sommano gli esponenti: 3 + 2 = 5." } },
      { q: { ar: "ميل المستقيم y = −3x + 7 هو:", en: "The slope of y = −3x + 7 is:", it: "Il coefficiente angolare di y = −3x + 7 è:" }, o: ["7", "3", "−3", "−7"], a: 2, e: "y = mx + q → m = −3" },
      { q: { ar: "حلول المعادلة x² − 9 = 0 هي:", en: "The solutions of x² − 9 = 0 are:", it: "Le soluzioni di x² − 9 = 0 sono:" }, o: ["x = 3", "x = ±3", "x = 9", "∅"], a: 1, e: "x² = 9 → x = ±3" },
      { q: { ar: "مساحة دائرة نصف قطرها 3 هي:", en: "The area of a circle with radius 3 is:", it: "L'area di un cerchio di raggio 3 è:" }, o: ["6π", "9π", "3π", "12π"], a: 1, e: "πr² = 9π" }
    ]
  },

  physics: {
    icon: "⚛️", color: "#7c3aed",
    name: { ar: "الفيزياء", en: "Physics", it: "Fisica" },
    lessons: [
      {
        title: { ar: "الحركة والقوى", en: "Motion & forces", it: "Moto e forze" },
        points: [
          { ar: "السرعة v = d / t، والتسارع a = Δv / Δt.", en: "Speed v = d / t; acceleration a = Δv / Δt.", it: "Velocità v = d / t; accelerazione a = Δv / Δt." },
          { ar: "قانون نيوتن الثاني: F = m · a، ووحدة القوة النيوتن (N).", en: "Newton's second law: F = m · a; force is measured in newtons (N).", it: "Seconda legge di Newton: F = m · a; la forza si misura in newton (N)." },
          { ar: "الوزن P = m · g حيث g ≈ 9.8 m/s².", en: "Weight P = m · g with g ≈ 9.8 m/s².", it: "Peso P = m · g con g ≈ 9,8 m/s²." }
        ]
      },
      {
        title: { ar: "الطاقة والكهرباء", en: "Energy & electricity", it: "Energia ed elettricità" },
        points: [
          { ar: "الطاقة الحركية ½·m·v²، وطاقة الوضع m·g·h، وتقاسان بالجول (J).", en: "Kinetic energy ½·m·v², potential energy m·g·h, both in joules (J).", it: "Energia cinetica ½·m·v², potenziale m·g·h, in joule (J)." },
          { ar: "القدرة P = W / t وتقاس بالواط (W).", en: "Power P = W / t, measured in watts (W).", it: "Potenza P = L / t, in watt (W)." },
          { ar: "قانون أوم: V = R · I.", en: "Ohm's law: V = R · I.", it: "Legge di Ohm: V = R · I." }
        ]
      }
    ],
    questions: [
      { q: { ar: "ما وحدة قياس القوة في النظام الدولي؟", en: "What is the SI unit of force?", it: "Qual è l'unità di misura della forza nel SI?" }, o: ["Joule", "Newton", "Watt", "Volt"], a: 1, e: "1 N = 1 kg·m/s²" },
      { q: { ar: "العلاقة الصحيحة بين السرعة والمسافة والزمن:", en: "The correct relation between speed, distance and time:", it: "La relazione corretta tra velocità, distanza e tempo:" }, o: ["v = d / t", "v = d × t", "v = t / d", "v = d + t"], a: 0 },
      { q: { ar: "قانون نيوتن الثاني هو:", en: "Newton's second law is:", it: "La seconda legge di Newton è:" }, o: ["F = m / a", "F = m · a", "F = m + a", "F = a / m"], a: 1 },
      { q: { ar: "ما وحدة قياس الطاقة؟", en: "What is the unit of energy?", it: "Qual è l'unità di misura dell'energia?" }, o: ["Watt", "Pascal", "Joule", "Ampere"], a: 2 },
      { q: { ar: "تسارع الجاذبية على سطح الأرض تقريباً:", en: "Gravitational acceleration on Earth is about:", it: "L'accelerazione di gravità sulla Terra è circa:" }, o: ["1 m/s²", "9.8 m/s²", "98 m/s²", "0.98 m/s²"], a: 1 },
      { q: { ar: "القدرة تساوي:", en: "Power equals:", it: "La potenza è uguale a:" }, o: [{ ar: "الشغل × الزمن", en: "work × time", it: "lavoro × tempo" }, { ar: "الشغل ÷ الزمن", en: "work ÷ time", it: "lavoro ÷ tempo" }, { ar: "القوة × الكتلة", en: "force × mass", it: "forza × massa" }, { ar: "الطاقة ÷ الكتلة", en: "energy ÷ mass", it: "energia ÷ massa" }], a: 1, e: "P = W / t" },
      { q: { ar: "إذا كان V = 12 V و R = 4 Ω فإن I يساوي:", en: "If V = 12 V and R = 4 Ω, then I equals:", it: "Se V = 12 V e R = 4 Ω, allora I vale:" }, o: ["3 A", "48 A", "8 A", "16 A"], a: 0, e: "I = V / R = 12 / 4 = 3 A" },
      { q: { ar: "الطاقة الحركية لجسم تساوي:", en: "The kinetic energy of a body is:", it: "L'energia cinetica di un corpo è:" }, o: ["m·g·h", "½·m·v²", "m·v", "F·t"], a: 1 }
    ]
  },

  chemistry: {
    icon: "🧪", color: "#059669",
    name: { ar: "الكيمياء", en: "Chemistry", it: "Chimica" },
    lessons: [
      {
        title: { ar: "الذرة والجدول الدوري", en: "Atoms & the periodic table", it: "Atomo e tavola periodica" },
        points: [
          { ar: "الذرة: بروتونات (+) ونيوترونات (متعادلة) في النواة، وإلكترونات (−) حولها.", en: "Atom: protons (+) and neutrons (neutral) in the nucleus, electrons (−) around it.", it: "Atomo: protoni (+) e neutroni nel nucleo, elettroni (−) intorno." },
          { ar: "العدد الذري Z = عدد البروتونات.", en: "Atomic number Z = number of protons.", it: "Numero atomico Z = numero di protoni." },
          { ar: "مول واحد يحتوي على 6.02 × 10²³ جسيماً (عدد أفوغادرو).", en: "One mole contains 6.02 × 10²³ particles (Avogadro's number).", it: "Una mole contiene 6,02 × 10²³ particelle (numero di Avogadro)." }
        ]
      },
      {
        title: { ar: "الروابط والأحماض", en: "Bonds & acids", it: "Legami e acidi" },
        points: [
          { ar: "الرابطة الأيونية بين فلز ولا فلز (مثل NaCl)، والتساهمية بين لا فلزين (مثل H₂O).", en: "Ionic bond: metal + non-metal (NaCl); covalent bond: two non-metals (H₂O).", it: "Legame ionico: metallo + non metallo (NaCl); covalente: due non metalli (H₂O)." },
          { ar: "pH أقل من 7 حمضي، 7 متعادل، أكبر من 7 قاعدي.", en: "pH below 7 is acidic, 7 neutral, above 7 basic.", it: "pH minore di 7 acido, 7 neutro, maggiore di 7 basico." }
        ]
      }
    ],
    questions: [
      { q: { ar: "ما الرمز الكيميائي للأكسجين؟", en: "What is the chemical symbol for oxygen?", it: "Qual è il simbolo chimico dell'ossigeno?" }, o: ["O", "H", "C", "N"], a: 0 },
      { q: { ar: "ما العدد الذري للهيدروجين؟", en: "What is the atomic number of hydrogen?", it: "Qual è il numero atomico dell'idrogeno?" }, o: ["2", "1", "8", "6"], a: 1 },
      { q: { ar: "الرمز الكيميائي للصوديوم هو:", en: "The chemical symbol for sodium is:", it: "Il simbolo chimico del sodio è:" }, o: ["S", "So", "Na", "Sd"], a: 2, e: { ar: "من الاسم اللاتيني Natrium.", en: "From the Latin name Natrium.", it: "Dal latino Natrium." } },
      { q: { ar: "محلول قيمة pH له تساوي 3 يكون:", en: "A solution with pH 3 is:", it: "Una soluzione con pH 3 è:" }, o: [{ ar: "حمضياً", en: "acidic", it: "acida" }, { ar: "قاعدياً", en: "basic", it: "basica" }, { ar: "متعادلاً", en: "neutral", it: "neutra" }, { ar: "ملحياً", en: "saline", it: "salina" }], a: 0 },
      { q: { ar: "صيغة الماء الكيميائية هي:", en: "The chemical formula of water is:", it: "La formula chimica dell'acqua è:" }, o: ["HO₂", "H₂O", "H₂O₂", "OH"], a: 1 },
      { q: { ar: "الجسيمات ذات الشحنة السالبة في الذرة هي:", en: "The negatively charged particles in an atom are:", it: "Le particelle con carica negativa nell'atomo sono:" }, o: [{ ar: "البروتونات", en: "protons", it: "i protoni" }, { ar: "النيوترونات", en: "neutrons", it: "i neutroni" }, { ar: "الإلكترونات", en: "electrons", it: "gli elettroni" }, { ar: "النوى", en: "nuclei", it: "i nuclei" }], a: 2 },
      { q: { ar: "عدد أفوغادرو يساوي تقريباً:", en: "Avogadro's number is about:", it: "Il numero di Avogadro è circa:" }, o: ["6.02 × 10²³", "3 × 10⁸", "9.8", "1.6 × 10⁻¹⁹"], a: 0 },
      { q: { ar: "الرابطة في جزيء NaCl هي رابطة:", en: "The bond in NaCl is:", it: "Il legame in NaCl è:" }, o: [{ ar: "تساهمية", en: "covalent", it: "covalente" }, { ar: "أيونية", en: "ionic", it: "ionico" }, { ar: "فلزية", en: "metallic", it: "metallico" }, { ar: "هيدروجينية", en: "hydrogen", it: "a idrogeno" }], a: 1 }
    ]
  },

  biology: {
    icon: "🧬", color: "#db2777",
    name: { ar: "البيولوجيا", en: "Biology", it: "Biologia" },
    lessons: [
      {
        title: { ar: "الخلية", en: "The cell", it: "La cellula" },
        points: [
          { ar: "الخلية هي الوحدة الأساسية للحياة.", en: "The cell is the basic unit of life.", it: "La cellula è l'unità fondamentale della vita." },
          { ar: "الميتوكوندريا تنتج الطاقة (ATP)، والريبوسومات تصنع البروتينات.", en: "Mitochondria produce energy (ATP); ribosomes make proteins.", it: "I mitocondri producono energia (ATP), i ribosomi le proteine." },
          { ar: "البلاستيدات الخضراء (في النبات فقط) تقوم بالبناء الضوئي.", en: "Chloroplasts (plants only) carry out photosynthesis.", it: "I cloroplasti (solo nelle piante) svolgono la fotosintesi." }
        ]
      },
      {
        title: { ar: "الوراثة", en: "Genetics", it: "Genetica" },
        points: [
          { ar: "قواعد DNA: A، T، C، G. وفي RNA يحل U محل T.", en: "DNA bases: A, T, C, G. In RNA, U replaces T.", it: "Basi del DNA: A, T, C, G. Nell'RNA la U sostituisce la T." },
          { ar: "الخلية البشرية الجسدية فيها 46 كروموسوماً (23 زوجاً).", en: "A human body cell has 46 chromosomes (23 pairs).", it: "Una cellula somatica umana ha 46 cromosomi (23 coppie)." },
          { ar: "الانقسام المتساوي (Mitosi) يعطي خليتين متطابقتين، والمنصّف (Meiosi) يعطي الأمشاج.", en: "Mitosis gives two identical cells; meiosis produces gametes.", it: "La mitosi dà due cellule identiche, la meiosi produce i gameti." }
        ]
      }
    ],
    questions: [
      { q: { ar: "ما الوحدة الأساسية للحياة؟", en: "What is the basic unit of life?", it: "Qual è l'unità fondamentale della vita?" }, o: [{ ar: "النسيج", en: "tissue", it: "il tessuto" }, { ar: "العضو", en: "organ", it: "l'organo" }, { ar: "الخلية", en: "cell", it: "la cellula" }, { ar: "الجهاز", en: "system", it: "l'apparato" }], a: 2 },
      { q: { ar: "العضية المسؤولة أساساً عن إنتاج الطاقة:", en: "The organelle mainly responsible for energy production:", it: "L'organulo che produce energia:" }, o: [{ ar: "النواة", en: "nucleus", it: "il nucleo" }, { ar: "الميتوكوندريا", en: "mitochondrion", it: "il mitocondrio" }, { ar: "الريبوسوم", en: "ribosome", it: "il ribosoma" }, { ar: "الغشاء", en: "membrane", it: "la membrana" }], a: 1 },
      { q: { ar: "أين تتم عملية البناء الضوئي؟", en: "Where does photosynthesis take place?", it: "Dove avviene la fotosintesi?" }, o: [{ ar: "الميتوكوندريا", en: "mitochondria", it: "nei mitocondri" }, { ar: "البلاستيدات الخضراء", en: "chloroplasts", it: "nei cloroplasti" }, { ar: "جهاز غولجي", en: "Golgi apparatus", it: "nell'apparato di Golgi" }, { ar: "الفجوة", en: "vacuole", it: "nel vacuolo" }], a: 1 },
      { q: { ar: "كم عدد الكروموسومات في الخلية البشرية الجسدية؟", en: "How many chromosomes are in a human body cell?", it: "Quanti cromosomi ha una cellula somatica umana?" }, o: ["23", "44", "46", "48"], a: 2 },
      { q: { ar: "القواعد النيتروجينية في DNA هي:", en: "The nitrogenous bases in DNA are:", it: "Le basi azotate del DNA sono:" }, o: ["A, T, C, G", "A, U, C, G", "A, T, U, G", "T, U, C, G"], a: 0 },
      { q: { ar: "العضية المسؤولة عن تصنيع البروتينات:", en: "The organelle that makes proteins:", it: "L'organulo che sintetizza le proteine:" }, o: [{ ar: "الليزوزوم", en: "lysosome", it: "il lisosoma" }, { ar: "الريبوسوم", en: "ribosome", it: "il ribosoma" }, { ar: "النواة", en: "nucleus", it: "il nucleo" }, { ar: "الجدار الخلوي", en: "cell wall", it: "la parete cellulare" }], a: 1 },
      { q: { ar: "الانقسام الذي ينتج الأمشاج هو:", en: "The division that produces gametes is:", it: "La divisione che produce i gameti è:" }, o: ["Mitosi", "Meiosi", { ar: "الانشطار الثنائي", en: "binary fission", it: "scissione binaria" }, { ar: "التبرعم", en: "budding", it: "gemmazione" }], a: 1 },
      { q: { ar: "خلايا الدم التي تنقل الأكسجين:", en: "The blood cells that carry oxygen:", it: "Le cellule del sangue che trasportano ossigeno:" }, o: [{ ar: "الكريات البيضاء", en: "white blood cells", it: "i globuli bianchi" }, { ar: "الصفائح الدموية", en: "platelets", it: "le piastrine" }, { ar: "الكريات الحمراء", en: "red blood cells", it: "i globuli rossi" }, { ar: "البلازما", en: "plasma", it: "il plasma" }], a: 2 }
    ]
  },

  logic: {
    icon: "🧠", color: "#ea580c",
    name: { ar: "المنطق", en: "Logic", it: "Logica" },
    lessons: [
      {
        title: { ar: "المتتاليات والاستنتاج", en: "Sequences & deduction", it: "Successioni e deduzione" },
        points: [
          { ar: "في المتتاليات ابحث عن الفرق بين الأعداد أو النسبة بينها.", en: "In sequences, look at the differences or the ratio between terms.", it: "Nelle successioni guarda le differenze o il rapporto tra i termini." },
          { ar: "إذا كان كل A هو B وكل B هو C، فإن كل A هو C.", en: "If every A is B and every B is C, then every A is C.", it: "Se ogni A è B e ogni B è C, allora ogni A è C." },
          { ar: "نفي «كل X هو Y» هو «بعض X ليس Y»، وليس «لا X هو Y».", en: "The negation of “all X are Y” is “some X are not Y”, not “no X is Y”.", it: "La negazione di «tutti gli X sono Y» è «qualche X non è Y»." }
        ]
      }
    ],
    questions: [
      { q: { ar: "أكمل السلسلة: 2، 4، 8، 16، ...", en: "Complete: 2, 4, 8, 16, ...", it: "Completa: 2, 4, 8, 16, ..." }, o: ["20", "24", "30", "32"], a: 3, e: { ar: "كل عدد ضعف الذي قبله.", en: "Each number doubles.", it: "Ogni numero raddoppia." } },
      { q: { ar: "إذا كان كل A هو B، وكل B هو C، فهل كل A هو C؟", en: "If every A is B and every B is C, is every A a C?", it: "Se ogni A è B e ogni B è C, ogni A è C?" }, o: [{ ar: "نعم", en: "Yes", it: "Sì" }, { ar: "لا", en: "No", it: "No" }, { ar: "أحياناً", en: "Sometimes", it: "A volte" }, { ar: "لا توجد معلومات", en: "Not enough information", it: "Dati insufficienti" }], a: 0 },
      { q: { ar: "أكمل السلسلة: 1، 1، 2، 3، 5، 8، ...", en: "Complete: 1, 1, 2, 3, 5, 8, ...", it: "Completa: 1, 1, 2, 3, 5, 8, ..." }, o: ["11", "12", "13", "15"], a: 2, e: { ar: "فيبوناتشي: كل عدد مجموع العددين قبله.", en: "Fibonacci: each number is the sum of the two before.", it: "Fibonacci: ogni numero è la somma dei due precedenti." } },
      { q: { ar: "أكمل السلسلة: 3، 6، 11، 18، ...", en: "Complete: 3, 6, 11, 18, ...", it: "Completa: 3, 6, 11, 18, ..." }, o: ["25", "27", "29", "24"], a: 1, e: { ar: "الفروق 3، 5، 7، ثم 9: 18 + 9 = 27.", en: "Differences 3, 5, 7, then 9: 18 + 9 = 27.", it: "Differenze 3, 5, 7, poi 9: 18 + 9 = 27." } },
      { q: { ar: "نفي العبارة «كل الطلاب نجحوا» هو:", en: "The negation of “all students passed” is:", it: "La negazione di «tutti gli studenti hanno superato l'esame» è:" }, o: [{ ar: "لا أحد نجح", en: "No one passed", it: "Nessuno l'ha superato" }, { ar: "بعض الطلاب لم ينجحوا", en: "Some students did not pass", it: "Qualche studente non l'ha superato" }, { ar: "كل الطلاب رسبوا", en: "All students failed", it: "Tutti sono stati bocciati" }, { ar: "بعض الطلاب نجحوا", en: "Some students passed", it: "Qualche studente l'ha superato" }], a: 1 },
      { q: { ar: "إذا كان اليوم الثلاثاء، فما اليوم بعد 10 أيام؟", en: "If today is Tuesday, what day is it in 10 days?", it: "Se oggi è martedì, che giorno sarà tra 10 giorni?" }, o: [{ ar: "الخميس", en: "Thursday", it: "Giovedì" }, { ar: "الجمعة", en: "Friday", it: "Venerdì" }, { ar: "الأربعاء", en: "Wednesday", it: "Mercoledì" }, { ar: "السبت", en: "Saturday", it: "Sabato" }], a: 1, e: { ar: "10 = 7 + 3، وثلاثة أيام بعد الثلاثاء هي الجمعة.", en: "10 = 7 + 3; three days after Tuesday is Friday.", it: "10 = 7 + 3; tre giorni dopo martedì è venerdì." } },
      { q: { ar: "قطار يسير بسرعة 60 km/h. كم يقطع في 2.5 ساعة؟", en: "A train travels at 60 km/h. How far does it go in 2.5 hours?", it: "Un treno viaggia a 60 km/h. Quanta strada fa in 2,5 ore?" }, o: ["120 km", "150 km", "140 km", "160 km"], a: 1 }
    ]
  }
};
