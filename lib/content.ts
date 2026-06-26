/* ============================================================
   lib/content.ts — весь контент сайта (отдельно от логики).
   Менять тексты/кейсы здесь, не трогая компоненты.
   ============================================================ */

export const brand = {
  name: "SLK",
  suffix: "-labs",
  email: "hello@slk-labs.dev",
  telegram: "@SLKLABS",
  base: "BERLIN · REMOTE",
  coords: "N 52.52° · E 13.40°",
  copyright: "SLK-LABS © 2026",
} as const;

export type NavItem = { label: string; href: string };
export type Service = { n: string; title: string; desc: string; tag: string };
export type Case = {
  idx: string;
  title: string;
  sub: string;
  type: string;
  year: string;
  stack: string;
  bg: string;
};

/* ---------- NOCTURNE ---------- */
export const nocturne = {
  nav: [
    { label: "Работы", href: "#work" },
    { label: "Ремесло", href: "#craft" },
  ] as NavItem[],
  cta: { label: "Связаться", href: "#contact" },

  hero: {
    eyebrow: "SLK-LABS",
    eyebrowSub: "Интерактивная веб-инженерия",
    titleTop: "На краю",
    titleAccent: "возможного",
    lead: "Студия интерактивной веб-инженерии. Моушен, 3D и дизайн-системы для продуктов, которые держат внимание — и держат 60 fps на реальных устройствах.",
    primary: { label: "Обсудить проект →", href: "#contact" },
    secondary: { label: "Смотреть работы", href: "#work" },
    stats: [
      { k: "Стек", v: "NEXT · GSAP · THREE", accent: false },
      { k: "Бюджет", v: "60 FPS / WCAG AA", accent: false },
      { k: "База", v: "BERLIN · REMOTE", accent: true },
    ],
    note: "// один источник света",
    readoutLabel: "СВЯЗЕЙ",
  },

  marquee: [
    "МОУШЕН-ДИЗАЙН",
    "WEBGL / THREE.JS",
    "ДИЗАЙН-СИСТЕМЫ",
    "ПЕРФОМАНС-ИНЖЕНЕРИЯ",
    "КИНЕТИЧЕСКАЯ ТИПОГРАФИКА",
  ],

  manifesto: {
    kicker: "01 / Манифест",
    // части: [обычный, акцент-курсив, обычный]
    parts: [
      "Мы строим интерфейсы как кинематограф: ",
      "тишина, масштаб",
      " и один точный источник света. Ничего лишнего в кадре — только движение, которое ведёт взгляд.",
    ],
  },

  craft: {
    kicker: "02 / Ремесло",
    title: "Четыре слоя одной системы",
    lead: "От первой кинетической сцены до прод-кода и бюджета производительности — одной командой, без передачи «через стену».",
    services: [
      { n: "01", title: "Интерактивные сайты", desc: "Лендинги и витрины с моушеном, скроллом и 3D, которые не теряют скорость на телефоне.", tag: "Motion · WebGL" },
      { n: "02", title: "Продуктовый фронтенд", desc: "Дизайн-системы и интерфейсы продуктов — от токенов до продакшн-кода на Next.js.", tag: "Design Sys · Next" },
      { n: "03", title: "3D и моушн", desc: "Three.js-сцены и GSAP-таймлайны как часть смысла, а не декор поверх.", tag: "Three · GSAP" },
      { n: "04", title: "Перфоманс-инженерия", desc: "Core Web Vitals и бюджет анимаций ради честных 60 fps на реальных устройствах.", tag: "Perf · Vitals" },
    ] as Service[],
  },

  work: {
    kicker: "03 / Работы",
    title: "Избранные кадры",
    meta: "2023 — 2025 / 06 ЗАПИСЕЙ",
    cases: [
      { idx: "К-01", title: "Атлас", sub: "интерактивная карта данных", type: "Продукт", year: "2025", stack: "WebGL", bg: "/assets/case-01.jpg" },
      { idx: "К-02", title: "Монолит", sub: "сайт запуска платформы", type: "Лендинг", year: "2025", stack: "GSAP", bg: "/assets/case-02.jpg" },
      { idx: "К-03", title: "Порог", sub: "иммерсивный онбординг", type: "Продукт", year: "2024", stack: "Three.js", bg: "/assets/case-03.jpg" },
      { idx: "К-04", title: "Резонанс", sub: "сайт студии звука", type: "Сайт", year: "2024", stack: "Canvas", bg: "/assets/case-04.jpg" },
      { idx: "К-05", title: "Институт", sub: "дашборд рыночных данных", type: "Продукт", year: "2024", stack: "D3 · WebGL", bg: "/assets/case-05.jpg" },
      { idx: "К-06", title: "Неон", sub: "промо иммерсивного релиза", type: "Лендинг", year: "2023", stack: "Shader", bg: "/assets/case-06.jpg" },
    ] as Case[],
  },

  contact: {
    kicker: "04 / Контакт",
    titleTop: "Идём на ваш",
    titleAccent: "свет",
    footnote: "NOCTURNE EDITION",
    stack: "NEXT · GSAP · THREE · LENIS",
  },
} as const;

/* ---------- LIGHT («приборная» редакция) ---------- */
export const light = {
  nav: [
    { label: "Услуги", href: "#services" },
    { label: "Кейсы", href: "#cases" },
    { label: "Контакт", href: "#contact" },
  ] as NavItem[],

  hero: {
    eyebrow: "SLK-LABS — интерактивная веб-инженерия",
    title: "Интерфейсы, которые двигаются по делу",
    lead: "Студия интерактивной веб-инженерии. Проектируем и собираем быстрые продукты с моушеном, 3D и дизайн-системами — на стеке Next.js, GSAP и Three.js.",
    leadSplit: "Проектируем и собираем быстрые продукты с моушеном, 3D и дизайн-системами — на стеке Next.js, GSAP и Three.js. В покое — монохром, зелёный вспыхивает при отклике.",
    primary: { label: "Обсудить проект →", href: "#contact" },
    secondary: { label: "Смотреть кейсы", href: "#cases" },
    stats: [
      { k: "Стек", v: "NEXT · GSAP · THREE", accent: false },
      { k: "Рендер", v: "60 FPS / БЮДЖЕТ", accent: false },
      { k: "Доступность", v: "WCAG AA / AAA", accent: false },
      { k: "Статус", v: "ОНЛАЙН", accent: true },
    ],
    chips: ["NEXT.JS", "GSAP", "THREE.JS", "LENIS"],
    readoutLabel: "СВЯЗЕЙ",
  },

  services: {
    kicker: "02 / Что мы делаем",
    title: "Четыре слоя одной системы",
    lead: "От первой кинетической сцены до прод-кода и бюджета производительности — без передачи «через стену».",
    items: [
      { n: "01", title: "Интерактивные сайты", desc: "Лендинги и витрины с моушеном, скроллом и 3D, которые не теряют скорость на телефоне.", tag: "Моушен · WebGL · Scroll" },
      { n: "02", title: "Продуктовый фронтенд", desc: "Дизайн-системы и интерфейсы продуктов: от токенов до продакшн-кода на Next.js.", tag: "Design System · Next.js" },
      { n: "03", title: "3D и моушн", desc: "Three.js-сцены, GSAP-таймлайны и кинетическая типографика как часть смысла, а не декор.", tag: "Three.js · GSAP" },
      { n: "04", title: "Перфоманс-инженерия", desc: "Core Web Vitals, бюджет анимаций и плавные 60 fps на реальных устройствах.", tag: "Perf · Core Web Vitals" },
    ] as Service[],
  },

  cases: {
    kicker: "03 / Кейсы",
    title: "Избранные проекты",
    meta: "2024 — 2025 / 04 ЗАПИСИ",
    items: [
      { idx: "К-01", title: "Атлас", sub: "интерактивная карта данных", type: "Продукт", year: "2025", stack: "WebGL", bg: "" },
      { idx: "К-02", title: "Контур", sub: "лендинг запуска платформы", type: "Лендинг", year: "2025", stack: "GSAP", bg: "" },
      { idx: "К-03", title: "Резонанс", sub: "сайт студии звука", type: "Сайт", year: "2024", stack: "Three.js", bg: "" },
      { idx: "К-04", title: "Сетка", sub: "дизайн-система банка", type: "Продукт", year: "2024", stack: "Design Sys", bg: "" },
    ] as Case[],
  },

  contact: {
    kicker: "04 / Контакт",
    titleTop: "Расскажите",
    titleBottom: "о проекте",
    footnote: "ИНТЕРАКТИВНАЯ ВЕБ-ИНЖЕНЕРИЯ",
    stack: "NEXT · TAILWIND · GSAP · LENIS · THREE",
  },
} as const;
