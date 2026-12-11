import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, addDoc, deleteDoc, collection, getDocs, query, orderBy, where, writeBatch, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const UI = {
  en: {
    nav: [["Home","#home"],["About","#about"],["Committees","#committeesSection"],["Activities","#activities"],["Join","#join"]],
    breadcrumb: "Egypt · Mansoura University · Dakahlia",
    statusOpen: "Applications Open",
    statusClosed: "Applications Closed",
    ctaPrimary: "Join FA Model MANSU",
    ctaSecondary: "Explore Committees",
    aboutTag: "Who We Are",
    aboutHeading: "About FA Model MANSU",
    storyHeading: "Our Story",
    committeesTag: "How We Work",
    committeesHeading: "Our Committees",
    committeesSub: "Click any card to flip it and see its focus.",
    flipHint: "Tap to flip ↺",
    activitiesTag: "Season Highlights",
    activitiesHeading: "Model Activities",
    activitiesSub: "Simulations, workshops, and events across the season.",
    allFilter: "All",
    emptyMsg: "No activities of this type yet. Choose another filter.",
    actLockTitle: "Registered Members Only",
    actLockBtn: "Sign in to view activities",
    organizedBy: c => `Organized by ${c}`,
    momentsTag: "Real Moments",
    momentsHeading: "Campus & Community",
    momentsSub: "Click any moment to enlarge.",
    joinTag: "How to Join",
    joinHeading: "Be part of the next generation of food & agriculture leaders",
    joinSub: "Three simple steps to join FA Model MANSU.",
    footerNavTitle: "Platform",
    footerContactTitle: "Location",
    footerSocialTitle: "Connect",
    footerJoinLink: "Join Us",
    signIn: "Sign in",
    signOut: "Sign out",
    roleLabels: { president: "President", head: "Head of", vice: "Vice Head of", member: "Member in" },
    editHeroBtn: "Edit home & status",
    editAboutBtn: "Edit about & footer",
    addCommitteeBtn: "Add committee",
    addActivityBtn: "Add activity",
    addMaterialBtn: "Add material / video",
    materialsBadge: "Committee Members Only",
    materialsHeading: "Committee materials & videos",
    materialsSub: "Resources and recorded sessions for your committee.",
    materialsEmpty: "No materials uploaded for your committee yet.",
    openLink: "Open resource →",
    kindLabels: { video: "Video", link: "Document / Link", note: "Note" },
    editBtn: "Edit",
    deleteBtn: "Delete",
    confirmDeleteBtn: "Click again to delete",
    cancelBtn: "Cancel",
    saveBtn: "Save changes",
    loginTitle: "Sign in",
    loginUserLbl: "Username",
    loginPassLbl: "Password",
    seedMsg: "Firestore has no content yet.",
    seedBtn: "Load starter content",
    toastSignedOut: "Signed out",
    toastSaved: "Saved",
    toastDeleted: "Deleted",
    toastSeeded: "Starter content loaded",
    langBtnText: "عربي",
    langBtnAria: "التبديل إلى العربية",
    typeLabels: { academic: "Academic Committee", hr: "HR Committee", pr: "PR Committee", logistics: "Logistics Committee", marketing: "Marketing Committee", general: "General Activities" }
  },
  ar: {
    nav: [["الرئيسية","#home"],["عن المبادرة","#about"],["اللجان","#committeesSection"],["الأنشطة","#activities"],["انضم إلينا","#join"]],
    breadcrumb: "مصر · جامعة المنصورة · الدقهلية",
    statusOpen: "التقديم مفتوح الآن",
    statusClosed: "التقديم مغلق حالياً",
    ctaPrimary: "انضم إلى FA Model MANSU",
    ctaSecondary: "استكشف اللجان",
    aboutTag: "من نحن",
    aboutHeading: "عن FA Model MANSU",
    storyHeading: "قصتنا ومسيرتنا",
    committeesTag: "كيف نعمل",
    committeesHeading: "لجان الموديل",
    committeesSub: "اضغط على أي بطاقة لقلبها ومعرفة تفاصيل اللجنة.",
    flipHint: "اضغط للقلب ↺",
    activitiesTag: "أبرز الفعاليات",
    activitiesHeading: "أنشطة الموديل",
    activitiesSub: "جلسات المحاكاة وورش العمل والفعاليات خلال الموسم.",
    allFilter: "الكل",
    emptyMsg: "لا توجد أنشطة من هذا النوع بعد. اختر تصنيفاً آخر.",
    actLockTitle: "للمسجلين في الموقع فقط",
    actLockBtn: "تسجيل الدخول لعرض الأنشطة",
    organizedBy: c => `تنظيم ${c}`,
    momentsTag: "لحظات حقيقية",
    momentsHeading: "من فعالياتنا بالجامعة",
    momentsSub: "اضغط على أي بطاقة لتكبيرها.",
    joinTag: "كيف تنضم",
    joinHeading: "كن جزءاً من الجيل القادم لقادة الغذاء والزراعة",
    joinSub: "ثلاث خطوات بسيطة للانضمام إلى FA Model MANSU.",
    footerNavTitle: "الأقسام",
    footerContactTitle: "الموقع",
    footerSocialTitle: "تواصل معنا",
    footerJoinLink: "انضم إلينا",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    roleLabels: { president: "الرئيس", head: "رئيس", vice: "نائب رئيس", member: "عضو في" },
    editHeroBtn: "تعديل الواجهة والحالة",
    editAboutBtn: "تعديل التعريف والفوتر",
    addCommitteeBtn: "إضافة لجنة",
    addActivityBtn: "إضافة نشاط",
    addMaterialBtn: "إضافة محتوى أو فيديو",
    materialsBadge: "خاص بأعضاء اللجنة",
    materialsHeading: "محتوى وفيديوهات اللجنة",
    materialsSub: "الملفات والفيديوهات المرفوعة للجنتك فقط.",
    materialsEmpty: "لا يوجد محتوى مرفوع للجنتك بعد.",
    openLink: "فتح المحتوى ←",
    kindLabels: { video: "فيديو", link: "ملف / رابط", note: "ملاحظة" },
    editBtn: "تعديل",
    deleteBtn: "حذف",
    confirmDeleteBtn: "اضغط مرة أخرى للحذف",
    cancelBtn: "إلغاء",
    saveBtn: "حفظ التغييرات",
    loginTitle: "تسجيل الدخول",
    loginUserLbl: "اسم المستخدم",
    loginPassLbl: "كلمة المرور",
    seedMsg: "قاعدة البيانات فارغة حالياً.",
    seedBtn: "تحميل المحتوى المبدئي",
    toastSignedOut: "تم تسجيل الخروج",
    toastSaved: "تم الحفظ",
    toastDeleted: "تم الحذف",
    toastSeeded: "تم تحميل المحتوى المبدئي",
    langBtnText: "EN",
    langBtnAria: "Switch to English",
    typeLabels: { academic: "أنشطة لجنة الأكاديميك", hr: "أنشطة لجنة الموارد البشرية", pr: "أنشطة لجنة العلاقات العامة", logistics: "أنشطة لجنة اللوجيستيك", marketing: "أنشطة لجنة الماركتينج", general: "أنشطة عامة" }
  }
};

const DEFAULTS = {
  site: {
    applicationsOpen: false,
    name: "FA Model MANSU",
    heroKicker: "Mansoura University’s FAO Simulation",
    heroTitle: "Students at the future’s table for",
    agenda: ["zero hunger.", "food loss and waste.", "climate‑smart farming.", "safe food for all."],
    heroText: "We simulate the Food and Agriculture Organization of the United Nations at Mansoura University—connecting education, scientific research, innovation, and leadership.",
    about: "FA Model MANSU is a student‑led initiative part of the wider FA Model network. Each season, delegates represent member states, debate agenda items, and draft real policy resolutions.",
    pillars: [
      { title: "Research", text: "Delegates study country positions and the science behind each agenda item." },
      { title: "Negotiation", text: "Sessions train public speaking, caucusing, and consensus building." },
      { title: "Policy writing", text: "Every committee drafts resolutions in the FAO’s working format." },
      { title: "Impact", text: "Events and workshops bring food‑system issues to the wider campus." }
    ],
    stats: [
      { value: "5+", label: "Active Committees" },
      { value: "52", label: "Network Models" },
      { value: "9", label: "Countries Connected" },
      { value: "2017", label: "Network Founded" }
    ],
    marquee: ["Agriculture", "Education", "Scientific Research", "Innovation", "Leadership", "Community", "Skills", "Future", "Excellence"],
    story: [
      { year: "2017", title: "Network Launch", text: "FA Model started to empower students in agriculture and food security." },
      { year: "Season 1", title: "Mansoura Chapter", text: "Bringing FAO policy simulation, workshops, and training to Mansoura University." },
      { year: "2026", title: "Growing Impact", text: "Expanding committees, digital learning, and student-led innovation." }
    ],
    moments: [
      { tag: "Simulation", title: "FA Model Cup Rounds", desc: "Delegates presenting country positions and debating FAO resolutions." },
      { tag: "Event", title: "She Grows The Future", desc: "Two-day campus forum celebrating women’s leadership in food and agriculture." },
      { tag: "Workshop", title: "Food Safety & Quality", desc: "Hands-on training on international food standards and career pathways." }
    ],
    joinSteps: [
      { step: "1", title: "Get your account", text: "Receive your committee username and password from HR / Leadership." },
      { step: "2", title: "Choose your committee", text: "Join Academic, HR, Logistics, PR, or Marketing based on your passion." },
      { step: "3", title: "Access & lead", text: "Sign in to watch your committee’s training videos and track season activities." }
    ],
    footerMission: "A student-led FAO simulation at Mansoura University preparing future leaders in food and agriculture.",
    footer: "© 2026 FA Model MANSU. Student initiative.",
    contact: "Dakahlia, Egypt",
    footerUniv: "Mansoura University",
    activityTypes: ["academic", "hr", "pr", "logistics", "marketing", "general"],
    ar: {
      name: "FA Model MANSU",
      heroKicker: "نموذج محاكاة منظمة الفاو — جامعة المنصورة",
      heroTitle: "طلاب على طاولة المستقبل من أجل",
      agenda: ["القضاء على الجوع.", "تقليل هدر الغذاء.", "زراعة ذكية مناخياً.", "غذاء آمن للجميع."],
      heroText: "نحاكي منظمة الأغذية والزراعة للأمم المتحدة (الفاو) بجامعة المنصورة — لنجمع بين التعليم، البحث العلمي، الابتكار، والقيادة الطلابية.",
      about: "FA Model MANSU مبادرة طلابية ضمن شبكة FA Model. في كل موسم، يمثّل المشاركون الدول الأعضاء، ويناقشون بنود الأجندة، ويصيغون مشاريع قرارات حقيقية.",
      pillars: [
        { title: "البحث العلمي", text: "يدرس المندوبون مواقف الدول والأسس العلمية وراء كل بند في الأجندة." },
        { title: "التفاوض", text: "تدرّب الجلسات على الإلقاء، النقاشات الدبلوماسية، وبناء التوافق." },
        { title: "صياغة السياسات", text: "تكتب كل لجنة مشاريع قرارات وفق الأسلوب الرسمي لمنظمة الفاو." },
        { title: "الأثر المجتمعي", text: "فعاليات وورش عمل تنقل قضايا النظم الغذائية إلى المجتمع الجامعي." }
      ],
      stats: [
        { value: "+5", label: "لجان فعّالة" },
        { value: "52", label: "نموذجاً بالشبكة" },
        { value: "9", label: "دول عربية" },
        { value: "2017", label: "تأسيس الشبكة" }
      ],
      marquee: ["الزراعة", "التعليم", "البحث العلمي", "الابتكار", "القيادة", "المجتمع", "المهارات", "المستقبل", "التميز"],
      story: [
        { year: "2017", title: "انطلاق الشبكة", text: "تأسس نموذج الفاو لإعداد جيل قيادي في مجالات الغذاء والزراعة." },
        { year: "الموسم الأول", title: "فرع جامعة المنصورة", text: "نقل تجربة محاكاة الفاو والتدريب العملي وورش العمل لطلاب المنصورة." },
        { year: "2026", title: "أثر متنامٍ", text: "توسيع اللجان، التدريب الرقمي، والمشاريع الطلابية المبتكرة." }
      ],
      moments: [
        { tag: "محاكاة", title: "جولات كأس نموذج الفاو", desc: "المندوبون يعرضون مواقف الدول ويناقشون مشاريع قرارات الفاو." },
        { tag: "فعالية", title: "هي تصنع المستقبل", desc: "فعالية ليومين حول دور المرأة القيادي في مستقبل الغذاء والزراعة." },
        { tag: "ورشة عمل", title: "سلامة الغذاء والجودة", desc: "تدريب عملي على المعايير الدولية لسلامة الغذاء وسوق العمل." }
      ],
      joinSteps: [
        { step: "1", title: "استلم حسابك", text: "احصل على اسم المستخدم وكلمة المرور الخاصة بك من لجنة الموارد البشرية." },
        { step: "2", title: "اختر لجنتك", text: "انضم للأكاديميك أو HR أو اللوجيستيك أو PR أو الماركتينج حسب شغفك." },
        { step: "3", title: "تعلّم وقُد", text: "سجّل دخولك لمشاهدة فيديوهات وملفات لجنتك ومتابعة أنشطة الموسم." }
      ],
      footerMission: "نموذج محاكاة طلابي لمنظمة الفاو بجامعة المنصورة لإعداد قادة المستقبل في الغذاء والزراعة.",
      footer: "© 2026 FA Model MANSU. مبادرة طلابية.",
      contact: "الدقهلية، مصر",
      footerUniv: "جامعة المنصورة"
    }
  },
  committees: [
    { id: "academic", name: "Academic", description: "Builds the agenda, study guides, and delegate training content.", ar: { name: "اللجنة الأكاديمية (AC)", description: "تعد الأجندة، الأدلة العلمية، والمحتوى التدريبي للمندوبين." }, order: 1 },
    { id: "hr", name: "Human Resources", description: "Recruitment, member follow‑up, and team culture.", ar: { name: "الموارد البشرية (HR)", description: "استقطاب الأعضاء، متابعتهم، وبناء بيئة عمل متماسكة." }, order: 2 },
    { id: "logistics", name: "Logistics", description: "Venues, schedules, and everything that keeps sessions running.", ar: { name: "اللوجستيات (LOG)", description: "تنظيم القاعات، الجداول، وكل ما يضمن سير الجلسات بسلاسة." }, order: 3 },
    { id: "pr", name: "Public Relations", description: "Partners, sponsors, and outreach to other universities.", ar: { name: "العلاقات العامة (PR)", description: "التنسيق مع الشركاء والرعاة والتواصل مع الجامعات الأخرى." }, order: 4 },
    { id: "marketing", name: "Marketing", description: "Campaigns, visual identity, and social media outreach.", ar: { name: "الماركتينج (Marketing)", description: "الحملات التسويقية، الهوية البصرية، وإدارة منصات التواصل." }, order: 5 },
    { id: "media", name: "Media", description: "Design, photography, and video production.", ar: { name: "الإعلام (Media)", description: "التصميم، التصوير، وإنتاج الفيديو." }, order: 6 }
  ],
  activities: [
    { type: "academic", committee: "academic", title: "FA Model Cup", date: "Season 1", text: "A competitive simulation season where delegations debate FAO agenda items across rounds.", ar: { title: "كأس نموذج الفاو (FA Model Cup)", date: "الموسم الأول", text: "موسم محاكاة تنافسي تناقش فيه الوفود بنود أجندة الفاو عبر عدة جولات." }, order: 1 },
    { type: "hr", committee: "hr", title: "Member Onboarding & Soft Skills", date: "Phase 1", text: "Orientation, team bonding, and personal development workshops for new members.", ar: { title: "تأهيل الأعضاء والمهارات الشخصية", date: "المرحلة الأولى", text: "ورش تعريفية وبناء الفريق وتطوير المهارات للأعضاء الجدد." }, order: 2 },
    { type: "pr", committee: "pr", title: "Partners & Campus Outreach", date: "Ongoing", text: "Coordinating partnerships, sponsorships, and external collaborations.", ar: { title: "التواصل والشراكات الخارجية", date: "طوال الموسم", text: "تنسيق الشراكات والرعاة والتعاون مع الكيانات والمبادرات الأخرى." }, order: 3 },
    { type: "logistics", committee: "logistics", title: "Opening Ceremony Setup", date: "Season launch", text: "Full venue organization, schedules, and registration flow for the launch day.", ar: { title: "تنظيم حفل الافتتاح", date: "انطلاق الموسم", text: "تجهيز القاعات والجداول وتنظيم استقبال المشاركين في يوم الافتتاح." }, order: 4 },
    { type: "marketing", committee: "marketing", title: "Season Launch Campaign", date: "Media push", text: "Visual branding, reels, and digital campaigns across all social channels.", ar: { title: "حملة إطلاق الموسم", date: "حملة رقمية", text: "الهوية البصرية والمحتوى التسويقي والريلز على منصات التواصل." }, order: 5 },
    { type: "general", committee: "academic", title: "She Grows The Future", date: "Two‑day event", text: "General campus forum celebrating women’s role in shaping food and agriculture.", ar: { title: "هي تصنع المستقبل (She Grows The Future)", date: "فعالية ليومين", text: "فعالية عامة بالجامعة حول دور المرأة في تشكيل مستقبل الغذاء والزراعة." }, order: 6 }
  ]
};

const state = {
  lang: (() => { try { return localStorage.getItem("fam-lang") === "ar" ? "ar" : "en"; } catch { return "en"; } })(),
  site: DEFAULTS.site,
  committees: [],
  activities: [],
  materials: [],
  seeded: true,
  user: null,
  profile: null,
  filter: "All"
};

/* ===== Permissions (mirrors firestore.rules) ===== */
const isPresident = () => state.profile?.role === "president";
const isCommitteeStaff = cid => (state.profile?.role === "head" || state.profile?.role === "vice") && state.profile.committee === cid;
const isAnyStaff = () => isPresident() || state.profile?.role === "head" || state.profile?.role === "vice";
const can = {
  editSite: () => isPresident(),
  manageCommittees: () => isPresident(),
  editCommittee: cid => isPresident() || isCommitteeStaff(cid),
  addActivity: () => isAnyStaff(),
  editActivity: a => isPresident() || isCommitteeStaff(a.committee),
  addMaterial: () => isAnyStaff(),
  editMaterial: m => isPresident() || isCommitteeStaff(m.committee)
};

/* ===== Helpers ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const stamp = () => ({ updatedAt: serverTimestamp(), updatedBy: state.user?.email || "" });
function pickLang(obj, fields) {
  if (!obj) return {};
  if (state.lang === "ar" && obj.ar) {
    const out = { ...obj };
    fields.forEach(f => { if (obj.ar[f] !== undefined) out[f] = obj.ar[f]; });
    return out;
  }
  return obj;
}
function committeeName(id) {
  const c = state.committees.find(x => x.id === id);
  if (!c) return "";
  return state.lang === "ar" && c.ar?.name ? c.ar.name : c.name;
}
function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600); }
function friendlyError(err) {
  if (err?.code === "permission-denied") return state.lang === "ar" ? "ليس لديك صلاحية لتعديل هذا الجزء." : "You don’t have permission to change this.";
  if (err?.code?.startsWith("auth/")) return state.lang === "ar" ? "اسم المستخدم أو كلمة المرور غير صحيحة." : "Username or password is incorrect.";
  return state.lang === "ar" ? "تعذّر الحفظ. تحقق من الاتصال وحاول مجدداً." : "Couldn’t save. Check your connection and try again.";
}
function editButton(label, onClick) {
  const b = document.createElement("button");
  b.className = "edit-btn"; b.type = "button"; b.textContent = label; b.onclick = e => { e.stopPropagation(); onClick(); };
  return b;
}
function fillSlot(name, ...buttons) { document.querySelector(`[data-slot="${name}"]`).replaceChildren(...buttons); }

/* ===== Data loading ===== */
async function loadData() {
  try {
    const [s, c] = await Promise.all([
      getDoc(doc(db, "site", "main")),
      getDocs(query(collection(db, "committees"), orderBy("order")))
    ]);
    state.seeded = s.exists();
    state.site = s.exists() ? { ...DEFAULTS.site, ...s.data() } : DEFAULTS.site;
    state.committees = c.empty ? DEFAULTS.committees : c.docs.map(d => ({ id: d.id, ...d.data() }));

    if (state.user) {
      const aSnap = await getDocs(query(collection(db, "activities"), orderBy("order")));
      state.activities = aSnap.empty && !s.exists()
        ? DEFAULTS.activities.map((x, i) => ({ id: "default-" + i, ...x }))
        : aSnap.docs.map(d => ({ id: d.id, ...d.data() }));
    } else {
      state.activities = [];
    }

    if (state.profile) {
      const mQuery = isPresident()
        ? query(collection(db, "materials"), orderBy("order"))
        : query(collection(db, "materials"), where("committee", "==", state.profile.committee || ""));
      const mSnap = await getDocs(mQuery);
      state.materials = mSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((x, y) => (x.order || 0) - (y.order || 0));
    } else {
      state.materials = [];
    }
  } catch (err) {
    console.error(err);
    if (!state.committees.length) state.committees = DEFAULTS.committees;
  }
  render();
}

async function seedFirestore() {
  const batch = writeBatch(db);
  batch.set(doc(db, "site", "main"), { ...DEFAULTS.site, ...stamp() });
  DEFAULTS.committees.forEach(({ id, ...c }) => batch.set(doc(db, "committees", id), { ...c, ...stamp() }));
  DEFAULTS.activities.forEach(a => batch.set(doc(collection(db, "activities")), { ...a, ...stamp() }));
  await batch.commit();
}

/* ===== Rendering ===== */
let agendaTimer;
function render() {
  const L = state.lang, ui = UI[L];
  const s = pickLang(state.site, ["name", "heroKicker", "heroTitle", "agenda", "heroText", "about", "pillars", "stats", "marquee", "story", "moments", "joinSteps", "footerMission", "footer", "contact", "footerUniv"]);

  document.documentElement.lang = L;
  document.documentElement.dir = L === "ar" ? "rtl" : "ltr";

  const navHtml = ui.nav.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join("");
  $("navLinks").innerHTML = navHtml;
  $("mobileMenu").innerHTML = navHtml;
  $("footerNav").innerHTML = ui.nav.map(([t, h]) => `<li><a href="${h}" class="hover:underline">${esc(t)}</a></li>`).join("");

  $("langBtn").textContent = ui.langBtnText;
  $("langBtn").setAttribute("aria-label", ui.langBtnAria);

  const open = !!state.site.applicationsOpen;
  $("statusDot").className = "status-dot " + (open ? "open" : "closed");
  $("statusText").textContent = open ? ui.statusOpen : ui.statusClosed;
  $("heroBreadcrumb").textContent = ui.breadcrumb;

  document.title = s.name; $("brand").textContent = s.name;
  $("heroKicker").textContent = s.heroKicker;
  $("heroTitle").textContent = s.heroTitle;
  $("heroText").textContent = s.heroText;
  $("ctaPrimary").textContent = ui.ctaPrimary;
  $("ctaSecondary").textContent = ui.ctaSecondary;

  $("statsGrid").innerHTML = (s.stats || []).map(st =>
    `<div class="surface border line rounded-2xl p-5"><div class="text-3xl md:text-4xl font-extrabold" style="color:var(--field)">${esc(st.value)}</div><div class="text-sm muted mt-1 font-semibold">${esc(st.label)}</div></div>`
  ).join("");

  const mqList = s.marquee || DEFAULTS.site.marquee;
  const groupItems = [...mqList, ...mqList].map(m => `<span class="whitespace-nowrap">• ${esc(m)}</span>`).join("");
  $("marqueeTrack").innerHTML = `<div class="marquee-group">${groupItems}</div><div class="marquee-group" aria-hidden="true">${groupItems}</div>`;

  $("aboutTag").textContent = ui.aboutTag;
  $("aboutHeading").textContent = ui.aboutHeading;
  $("aboutText").textContent = s.about;
  $("storyHeading").textContent = ui.storyHeading;
  $("pillars").innerHTML = (s.pillars || []).map(p =>
    `<div class="border-s-4 ps-4" style="border-color:var(--wheat)"><dt class="text-xl font-extrabold">${esc(p.title)}</dt><dd class="muted mt-2 leading-relaxed">${esc(p.text)}</dd></div>`).join("");
  $("timelineGrid").innerHTML = (s.story || []).map(it =>
    `<div class="surface border line rounded-2xl p-6"><span class="tag">${esc(it.year)}</span><h4 class="text-xl font-extrabold mt-2">${esc(it.title)}</h4><p class="muted text-sm mt-2 leading-relaxed">${esc(it.text)}</p></div>`
  ).join("");

  $("committeesTag").textContent = ui.committeesTag;
  $("committeesHeading").textContent = ui.committeesHeading;
  $("committeesSub").textContent = ui.committeesSub;
  $("activitiesTag").textContent = ui.activitiesTag;
  $("activitiesHeading").textContent = ui.activitiesHeading;
  $("activitiesSub").textContent = ui.activitiesSub;
  $("emptyMsg").textContent = ui.emptyMsg;

  $("momentsTag").textContent = ui.momentsTag;
  $("momentsHeading").textContent = ui.momentsHeading;
  $("momentsSub").textContent = ui.momentsSub;
  $("momentsGrid").innerHTML = (s.moments || []).map((m, idx) =>
    `<button type="button" class="moment-card text-start" data-moment="${idx}">
      <div class="h-40 flex items-end p-5 text-white font-extrabold text-xl" style="background:linear-gradient(135deg,var(--field),#2F6D52)">${esc(m.title)}</div>
      <div class="p-5"><span class="tag">${esc(m.tag)}</span><p class="muted text-sm mt-2">${esc(m.desc)}</p></div>
    </button>`
  ).join("");

  $("joinTag").textContent = ui.joinTag;
  $("joinHeading").textContent = ui.joinHeading;
  $("joinSub").textContent = ui.joinSub;
  $("joinSteps").innerHTML = (s.joinSteps || []).map(js =>
    `<div class="surface border line rounded-2xl p-6"><span class="inline-flex w-9 h-9 rounded-full items-center justify-center font-extrabold text-sm" style="background:var(--field);color:var(--bg)">${esc(js.step)}</span><h3 class="text-xl font-extrabold mt-4">${esc(js.title)}</h3><p class="muted mt-2 text-sm leading-relaxed">${esc(js.text)}</p></div>`
  ).join("");

  $("footerMission").textContent = s.footerMission;
  $("footerNavTitle").textContent = ui.footerNavTitle;
  $("footerContactTitle").textContent = ui.footerContactTitle;
  $("footerSocialTitle").textContent = ui.footerSocialTitle;
  $("footerJoinLink").textContent = ui.footerJoinLink;
  $("footerText").textContent = s.footer;
  $("contact").textContent = s.contact;
  $("footerUniv").textContent = s.footerUniv;
  $("seedMsg").textContent = ui.seedMsg;
  $("seedBtn").textContent = ui.seedBtn;

  startAgenda(s.agenda || []);
  renderCommittees();
  renderActivities();
  renderMaterials();
  updateRoleUI();

  fillSlot("editHero", ...(can.editSite() ? [editButton(ui.editHeroBtn, editHero)] : []));
  fillSlot("editAbout", ...(can.editSite() ? [editButton(ui.editAboutBtn, editAbout)] : []));
  fillSlot("addCommittee", ...(can.manageCommittees() ? [editButton(ui.addCommitteeBtn, () => editCommittee())] : []));
  fillSlot("addActivity", ...(can.addActivity() ? [editButton(ui.addActivityBtn, () => editActivity())] : []));
  fillSlot("addMaterial", ...(can.addMaterial() ? [editButton(ui.addMaterialBtn, () => editMaterial())] : []));
  $("seedBar").classList.toggle("hidden", !(isPresident() && !state.seeded));
}

function updateRoleUI() {
  const ui = UI[state.lang], badge = $("roleBadge");
  if (state.profile) {
    const prefix = state.profile.name ? `${state.profile.name}: ` : "";
    const cname = committeeName(state.profile.committee) || state.profile.committee || "";
    const roleText = state.profile.role === "president"
      ? ui.roleLabels.president
      : `${ui.roleLabels[state.profile.role] || state.profile.role} ${cname}`;
    badge.textContent = prefix + roleText;
  }
  badge.classList.toggle("hidden", !state.profile);
  $("authBtn").textContent = state.user ? ui.signOut : ui.signIn;
}

function renderCommittees() {
  const ui = UI[state.lang];
  const wrap = $("committees"); wrap.replaceChildren();
  state.committees.forEach(c => {
    const data = pickLang(c, ["name", "description"]);
    const card = document.createElement("div");
    card.className = "flip-card"; card.tabIndex = 0;
    card.innerHTML = `<div class="flip-inner">
      <div class="flip-face flip-front">
        <div><span class="tag">Committee</span><h3 class="text-2xl font-extrabold mt-2">${esc(data.name)}</h3></div>
        <div class="flex items-center justify-between text-xs muted font-semibold"><span>${esc(ui.flipHint)}</span></div>
      </div>
      <div class="flip-face flip-back">
        <div><h3 class="text-xl font-extrabold">${esc(data.name)}</h3><p class="muted-back text-sm mt-2 leading-relaxed">${esc(data.description)}</p></div>
        <div class="flex items-center justify-between gap-2 slot-back">
          <a href="#join" class="text-xs font-bold underline" onclick="event.stopPropagation()">${esc(ui.ctaPrimary)}</a>
        </div>
      </div>
    </div>`;
    card.onclick = () => card.classList.toggle("flipped");
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("flipped"); } };
    if (can.editCommittee(c.id)) card.querySelector(".slot-back").append(editButton(ui.editBtn, () => editCommittee(c)));
    wrap.append(card);
  });
}

function renderActivities() {
  const L = state.lang, ui = UI[L];
  const signedIn = !!state.user;
  const types = ["All", ...(state.site.activityTypes || DEFAULTS.site.activityTypes)];
  if (!types.includes(state.filter)) state.filter = "All";
  $("filters").innerHTML = types.map(t => `<button class="chip" data-f="${esc(t)}" aria-pressed="${t === state.filter}">${esc(t === "All" ? ui.allFilter : (ui.typeLabels[t] || t))}</button>`).join("");

  $("activitiesLocked").classList.toggle("hidden", signedIn);
  const list = $("activityList"); list.replaceChildren();

  if (!signedIn) {
    const activeLabel = state.filter === "All" ? (L === "ar" ? "الأنشطة" : "activities") : (ui.typeLabels[state.filter] || state.filter);
    $("actLockTitle").textContent = ui.actLockTitle;
    $("actLockDesc").textContent = L === "ar"
      ? `سجّل دخولك بحسابك في FA Model MANSU لعرض ${activeLabel}.`
      : `Sign in with your FA Model MANSU account to view ${activeLabel}.`;
    $("actLockBtn").textContent = ui.actLockBtn;
    $("emptyMsg").classList.add("hidden");
    return;
  }

  let shown = 0;
  state.activities.forEach(a => {
    const data = pickLang(a, ["title", "date", "text"]);
    const el = document.createElement("article");
    const on = state.filter === "All" || a.type === state.filter;
    el.className = "act border-t line py-6" + (on ? "" : " hide");
    el.hidden = !on; el.dataset.type = a.type; if (on) shown++;
    const cname = committeeName(a.committee);
    el.innerHTML = `<div class="flex justify-between gap-4"><span class="tag">${esc(ui.typeLabels[a.type] || a.type)}</span><span class="text-sm muted">${esc(data.date)}</span></div>
      <h3 class="text-2xl font-extrabold mt-2">${esc(data.title)}</h3>
      <p class="muted mt-2 leading-relaxed">${esc(data.text)}</p>
      ${cname ? `<p class="text-sm muted mt-2">${esc(ui.organizedBy(cname))}</p>` : ""}`;
    if (can.editActivity(a) && !String(a.id).startsWith("default-")) el.append(editButton(ui.editBtn, () => editActivity(a)));
    list.append(el);
  });
  $("emptyMsg").classList.toggle("hidden", shown > 0);
}

function renderMaterials() {
  const sec = $("materialsSection");
  if (!state.profile) { sec.classList.add("hidden"); return; }
  sec.classList.remove("hidden");
  const ui = UI[state.lang];
  $("materialsBadge").textContent = ui.materialsBadge;
  $("materialsHeading").textContent = ui.materialsHeading;
  $("materialsSub").textContent = ui.materialsSub;
  $("materialsEmpty").textContent = ui.materialsEmpty;

  const list = $("materialList"); list.replaceChildren();
  state.materials.forEach(m => {
    const el = document.createElement("article");
    el.className = "border line rounded-2xl p-6 flex flex-col justify-between gap-4";
    const cname = committeeName(m.committee);
    const safeUrl = m.url && /^https?:\/\//i.test(m.url) ? m.url : "";
    el.innerHTML = `<div>
      <div class="flex justify-between gap-4 items-center"><span class="tag">${esc(ui.kindLabels[m.kind] || m.kind)}</span>${cname ? `<span class="text-xs muted">${esc(cname)}</span>` : ""}</div>
      <h3 class="text-xl font-extrabold mt-2">${esc(m.title)}</h3>
      <p class="muted mt-2 leading-relaxed">${esc(m.description)}</p>
    </div>
    <div class="flex flex-wrap items-center gap-3">${safeUrl ? `<a href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn-sm">${esc(ui.openLink)}</a>` : ""}</div>`;
    if (can.editMaterial(m)) el.querySelector("div:last-child").append(editButton(ui.editBtn, () => editMaterial(m)));
    list.append(el);
  });
  $("materialsEmpty").classList.toggle("hidden", state.materials.length > 0);
}

$("momentsGrid").addEventListener("click", e => {
  const card = e.target.closest("[data-moment]"); if (!card) return;
  const s = pickLang(state.site, ["moments"]);
  const m = (s.moments || [])[card.dataset.moment];
  if (!m) return;
  $("lbTag").textContent = m.tag;
  $("lbVisual").textContent = m.title;
  $("lbTitle").textContent = m.title;
  $("lbDesc").textContent = m.desc;
  $("lightboxDlg").showModal();
});

$("filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  state.filter = b.dataset.f;
  if (!state.user) {
    renderActivities();
    toast(state.lang === "ar" ? "سجّل دخولك لعرض هذه الأنشطة" : "Sign in to view these activities");
    return;
  }
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  let shown = 0;
  document.querySelectorAll(".act").forEach(el => {
    const on = state.filter === "All" || el.dataset.type === state.filter;
    if (on) { el.hidden = false; shown++; requestAnimationFrame(() => el.classList.remove("hide")); }
    else { el.classList.add("hide"); setTimeout(() => { if (el.classList.contains("hide")) el.hidden = true; }, 300); }
  });
  $("emptyMsg").classList.toggle("hidden", shown > 0);
});

function startAgenda(items) {
  clearInterval(agendaTimer);
  const ag = $("agenda"); let i = 0; ag.textContent = items[0] || "";
  if (items.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  agendaTimer = setInterval(() => {
    ag.classList.add("out");
    setTimeout(() => { i = (i + 1) % items.length; ag.textContent = items[i]; ag.classList.remove("out"); }, 350);
  }, 2600);
}

/* ===== Generic editor dialog ===== */
const editDlg = $("editDlg");
function openEditor({ title, fields, values = {}, onSave, onDelete }) {
  const ui = UI[state.lang];
  $("editTitle").textContent = title;
  $("editErr").classList.add("hidden");
  $("editCancelBtn").textContent = ui.cancelBtn;
  $("saveBtn").textContent = ui.saveBtn;
  $("editFields").innerHTML = fields.map(f => {
    let v = values[f.key] ?? "";
    if (f.type === "lines") v = (v || []).join("\n");
    if (f.type === "pairs") v = (v || []).map(p => `${p.title} | ${p.text}`).join("\n");
    const hint = f.hint ? `<small>${esc(f.hint)}</small>` : "";
    const req = f.optional ? "" : "required";
    if (f.type === "select") return `<label class="fld">${esc(f.label)}<select name="${f.key}" ${f.disabled ? "disabled" : ""}>${f.options.map(([val, txt]) => `<option value="${esc(val)}" ${String(val) === String(v) ? "selected" : ""}>${esc(txt)}</option>`).join("")}</select>${hint}</label>`;
    if (f.type === "text") return `<label class="fld">${esc(f.label)}<input name="${f.key}" value="${esc(v)}" ${req}>${hint}</label>`;
    return `<label class="fld">${esc(f.label)}<textarea name="${f.key}" rows="${f.type === "textarea" ? 4 : 5}" ${req}>${esc(v)}</textarea>${hint}</label>`;
  }).join("");

  const del = $("deleteBtn");
  del.classList.toggle("hidden", !onDelete); del.textContent = ui.deleteBtn; del.dataset.armed = "";
  del.onclick = async () => {
    if (!del.dataset.armed) { del.dataset.armed = "1"; del.textContent = ui.confirmDeleteBtn; return; }
    await run(onDelete, ui.toastDeleted);
  };

  $("editForm").onsubmit = async e => {
    e.preventDefault();
    const form = e.target, data = {};
    fields.forEach(f => {
      let v = form.elements[f.key].value.trim();
      if (f.type === "lines") v = v.split("\n").map(x => x.trim()).filter(Boolean);
      if (f.type === "pairs") v = v.split("\n").filter(l => l.trim()).map(l => { const [t, ...rest] = l.split("|"); return { title: t.trim(), text: rest.join("|").trim() }; });
      data[f.key] = v;
    });
    await run(() => onSave(data), ui.toastSaved);
  };
  editDlg.showModal();
}
async function run(fn, okMsg) {
  const save = $("saveBtn"); save.disabled = true;
  try { await fn(); editDlg.close(); toast(okMsg); await loadData(); }
  catch (err) { console.error(err); const e = $("editErr"); e.textContent = friendlyError(err); e.classList.remove("hidden"); }
  finally { save.disabled = false; }
}

/* ===== Editors ===== */
function editHero() {
  const L = state.lang, vals = { ...pickLang(state.site, ["name", "heroKicker", "heroTitle", "agenda", "heroText"]), applicationsOpen: String(!!state.site.applicationsOpen) };
  openEditor({
    title: UI[L].editHeroBtn,
    values: vals,
    fields: [
      { key: "applicationsOpen", label: L === "ar" ? "حالة التقديم" : "Applications status", type: "select", options: [["true", UI[L].statusOpen], ["false", UI[L].statusClosed]] },
      { key: "heroKicker", label: L === "ar" ? "السطر التمهيدي" : "Line above headline", type: "text" },
      { key: "heroTitle", label: L === "ar" ? "العنوان الرئيسي" : "Headline", type: "text" },
      { key: "agenda", label: L === "ar" ? "عناصر الأجندة المتحركة" : "Rotating agenda items", type: "lines" },
      { key: "heroText", label: L === "ar" ? "الفقرة التعريفية" : "Intro paragraph", type: "textarea" }
    ],
    onSave: d => {
      const open = d.applicationsOpen === "true";
      delete d.applicationsOpen;
      return L === "ar"
        ? updateDoc(doc(db, "site", "main"), { applicationsOpen: open, ar: { ...(state.site.ar || {}), ...d }, ...stamp() })
        : updateDoc(doc(db, "site", "main"), { applicationsOpen: open, ...d, ...stamp() });
    }
  });
}
function editAbout() {
  const L = state.lang, vals = pickLang(state.site, ["about", "pillars", "footer", "contact"]);
  openEditor({
    title: UI[L].editAboutBtn,
    values: vals,
    fields: [
      { key: "about", label: L === "ar" ? "نبذة عن المبادرة" : "About text", type: "textarea" },
      { key: "pillars", label: L === "ar" ? "الركائز" : "Pillars", type: "pairs", hint: L === "ar" ? "سطر لكل ركيزة: العنوان | الوصف" : "One per line: Title | description" },
      { key: "footer", label: L === "ar" ? "نص الفوتر" : "Footer text", type: "text" },
      { key: "contact", label: L === "ar" ? "الموقع" : "Location", type: "text" }
    ],
    onSave: d => L === "ar"
      ? updateDoc(doc(db, "site", "main"), { ar: { ...(state.site.ar || {}), ...d }, ...stamp() })
      : updateDoc(doc(db, "site", "main"), { ...d, ...stamp() })
  });
}
function editCommittee(c) {
  const L = state.lang, isNew = !c, vals = c ? pickLang(c, ["name", "description"]) : {};
  const fields = [{ key: "name", label: L === "ar" ? "اسم اللجنة" : "Committee name", type: "text" }, { key: "description", label: L === "ar" ? "الوصف" : "Description", type: "textarea" }];
  if (isNew) fields.unshift({ key: "id", label: "Committee ID", type: "text" });
  openEditor({
    title: isNew ? UI[L].addCommitteeBtn : `${UI[L].editBtn}: ${vals.name}`,
    values: vals,
    fields,
    onSave: d => {
      if (isNew) return setDoc(doc(db, "committees", d.id.toLowerCase().replace(/\s+/g, "-")), { name: d.name, description: d.description, ar: { name: d.name, description: d.description }, order: Date.now(), ...stamp() });
      return L === "ar"
        ? updateDoc(doc(db, "committees", c.id), { ar: { name: d.name, description: d.description }, ...stamp() })
        : updateDoc(doc(db, "committees", c.id), { name: d.name, description: d.description, ...stamp() });
    },
    onDelete: !isNew && can.manageCommittees() ? () => deleteDoc(doc(db, "committees", c.id)) : null
  });
}
function editActivity(a) {
  const L = state.lang, isNew = !a, ui = UI[L];
  const committeeOptions = (isPresident() ? state.committees : state.committees.filter(c => isCommitteeStaff(c.id))).map(c => [c.id, committeeName(c.id)]);
  const types = state.site.activityTypes || DEFAULTS.site.activityTypes;
  const vals = a ? { ...pickLang(a, ["title", "date", "text"]), type: a.type, committee: a.committee } : { committee: state.profile?.committee, type: types[0] };
  openEditor({
    title: isNew ? ui.addActivityBtn : ui.editBtn,
    values: vals,
    fields: [
      { key: "title", label: L === "ar" ? "العنوان" : "Title", type: "text" },
      { key: "type", label: L === "ar" ? "التصنيف" : "Category", type: "select", options: types.map(t => [t, ui.typeLabels[t] || t]) },
      { key: "date", label: L === "ar" ? "التاريخ" : "Date", type: "text" },
      { key: "committee", label: L === "ar" ? "اللجنة المنظمة" : "Organizing committee", type: "select", options: committeeOptions, disabled: !isPresident() && !isNew },
      { key: "text", label: L === "ar" ? "الوصف" : "Description", type: "textarea" }
    ],
    onSave: d => {
      const comm = !isPresident() ? (isNew ? (d.committee || state.profile.committee) : a.committee) : d.committee;
      if (isNew) return addDoc(collection(db, "activities"), { type: d.type, committee: comm, title: d.title, date: d.date, text: d.text, ar: { title: d.title, date: d.date, text: d.text }, order: Date.now(), ...stamp() });
      return L === "ar"
        ? updateDoc(doc(db, "activities", a.id), { type: d.type, committee: comm, ar: { title: d.title, date: d.date, text: d.text }, ...stamp() })
        : updateDoc(doc(db, "activities", a.id), { type: d.type, committee: comm, title: d.title, date: d.date, text: d.text, ...stamp() });
    },
    onDelete: isNew ? null : () => deleteDoc(doc(db, "activities", a.id))
  });
}
function editMaterial(m) {
  const L = state.lang, isNew = !m, ui = UI[L];
  const committeeOptions = (isPresident() ? state.committees : state.committees.filter(c => isCommitteeStaff(c.id))).map(c => [c.id, committeeName(c.id)]);
  openEditor({
    title: isNew ? ui.addMaterialBtn : ui.editBtn,
    values: m || { committee: state.profile?.committee, kind: "video" },
    fields: [
      { key: "title", label: L === "ar" ? "العنوان" : "Title", type: "text" },
      { key: "kind", label: L === "ar" ? "النوع" : "Type", type: "select", options: Object.entries(ui.kindLabels) },
      { key: "url", label: L === "ar" ? "الرابط (يوتيوب أو Drive)" : "Link (YouTube or Drive)", type: "text", optional: true },
      { key: "committee", label: L === "ar" ? "اللجنة" : "Committee", type: "select", options: committeeOptions, disabled: !isPresident() && !isNew },
      { key: "description", label: L === "ar" ? "الوصف" : "Description", type: "textarea" }
    ],
    onSave: d => {
      const comm = !isPresident() ? (isNew ? (d.committee || state.profile.committee) : m.committee) : d.committee;
      return isNew
        ? addDoc(collection(db, "materials"), { ...d, committee: comm, order: Date.now(), ...stamp() })
        : updateDoc(doc(db, "materials", m.id), { ...d, committee: comm, ...stamp() });
    },
    onDelete: isNew ? null : () => deleteDoc(doc(db, "materials", m.id))
  });
}

/* ===== Auth (Username + Password) ===== */
const loginDlg = $("loginDlg");
$("actLockBtn").onclick = () => $("authBtn").click();
$("authBtn").onclick = () => {
  const ui = UI[state.lang];
  if (state.user) { signOut(auth); toast(ui.toastSignedOut); return; }
  $("loginTitle").textContent = ui.loginTitle;
  $("loginUserLbl").textContent = ui.loginUserLbl;
  $("loginPassLbl").textContent = ui.loginPassLbl;
  $("loginCancelBtn").textContent = ui.cancelBtn;
  $("loginSubmitBtn").textContent = ui.signIn;
  $("loginErr").classList.add("hidden");
  loginDlg.showModal();
};
$("loginForm").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, rawUser = f.username.value.trim().toLowerCase();
  const email = rawUser.includes("@") ? rawUser : `${rawUser}@famodel.local`;
  try { await signInWithEmailAndPassword(auth, email, f.password.value); f.reset(); loginDlg.close(); }
  catch (err) { const m = $("loginErr"); m.textContent = friendlyError(err); m.classList.remove("hidden"); }
};
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());

$("seedBtn").onclick = async () => {
  try { await seedFirestore(); toast(UI[state.lang].toastSeeded); await loadData(); }
  catch (err) { toast(friendlyError(err)); }
};

onAuthStateChanged(auth, async user => {
  state.user = user; state.profile = null;
  if (user) {
    try {
      const p = await getDoc(doc(db, "users", user.uid));
      state.profile = p.exists() ? p.data() : null;
    } catch (err) { console.error(err); }
    if (!state.profile) toast(state.lang === "ar" ? "تم الدخول، لكن لم يُحدد دورك بعد." : "Signed in, but no role is assigned yet.");
  }
  await loadData();
});

/* ===== Scroll-linked Hero Logo & Navbar Logo ===== */
const heroLogoWrap = $("heroLogoWrap");
let scrollTick = false;
function updateHeroLogoOnScroll() {
  scrollTick = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("scrolled");
    return;
  }
  const y = window.scrollY || 0;
  const p = Math.min(1, Math.max(0, y / 180));
  heroLogoWrap.style.opacity = String(1 - p);
  heroLogoWrap.style.transform = `translateY(${-p * 32}px) scale(${1 - p * 0.35})`;
  document.body.classList.toggle("scrolled", p > 0.45);
}
window.addEventListener("scroll", () => {
  if (!scrollTick) { scrollTick = true; requestAnimationFrame(updateHeroLogoOnScroll); }
}, { passive: true });
updateHeroLogoOnScroll();

/* ===== Language toggle with animation ===== */
let langBusy = false;
$("langBtn").onclick = () => {
  if (langBusy) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, btn = $("langBtn"), nextLang = state.lang === "en" ? "ar" : "en";
  if (reduced) { state.lang = nextLang; try { localStorage.setItem("fam-lang", state.lang); } catch {} render(); return; }
  langBusy = true; btn.classList.add("spin"); document.body.classList.add("lang-out");
  setTimeout(() => {
    state.lang = nextLang; try { localStorage.setItem("fam-lang", state.lang); } catch {} render();
    requestAnimationFrame(() => { document.body.classList.remove("lang-out"); btn.classList.remove("spin"); setTimeout(() => { langBusy = false; }, 220); });
  }, 200);
};

/* ===== Mobile menu & theme ===== */
const mb = $("menuBtn"), mm = $("mobileMenu");
mb.onclick = () => { const open = mm.classList.toggle("hidden") === false; mm.classList.toggle("flex", open); mb.setAttribute("aria-expanded", open); };
mm.addEventListener("click", e => { if (e.target.tagName === "A") { mm.classList.add("hidden"); mm.classList.remove("flex"); mb.setAttribute("aria-expanded", false); } });

const root = document.documentElement;
try { const t = localStorage.getItem("fam-theme"); if (t) root.dataset.theme = t; } catch {}
$("themeBtn").onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("fam-theme", root.dataset.theme); } catch {}
};
