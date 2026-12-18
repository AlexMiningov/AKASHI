export type DirectionId = "business" | "space" | "personal" | "partnership";

export type FormatId =
  | "shake"
  | "energy-checkup"
  | "diagnostic"
  | "architecture"
  | "mentorship"
  | "partnership";

export interface DirectionService {
  title: string;
  description: string;
}

export interface DirectionItem {
  id: Exclude<DirectionId, "partnership">;
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  audience: string;
  lead: string;
  services: DirectionService[];
  ctaLabel: string;
}

export interface FormatPrice {
  amount: string;
  detail: string;
}

export interface FormatItem {
  id: FormatId;
  index: string;
  title: string;
  category: string;
  duration: string;
  recommended?: boolean;
  prices?: FormatPrice[];
  essence: string;
  audience: string;
}

export interface ResultItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface ConfidentialityPillar {
  index: string;
  title: string;
  description: string;
}

export const SITE_META = {
  brandName: "Андрей Акаши",
  shortMark: "А · А",
  roles: [
    "Архитектор систем и пространств",
    "Стратег",
    "Проводник смыслов",
  ],
  tagline:
    "Помогаю увидеть суть, убрать лишнее и превратить смелую идею в устойчивую реальность",
  heroSubtitle:
    "Работаю с собственниками бизнеса, создателями пространств на земле и лидерами в периоде перемен — в роли внешнего навигатора, без шаблонов и лишней суеты.",
  keyPrinciple:
    "Я не подменяю собой команду и не занимаюсь микроменеджментом. Я вхожу в проект как навигатор: нахожу точку дисбаланса, выстраиваю архитектуру решения и задаю точный вектор, который экономит месяцы работы и ресурсы.",
  contacts: {
    telegramHandle: "@Andrey_akashi",
    telegramUrl: "https://t.me/Andrey_akashi",
    phoneByDisplay: "+375 44 774-44-41",
    phoneByHref: "tel:+375447744441",
    phoneRuDisplay: "+7 991 121-14-44",
    phoneRuHref: "tel:+79911211444",
  },
} as const;

export const SITE_URL = "https://systems-navigator.apps.grok.bot";

export const FIRST_CONTACT_TEXT = "Здравствуйте. Хочу написать лично.";

export function telegramWithText(text: string = FIRST_CONTACT_TEXT) {
  return `${SITE_META.contacts.telegramUrl}?text=${encodeURIComponent(text)}`;
}

export const USDT_TRC20 = {
  network: "Tron",
  token: "USDT",
  standard: "TRC-20",
  address: "TDsz2iomzwyrGZWXHfZDY89vosmkkYTdRj",
} as const;

export const SHAKE = {
  kicker: "Сейчас это актуально",
  title: "Встряска и возврат в настоящее — без иллюзий и политеса",
  body: "Вы привыкли действовать, но сейчас застряли в паузе и прошлых победах. Пора сбросить старые паттерны и пойти за новыми результатами — не из «надо», а в согласии со своими желаниями. За одну сессию убираю туман и возвращаю в движение.",
  price: "100 USDT",
  priceDetail: "разовая сессия",
  cta: "Напишите лично",
} as const;

export const NAV_LINKS = [
  { label: "Подход", href: "#approach" },
  { label: "Направления", href: "#directions" },
  { label: "Форматы", href: "#formats" },
  { label: "Конфиденциальность", href: "#confidentiality" },
  { label: "Контакты", href: "#contact" },
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Глубокий анализ задачи",
    description:
      "Без шаблонов и лишней суеты сканирую систему целиком — нахожу реальную «точку перекоса», а не борюсь с её последствиями.",
  },
  {
    index: "02",
    title: "Точечное, выверенное решение",
    description:
      "Отсекаю тупиковые ветки и шум, собираю логичную архитектуру и возвращаю проекту или ситуации управляемость и баланс.",
  },
  {
    index: "03",
    title: "Понятный вектор движения",
    description:
      "Вы выходите с ясным маршрутом из 3–5 конкретных шагов и опорой на собственные сильные стороны.",
  },
];

export const ROLE_BOUNDARIES = {
  inScope: [
    "Взгляд «с высоты» и диагностика скрытых системных перекосов",
    "Архитектура концепции, структуры проекта или пространства",
    "Бесконфликтная калибровка партнёрских переговоров",
    "Честное «зеркало» и опора в точке личного или делового перехода",
  ],
  outOfScope: [
    "Не подменяю собой операционного директора и не заменяю вашу команду",
    "Не занимаюсь микроменеджментом и рутинным контролем исполнителей",
    "Не работаю по шаблонным бизнес-скриптам и искусственным «универсальным методикам»",
    "Не обещаю мгновенных чудес вместо трезвой, выверенной архитектуры",
  ],
} as const;

export const DIRECTIONS: DirectionItem[] = [
  {
    id: "business",
    index: "01",
    shortTitle: "Бизнес и проекты",
    title: "Бизнес и проекты: Архитектура и стратегия",
    subtitle: "От хаоса задач — к прозрачной системе и горизонту на 1–5 лет",
    audience:
      "Для собственников, основателей проектов и команд, которым нужен взгляд «с высоты» и выход из операционного тупика.",
    lead: "Разбираю хаос задач на понятные шаги. Помогаю увидеть перспективу на годы вперёд, выстроить логику проекта и найти нестандартный выход из тупика.",
    services: [
      {
        title: "Аудит и пересборка бизнес-системы",
        description:
          "Диагностика текущих процессов, выявление «узких горлышек» и скрытых перекосов. Перевод хаоса задач в прозрачную, логичную структуру.",
      },
      {
        title: "Стратегическое моделирование будущего",
        description:
          "Формирование видения проекта на 1–5 лет вперёд, поиск нестандартных, опережающих рынок решений и концепций.",
      },
      {
        title: "Антикризисная калибровка и переговоры",
        description:
          "Подключение в сложных или тупиковых ситуациях. Бесконфликтное разрешение противоречий между партнёрами, возвращение диалога в поле здравого смысла.",
      },
      {
        title: "Запуск проектов с нуля (от идеи до реализации)",
        description:
          "Упаковка смелой концепции в понятный пошаговый план действий без лишней суеты.",
      },
    ],
    ctaLabel: "Обсудить задачу по бизнесу",
  },
  {
    id: "space",
    index: "02",
    shortTitle: "Пространство и земля",
    title: "Пространство и земля: Материализация и концепции",
    subtitle: "От замысла на участке — к живому, выверенному пространству",
    audience:
      "Для тех, кто создаёт жилые усадьбы, ретрит-центры, оздоровительные или творческие пространства на природе.",
    lead: "Соединяю концепцию с реальностью: от проектирования гармоничных жилых и ретрит-пространств на природе до запуска авторских центров с нуля.",
    services: [
      {
        title: "Концептуальное проектирование пространств",
        description:
          "Разработка целостной идеи и геометрии объекта (дома, усадьбы, центра практик), гармонично вписанного в природный ландшафт.",
      },
      {
        title: "Соединение эстетики и инженерии",
        description:
          "Контроль баланса между красотой, экологичностью («живой этикой» пространства) и практической функциональностью.",
      },
      {
        title: "Навигация в строительстве и запуске объектов",
        description:
          "Выстраивание последовательности этапов стройки и инфраструктуры, чтобы избежать типичных ошибок и перерасхода сил.",
      },
    ],
    ctaLabel: "Обсудить концепцию пространства",
  },
  {
    id: "personal",
    index: "03",
    shortTitle: "Личность и наставничество",
    title: "Личность и наставничество: Точка опоры и переходы",
    subtitle: "От работы «на износ» — к ясности, ритму и истинным целям",
    audience:
      "Для предпринимателей, лидеров и людей в периоде серьёзных жизненных или профессиональных перемен.",
    lead: "Выступаю точным «зеркалом» в периоды перемен. Помогаю пройти внутренний кризис, отделить свои истинные цели от навязанных и обрести твёрдую опору на принципах живой этики.",
    services: [
      {
        title: "Индивидуальная стратегическая сессия («Зеркало»)",
        description:
          "Глубокое сканирование текущей жизненной или рабочей ситуации. Помощь в отделении истинных целей от навязанных и поиске точки выхода из кризиса.",
      },
      {
        title: "Сопровождение в периодах трансформации",
        description:
          "Бережная и честная менторская поддержка при смене вектора деятельности, масштабировании или пересборке жизненных смыслов.",
      },
      {
        title: "Практики возвращения к внутренней опоре",
        description:
          "Работа с состоянием, фокусом внимания и энергетическим ресурсом через дыхание, медитацию и восстановление естественного ритма (выход из режима «работы на износ»).",
      },
    ],
    ctaLabel: "Запросить личную калибровку",
  },
];

export const FORMATS: FormatItem[] = [
  {
    id: "shake",
    index: "",
    title: SHAKE.title,
    category: SHAKE.priceDetail,
    duration: SHAKE.priceDetail,
    prices: [{ amount: SHAKE.price, detail: SHAKE.priceDetail }],
    essence: SHAKE.body,
    audience: "",
  },
  {
    id: "energy-checkup",
    index: "",
    title: "Энерго check-up",
    category: "по фото в полный рост",
    duration: "по фото в полный рост",
    prices: [{ amount: "50 USDT", detail: "по фото в полный рост" }],
    essence:
      "Сканирование всего тела по фото в полный рост. Вы получаете состояние чакр и энергополя, энергосостояние внутренних органов.",
    audience: "",
  },
  {
    id: "diagnostic",
    index: "01",
    title: "Точечная диагностика",
    category: "Разовая сессия",
    duration: "1,5–2 часа",
    recommended: true,
    prices: [
      { amount: "150 USDT", detail: "«Зеркало», 1,5 часа" },
      { amount: "250 USDT", detail: "бизнес или пространство, 2 часа" },
    ],
    essence:
      "Глубокий разбор конкретной задачи, проекта или тупиковой ситуации.",
    audience:
      "Когда нужно быстро увидеть суть проблемы, получить нестандартное решение и точный вектор действий.",
  },
  {
    id: "architecture",
    index: "02",
    title: "Архитектурная сессия",
    category: "Проектирование",
    duration: "2–4 встречи",
    prices: [
      { amount: "500 USDT", detail: "консультация" },
      { amount: "от 2000 USDT", detail: "сопровождение" },
    ],
    essence:
      "Серия встреч с последовательной проработкой концепции, структуры проекта или пространства.",
    audience:
      "На старте нового проекта, при масштабировании бизнеса или планировании застройки участка / авторского центра.",
  },
  {
    id: "mentorship",
    index: "03",
    title: "Стратегическое менторство",
    category: "Сопровождение",
    duration: "4 и более раз в месяц",
    prices: [{ amount: "от 1000 USDT", detail: "4 и более раз в месяц" }],
    essence:
      "Регулярная калибровка в роли внешнего советника, стратега и «зеркала».",
    audience:
      "Собственникам и лидерам проектов в период активного роста, перемен или сложных трансформаций.",
  },
  {
    id: "partnership",
    index: "04",
    title: "Партнёрство и со-творчество",
    category: "Долгосрочный вход",
    duration: "Индивидуально",
    essence:
      "Вход в масштабный проект в роли идейного вдохновителя, архитектора смыслов или куратора концепции.",
    audience:
      "Для долгосрочных, этичных проектов на стыке развития человека, природы и новых технологий.",
  },
];

export const RESULTS: ResultItem[] = [
  {
    index: "01",
    title: "Ясность вместо тумана",
    description:
      "Сложная, запутанная ситуация раскладывается на 3–5 понятных, последовательных шагов.",
  },
  {
    index: "02",
    title: "Экономия сил и времени",
    description:
      "Убираются лишние действия, тупиковые ветки и попытки «пробить стену лбом».",
  },
  {
    index: "03",
    title: "Устойчивый фундамент",
    description:
      "Идеи перестают быть фантазиями и обретают чёткую структуру, сроки и физическое воплощение.",
  },
  {
    index: "04",
    title: "Честность и баланс",
    description:
      "В проектах и отношениях выстраиваются экологичные правила игры, в которых выигрывают все стороны.",
  },
];

export const LAND_PHOTOS = [
  {
    src: "/images/land-fields.webp",
    width: 1600,
    height: 1065,
    alt: "Аэрофото полей и леса с высоты",
    credit: "Tom Fisk",
    source: "Pexels",
    href: "https://www.pexels.com/photo/aerial-view-of-agricultural-fields-and-forests-18777925/",
    license: "Pexels License — бесплатно для коммерческого использования",
  },
  {
    src: "/images/land-forest.webp",
    width: 1600,
    height: 1067,
    alt: "Аэрофото участка: поля, лес и рельеф",
    credit: "Vladimir Srajber",
    source: "Pexels",
    href: "https://www.pexels.com/photo/an-aerial-view-of-a-farm-with-trees-and-fields-28352643/",
    license: "Pexels License — бесплатно для коммерческого использования",
  },
  {
    src: "/images/land-terrain.webp",
    width: 1600,
    height: 695,
    alt: "Аэрофото леса и водного рельефа",
    credit: "Vladimir Srajber",
    source: "Pexels",
    href: "https://www.pexels.com/photo/aerial-view-of-forest-and-farmland-in-croatia-31791606/",
    license: "Pexels License — бесплатно для коммерческого использования",
  },
] as const;

export const CONFIDENTIALITY_PILLARS: ConfidentialityPillar[] = [
  {
    index: "01",
    title: "Закрытый контур и NDA",
    description:
      "Я не публикую имена собственников, внутреннюю архитектуру компаний и детали личных переходов. По запросу работа фиксируется соглашением о неразглашении.",
  },
  {
    index: "02",
    title: "Прямой диалог без посредников",
    description:
      "Каждую заявку с сайта я читаю лично — без ассистентов, колл-центров и отделов продаж. Ваши вводные не передаются третьим лицам.",
  },
  {
    index: "03",
    title: "Лично и онлайн без границ",
    description:
      "Очные встречи в Беларуси и России, а также глубинные стратегические сессии онлайн с основателями и проектами в любой точке мира.",
  },
];
