/* Personal portfolio — Vanilla JS
   - Theme switching (CSS variables via html[data-theme])
   - Language switching (RU/EN/UZ) via data-i18n
   - Scroll reveal animations via IntersectionObserver
   - Mobile sidebar (burger + backdrop)
*/

const STORAGE_KEYS = {
  theme: "sb_theme",
  lang: "sb_lang",
};

const LANGS = ["ru", "en", "uz"];

const I18N = {
  ru: {
    "sidebar.tagline":
      "Арбитражник. Telegram-разработчик. Работаю с системами, а не с догадками.",
    "sidebar.hint": "Фокус: контроль, система, предсказуемость.",
    "controls.language": "Язык",
    "controls.theme": "Тема",
    "themes.darkBlue": "Dark Blue",
    "themes.pureBlack": "Pure Black",
    "themes.neon": "Neon Mode",
    "nav.home": "Главная",
    "nav.projects": "Проекты",
    "nav.about": "Обо мне",
    "nav.interests": "Интересы",
    "nav.contacts": "Контакты",
    "metrics.experience": "Опыт",
    "metrics.years": "года",
    "metrics.projects": "Проекты",
    "metrics.activity": "Активность",
    "metrics.high": "высокая",
    "hero.eyebrow": "Personal brand",
    "hero.title": "Мир вам.",
    "hero.subtitle": "Системный подход к арбитражу и Telegram-инструментам.",
    "hero.cta": "Смотреть проекты",
    "hero.cta2": "Контакты",
    "hero.featuredDesc":
      "Автоматизированный сервис для предоставления SMM-услуг. Высокая скорость, стабильность и масштабируемость.",
    "hero.open": "Открыть",
    "hero.metaLine": "Telegram • Infra • Stable",
    "about.title": "О себе",
    "about.subtitle": "Минимум слов. Максимум структуры.",
    "about.card1Title": "Кто я",
    "about.b1": "Подросток с практическим опытом.",
    "about.b2": "Специализация: арбитраж и Telegram.",
    "about.b3": "Сильная сторона: аналитика и язык (RU).",
    "about.b4": "Подход: эффективность, а не хаос.",
    "about.card2Title": "Принцип",
    "about.principle":
      "Я строю Telegram-инфраструктуру и рабочие процессы так, чтобы результат был повторяемым. Метрики, контроль, автоматизация, логика.",
    "about.kpi1": "стабильность",
    "about.kpi2": "контроль",
    "about.kpi3": "аналитика",
    "projects.title": "Проекты",
    "projects.subtitle": "Системы, которые работают. Без перегруза.",
    "projects.p1":
      "Автоматизированный сервис SMM: заказ → выполнение → выдача результата.",
    "projects.open": "Открыть",
    "projects.p2Title": "Продажа Telegram Premium и Stars",
    "projects.p2":
      "Витрина + обработка заявок + контроль статусов. Упор на скорость и аккуратность.",
    "projects.contact": "Связаться",
    "projects.p3Title": "Язык-интерфейс",
    "projects.p3":
      "Стилизованный язык-интерфейс Telegram. Развлекательный формат, по желанию.",
    "projects.view": "Посмотреть",
    "projects.notice": "Уведомление",
    "disc.title": "Уведомление и отказ от ответственности",
    "disc.date": "Актуально с: 8 ноября 2025",
    "disc.p1":
      "Контент (включая стилизованные элементы интерфейса) носит развлекательный/юмористический характер и не предназначен для унижения, клеветы или причинения вреда пользователям и третьим лицам.",
    "disc.p2":
      "Использование/загрузка/просмотр означает добровольное согласие с данным уведомлением и понимание развлекательного характера материалов.",
    "disc.p3":
      "Автор не несёт ответственности за последствия использования, а также за субъективные реакции третьих лиц и любые прямые/косвенные убытки, связанные с применением материалов.",
    "disc.p4":
      "Автор заявляет о соблюдении действующего законодательства и правил платформы Telegram.",
    "interests.title": "Интересы",
    "interests.subtitle": "Атмосфера, давление, мышление.",
    "interests.i1": "Ужасы",
    "interests.i1d": "Тишина важнее скримеров.",
    "interests.i2": "Психологические ужасы",
    "interests.i2d": "Сюжет как давление.",
    "interests.i3": "Фокус на атмосфере",
    "interests.i3d": "Внимание к деталям.",
    "minimal.title": "Вдохновение",
    "minimal.text": "Есть вещи, которые не требуют объяснений.",
    "contacts.title": "Контакты",
    "contacts.subtitle": "Быстро. По делу. Через Telegram.",
    "contacts.tgDesc": "Напиши — отвечу и уточню задачу.",
    "contacts.note": "(@NeoLumiere09)",
    "contacts.links": "Внешние ссылки",
    "contacts.l1": "Проекты",
    "contacts.l2": "Обо мне",
    "footer.text":
      "Все проекты соответствуют правилам платформ и действующему законодательству.",
  },
  en: {
    "sidebar.tagline":
      "Arbitrage. Telegram developer. I work with systems, not guesses.",
    "sidebar.hint": "Focus: control, system, predictability.",
    "controls.language": "Language",
    "controls.theme": "Theme",
    "themes.darkBlue": "Dark Blue",
    "themes.pureBlack": "Pure Black",
    "themes.neon": "Neon Mode",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.interests": "Interests",
    "nav.contacts": "Contacts",
    "metrics.experience": "Experience",
    "metrics.years": "years",
    "metrics.projects": "Projects",
    "metrics.activity": "Activity",
    "metrics.high": "high",
    "hero.eyebrow": "Personal brand",
    "hero.title": "Hello.",
    "hero.subtitle": "A system-first approach to arbitrage and Telegram tools.",
    "hero.cta": "View projects",
    "hero.cta2": "Contacts",
    "hero.featuredDesc":
      "Automated SMM service delivery. High speed, stability, and scalability.",
    "hero.open": "Open",
    "hero.metaLine": "Telegram • Infra • Stable",
    "about.title": "About",
    "about.subtitle": "Less text. More structure.",
    "about.card1Title": "Who I am",
    "about.b1": "A teen with real-world practice.",
    "about.b2": "Specialization: arbitrage & Telegram.",
    "about.b3": "Strength: analytics and RU language.",
    "about.b4": "Approach: efficiency, not chaos.",
    "about.card2Title": "Principle",
    "about.principle":
      "I build Telegram infrastructure and workflows so results are repeatable. Metrics, control, automation, logic.",
    "about.kpi1": "stability",
    "about.kpi2": "control",
    "about.kpi3": "analytics",
    "projects.title": "Projects",
    "projects.subtitle": "Systems that run. No overload.",
    "projects.p1": "Automated SMM flow: order → execution → delivery.",
    "projects.open": "Open",
    "projects.p2Title": "Telegram Premium & Stars sales",
    "projects.p2":
      "Showcase + request handling + status control. Focus on speed and accuracy.",
    "projects.contact": "Contact",
    "projects.p3Title": "Language UI",
    "projects.p3": "A stylized Telegram language pack. Optional, entertainment format.",
    "projects.view": "View",
    "projects.notice": "Notice",
    "disc.title": "Notice & Disclaimer",
    "disc.date": "Effective from: Nov 8, 2025",
    "disc.p1":
      "The content (including stylized interface elements) is made for entertainment/humor and is not intended to defame, humiliate, or harm users or third parties.",
    "disc.p2":
      "Any use/download/viewing of the content means voluntary acceptance of this notice and understanding of its entertainment nature.",
    "disc.p3":
      "The author is not responsible for outcomes of use, subjective reactions of third parties, or any direct/indirect damages related to using the materials.",
    "disc.p4":
      "The author states compliance with applicable laws and Telegram platform rules.",
    "interests.title": "Interests",
    "interests.subtitle": "Atmosphere, pressure, thinking.",
    "interests.i1": "Horror",
    "interests.i1d": "Silence beats jump scares.",
    "interests.i2": "Psychological horror",
    "interests.i2d": "Plot as pressure.",
    "interests.i3": "Atmosphere focus",
    "interests.i3d": "Detail awareness.",
    "minimal.title": "Inspiration",
    "minimal.text": "Some things don't need explanations.",
    "contacts.title": "Contacts",
    "contacts.subtitle": "Fast. On point. Via Telegram.",
    "contacts.tgDesc": "Message me — I'll reply and clarify the task.",
    "contacts.note": "(@NeoLumiere09)",
    "contacts.links": "External links",
    "contacts.l1": "Projects",
    "contacts.l2": "About",
    "footer.text":
      "All projects comply with platform rules and applicable laws.",
  },
  uz: {
    "sidebar.tagline":
      "Arbitraj. Telegram dasturchi. Taxmin emas — tizim bilan ishlayman.",
    "sidebar.hint": "Fokus: nazorat, tizim, bashorat qilinuvchanlik.",
    "controls.language": "Til",
    "controls.theme": "Mavzu",
    "themes.darkBlue": "Dark Blue",
    "themes.pureBlack": "Pure Black",
    "themes.neon": "Neon Mode",
    "nav.home": "Bosh sahifa",
    "nav.projects": "Loyihalar",
    "nav.about": "Men haqimda",
    "nav.interests": "Qiziqishlar",
    "nav.contacts": "Kontaktlar",
    "metrics.experience": "Tajriba",
    "metrics.years": "yil",
    "metrics.projects": "Loyihalar",
    "metrics.activity": "Faollik",
    "metrics.high": "yuqori",
    "hero.eyebrow": "Personal brand",
    "hero.title": "Assalomu alaykum.",
    "hero.subtitle": "Arbitraj va Telegram instrumentlariga tizimli yondashuv.",
    "hero.cta": "Loyihalarni ko‘rish",
    "hero.cta2": "Kontaktlar",
    "hero.featuredDesc":
      "SMM xizmatlarini avtomatlashtirilgan taqdim etish. Tezlik, barqarorlik va masshtablilik.",
    "hero.open": "Ochish",
    "hero.metaLine": "Telegram • Infra • Stable",
    "about.title": "Men haqimda",
    "about.subtitle": "Kam matn. Ko‘p struktura.",
    "about.card1Title": "Men kimman",
    "about.b1": "Amaliy tajribaga ega o‘smir.",
    "about.b2": "Yo‘nalish: arbitraj va Telegram.",
    "about.b3": "Kuchli tomon: analitika va RU til.",
    "about.b4": "Yondashuv: samaradorlik, tartibsizlik emas.",
    "about.card2Title": "Tamoyil",
    "about.principle":
      "Telegram infratuzilma va jarayonlarni natija takrorlanadigan bo‘lishi uchun quraman. Metrika, nazorat, avtomatlashtirish, mantiq.",
    "about.kpi1": "barqarorlik",
    "about.kpi2": "nazorat",
    "about.kpi3": "analitika",
    "projects.title": "Loyihalar",
    "projects.subtitle": "Ishlaydigan tizimlar. Ortiqcha yuk yo‘q.",
    "projects.p1": "SMM oqimi: buyurtma → bajarish → natija.",
    "projects.open": "Ochish",
    "projects.p2Title": "Telegram Premium va Stars savdosi",
    "projects.p2":
      "Vitrina + so‘rovlar + status nazorati. Tezlik va aniqlikka urg‘u.",
    "projects.contact": "Bog‘lanish",
    "projects.p3Title": "Til-interfeys",
    "projects.p3": "Telegram uchun stilizatsiyalangan til-interfeys. Ixtiyoriy, ko‘ngilochar format.",
    "projects.view": "Ko‘rish",
    "projects.notice": "Bildirishnoma",
    "disc.title": "Bildirishnoma va mas’uliyatdan voz kechish",
    "disc.date": "Amalda: 2025-yil 8-noyabrdan",
    "disc.p1":
      "Kontent (jumladan stilizatsiyalangan interfeys elementlari) ko‘ngilochar/hazil maqsadida yaratilgan bo‘lib, foydalanuvchilar yoki uchinchi shaxslarni kamsitish, tuhmat qilish yoki zarar yetkazish uchun mo‘ljallanmagan.",
    "disc.p2":
      "Foydalanish/yuklab olish/ko‘rish ushbu bildirishnomani ixtiyoriy qabul qilish va kontentning ko‘ngilochar xususiyatini tushunishni anglatadi.",
    "disc.p3":
      "Muallif foydalanish oqibatlari, uchinchi shaxslarning subyektiv reaksiyalari hamda materiallardan foydalanish bilan bog‘liq har qanday to‘g‘ridan-to‘g‘ri/bilvosita zararlar uchun mas’ul emas.",
    "disc.p4":
      "Muallif amaldagi qonunchilik va Telegram platformasi qoidalariga rioya qilinishini bildiradi.",
    "interests.title": "Qiziqishlar",
    "interests.subtitle": "Atmosfera, bosim, fikrlash.",
    "interests.i1": "Qo‘rqinchli",
    "interests.i1d": "Jimlik ko‘proq ishlaydi.",
    "interests.i2": "Psixologik qo‘rqinchli",
    "interests.i2d": "Syujet bosim beradi.",
    "interests.i3": "Atmosferaga fokus",
    "interests.i3d": "Detallarga e’tibor.",
    "minimal.title": "Ilhom",
    "minimal.text": "Ba’zi narsalar izoh talab qilmaydi.",
    "contacts.title": "Kontaktlar",
    "contacts.subtitle": "Tez. Aniq. Telegram orqali.",
    "contacts.tgDesc": "Yozing — javob beraman va vazifani aniqlayman.",
    "contacts.note": "(@NeoLumiere09)",
    "contacts.links": "Tashqi havolalar",
    "contacts.l1": "Loyihalar",
    "contacts.l2": "Men haqimda",
    "footer.text":
      "Barcha loyihalar platforma qoidalari va amaldagi qonunchilikka mos.",
  },
};

function qs(sel, root = document) {
  return root.querySelector(sel);
}

function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function clampLang(lang) {
  return LANGS.includes(lang) ? lang : "ru";
}

function setLang(lang) {
  const safe = clampLang(lang);
  document.documentElement.lang = safe;
  localStorage.setItem(STORAGE_KEYS.lang, safe);

  qsa("[data-lang]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === safe);
  });

  qsa("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const value = I18N?.[safe]?.[key];
    if (typeof value === "string") el.textContent = value;
  });
}

function setTheme(theme) {
  const safe = ["dark-blue", "pure-black", "neon"].includes(theme)
    ? theme
    : "dark-blue";
  document.documentElement.dataset.theme = safe;
  localStorage.setItem(STORAGE_KEYS.theme, safe);
}

function initNavHighlight() {
  const links = qsa("[data-nav]");
  const sections = links
    .map((a) => qs(a.getAttribute("href")))
    .filter(Boolean);

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = `#${visible.target.id}`;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: [0.12, 0.25, 0.5] }
  );

  sections.forEach((s) => io.observe(s));
}

function initReveal() {
  const nodes = qsa("[data-reveal]");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((n) => io.observe(n));
}

function initMobileSidebar() {
  const sidebar = qs(".sidebar");
  const burger = qs("[data-burger]");
  const backdrop = qs("[data-backdrop]");
  if (!sidebar || !burger || !backdrop) return;

  const setOpen = (open) => {
    sidebar.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };

  burger.addEventListener("click", () => setOpen(!sidebar.classList.contains("is-open")));
  backdrop.addEventListener("click", () => setOpen(false));

  qsa(".nav__link").forEach((a) => {
    a.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 860px)").matches) setOpen(false);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

function initSmoothScroll() {
  qsa('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href.length < 2) return;
      const target = qs(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  });
}

function initControls() {
  const themeSelect = qs("[data-theme-select]");
  if (themeSelect) {
    themeSelect.addEventListener("change", () => setTheme(themeSelect.value));
  }

  qsa("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang || "ru"));
  });

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark-blue";
  setTheme(savedTheme);
  if (themeSelect) themeSelect.value = savedTheme;

  const stored = localStorage.getItem(STORAGE_KEYS.lang);
  const fallback = (navigator.language || "")
    .toLowerCase()
    .startsWith("en")
    ? "en"
    : "ru";
  const savedLang = stored ? stored : fallback;
  setLang(savedLang);
}

document.addEventListener("DOMContentLoaded", () => {
  initControls();
  initReveal();
  initNavHighlight();
  initMobileSidebar();
  initSmoothScroll();
});


