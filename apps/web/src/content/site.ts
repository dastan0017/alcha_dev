import type { Locale } from '@/i18n/routing';

/**
 * Every word and price on the site, one object per language. Layout lives in the components.
 * Business owners skim: headings up to five words, descriptions one short sentence, no IT words.
 */
export const CONTACT = {
  email: 'dastan.rakhmanzhanov@gmail.com',
  phone: '+996706304803',
  whatsapp: 'https://wa.me/996706304803',
  telegram: 'https://t.me/rakhmanzhanov',
  github: 'https://github.com/dastan0017',
  linkedin: 'https://www.linkedin.com/in/dastan-rakhmanzhanov',
  instagram: 'https://www.instagram.com/dastich_fantastich_r',
} as const;

/** WhatsApp chat that opens with the first message already written. */
export function whatsappLink(text: string): string {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

type Row = readonly [when: string, now: string, then: string];
type Pair = readonly [name: string, line: string];

export interface Work {
  slug: 'chaban' | 'kit-store';
  name: string;
  /** What it is, in five words. */
  title: string;
  line: string;
  rows: readonly Row[];
  /** Whose project it is, in two words. */
  kind: string;
  /** What is inside: a name and one short sentence. */
  built: readonly Pair[];
  seoTitle: string;
  seoDescription: string;
}

/** Cover size and store pages: the same in every language. */
export const WORK_MEDIA = {
  chaban: {
    cover: '/products/chaban.webp',
    width: 1448,
    height: 1086,
    appStore: 'https://apps.apple.com/kg/app/%D1%87%D0%B0%D0%B1%D0%B0%D0%BD/id6772493408',
    googlePlay: 'https://play.google.com/store/apps/details?id=kg.arashan.mobile',
  },
  'kit-store': {
    cover: '/products/kit-store.webp',
    width: 1560,
    height: 1300,
    appStore:
      'https://apps.apple.com/kg/app/%D0%BA%D0%B8%D1%82-%D1%82%D1%80%D0%B5%D0%B9%D0%B4/id6760572485',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nursultan23.kit',
  },
} as const;

const ru = {
  seo: {
    title: 'Создание сайтов в Бишкеке — alcha.dev',
    description:
      'Сайт для вашего бизнеса под ключ в Бишкеке: клиенты находят вас в Google, видят цены и пишут сами. SEO и запуск рекламы Google Ads входят в цену. От 10 000 сом.',
    keywords: [
      'создание сайтов Бишкек',
      'разработка сайтов Бишкек',
      'заказать сайт Бишкек',
      'сайт под ключ Бишкек',
      'разработка CRM Кыргызстан',
      'мобильное приложение на заказ Бишкек',
    ],
  },
  nav: { label: 'Разделы', how: 'Как это работает', works: 'Работы', prices: 'Цены', cta: 'Написать нам' },
  hello: 'Здравствуйте! Хочу сайт для своего бизнеса.',
  hero: {
    topic: 'Создание сайтов в Бишкеке',
    title: 'Сайт, который работает за вас',
    lead: 'Клиенты находят вас в Google, видят цены и пишут сами.',
    cta: 'Хочу сайт',
    more: 'Как это работает',
    included: 'SEO и запуск рекламы в Google входят в цену',
    path: ['Вас находят в Google', 'Видят цены и фото', 'Пишут вам сами'],
    query: 'цветы с доставкой',
    result: 'Ваш сайт',
    resultLine: 'Букеты с доставкой по Бишкеку',
    url: 'vash-sait.kg',
    item: 'Тюльпаны',
    price: '1 200 сом',
    order: 'Заказать',
    time: '23:41',
    lead2: 'Новая заявка',
    leadText: 'Айгерим: тюльпаны, 1 200 сом',
  },
  demo: {
    you: 'Вы меняете',
    client: 'Клиент видит',
    sample: 'Пример: магазин цветов. Попробуйте!',
    shop: 'Букет',
    items: ['Тюльпаны', 'Розы'],
    prices: [1200, 2400],
    currency: 'сом',
    order: 'Заказать',
    price: 'Цена',
    less: 'Дешевле',
    more: 'Дороже',
    photo: 'Фото',
    sale: 'Скидка 10%',
    orders: 'Заявки',
    empty: 'Нажмите «Заказать»',
    customer: 'Айгерим',
    just: 'только что',
  },
  gain: {
    title: 'Что изменится у вас',
    now: 'Сейчас',
    then: 'С сайтом',
    rows: [
      ['Клиент спрашивает цену', 'Отвечаете каждому', 'Цена уже на сайте'],
      ['Вас ищут в Google', 'Вас там нет', 'Есть ваш сайт'],
      ['Поменялись цены', 'Пишете всем заново', 'Меняете один раз'],
    ] as readonly Row[],
  },
  steps: {
    title: 'Четыре простых шага',
    items: [
      { h: 'Обсуждаем задачу', p: 'Час о вашем бизнесе.' },
      { h: 'Делаем дизайн', p: 'Правим, пока вам не понравится.' },
      { h: 'Разрабатываем сайт', p: 'От вас ничего не нужно.' },
      { h: 'Запускаем и обучаем', p: 'За 30 минут, видео останется у вас.' },
    ],
    ask: 'Что вы продаёте?',
    answer: 'Цветы с доставкой',
    yes: 'Да, нравится!',
    building: 'Готовим сайт',
    days: 'от 1 недели',
    lesson: 'Как поменять цену',
  },
  control: {
    title: 'Вы всем управляете сами',
    items: [
      { h: 'Меняете цены и фото', p: 'Сами, без программиста.' },
      { h: 'Получаете заявки в телефон', p: 'В Telegram или WhatsApp.' },
      { h: 'Добавляете новое, когда нужно', p: 'Магазин, запись или приложение.' },
      { h: 'Всё принадлежит вам', p: 'Сайт, домен и все доступы.' },
    ],
    lead: 'Новая заявка',
    leadText: 'Айгерим: розы, 2 100 сом',
    site: 'Ваш сайт',
    add: ['Магазин', 'Запись', 'Приложение'],
    own: ['Сайт', 'Домен', 'Все доступы'],
    yours: 'Ваше',
  },
  works: {
    title: 'Что мы уже сделали',
    open: 'Что изменилось',
    back: 'Все работы',
    before: 'Раньше',
    after: 'Теперь',
    cta: 'Хочу так же',
    next: 'Ещё одна работа',
    cover: 'экраны приложения',
    facts: { kind: 'Проект', where: 'Работает на', whereValue: 'iPhone и Android', did: 'Мы сделали', didValue: 'Дизайн, разработку и запуск' },
    builtTitle: 'Что внутри',
    techTitle: 'На чём это сделано',
    tech: [
      ['React Native', 'Одно приложение сразу для iPhone и Android.'],
      ['NestJS', 'Сервер, который принимает и хранит данные.'],
      ['PostgreSQL', 'Надёжная база, где ничего не теряется.'],
      ['Свой сервер', 'Проект не зависит от чужих конструкторов.'],
    ] as readonly Pair[],
    items: [
      {
        slug: 'chaban',
        name: 'Чабан',
        title: 'Приложение для овцеводов',
        line: 'Все фермы арашанов на одной карте.',
        rows: [
          ['Выбрать ферму', 'Только по знакомым', 'По видео и истории'],
          ['Найти хозяйство', 'В разных соцсетях', 'На одной карте'],
          ['Написать хозяину', 'Искать контакты', 'WhatsApp прямо в профиле'],
        ],
        kind: 'Наш продукт',
        built: [
          ['Карта ферм', 'У каждого хозяйства свой профиль.'],
          ['Родословные животных', 'Электронные и всегда под рукой.'],
          ['Календарь ухода', 'Напоминает, что пора сделать в стаде.'],
          ['Проверка ферм', 'Мы смотрим каждую перед публикацией.'],
        ],
        seoTitle: 'Чабан — приложение для заводчиков овец',
        seoDescription: 'Приложение для заводчиков арашанских овец: все фермы на одной карте.',
      },
      {
        slug: 'kit-store',
        name: 'Kit Store',
        title: 'Оптовые заказы с телефона',
        line: 'Магазины заказывают сами, без звонков.',
        rows: [
          ['Магазин делает заказ', 'Звонит агенту', 'Заказывает с телефона'],
          ['Заказ записан', 'В блокноте', 'В общем списке'],
          ['Менеджер узнаёт о заказе', 'От агента', 'Сразу в WhatsApp'],
        ],
        kind: 'Для клиента',
        built: [
          ['Каталог и корзина', 'Заказ как в интернет-магазине.'],
          ['CRM для менеджеров', 'Товары, заказы и клиенты вместе.'],
          ['Уведомления в WhatsApp', 'О каждом новом заказе.'],
          ['Отчёты', 'Продажи и остатки на складе.'],
        ],
        seoTitle: 'Kit Store — приложение для оптовых заказов',
        seoDescription: 'Магазины заказывают товар у поставщика с телефона, без звонков и блокнотов.',
      },
    ] as readonly Work[],
  },
  product: {
    label: 'Наш собственный продукт',
    title: 'TOMO Chat отвечает вашим клиентам',
    line: 'Ассистент для WhatsApp: отвечает днём и ночью, а сложное передаёт вам.',
    owner: 'Разработчик и владелец: Alcha Dev, бренд {name}.',
    open: 'Открыть chat.alcha.dev',
    offerTitle: 'Попробуйте бесплатно',
    offers: [
      ['1 неделя', 'Для любого бизнеса.'],
      ['1 месяц', 'Если сайт или приложение делаем мы.'],
    ],
    try: 'Хочу попробовать',
    tryText: 'Здравствуйте! Хочу попробовать TOMO Chat.',
    alt: 'TOMO Chat: клиент спрашивает цену, ассистент отвечает',
  },
  prices: {
    title: 'Сколько это стоит',
    from: 'от',
    best: 'Советуем компаниям',
    cta: 'Обсудить',
    ask: 'Здравствуйте! Интересует «{plan}».',
    currency: 'сом',
    plans: [
      { name: 'Лендинг', som: 10000, from: false, term: '1–2 недели', p: 'Одна страница для одной услуги.' },
      { name: 'Сайт компании', som: 30000, from: true, term: '3–6 недель', p: 'Своя страница для каждой услуги.' },
      { name: 'Сайт + CRM', som: 100000, from: true, term: 'считаем индивидуально', p: 'Заявки и клиенты в одном окне.' },
    ],
    includedTitle: 'В любой сайт входит',
    included: ['Дизайн', 'SEO: настройка для Google', 'Запуск рекламы Google Ads', 'Обучение'],
    gift: 'К любому сайту: месяц TOMO Chat бесплатно.',
    giftMore: 'Что такое TOMO Chat',
    pay: 'Платите в три этапа',
    parts: [
      { share: 50, when: 'на старте' },
      { share: 30, when: 'после дизайна' },
      { share: 20, when: 'при запуске' },
    ],
  },
  faq: {
    title: 'Частые вопросы',
    items: [
      ['Я не разбираюсь в технике. Справлюсь?', 'Да, всё покажем за 30 минут и оставим видео.'],
      ['Как клиенты найдут мой сайт?', 'Настраиваем его для поиска Google и запускаем рекламу Google Ads.'],
      ['За что платить потом?', 'Только за домен и сервер, напрямую и без нашей наценки.'],
      ['А если захочу уйти?', 'Сайт и доступы ваши, его сможет вести любой разработчик.'],
      ['Делаете приложения для телефона?', 'Да, например «Чабан» и Kit Store.'],
    ],
  },
  end: {
    title: 'Расскажите о своём бизнесе',
    line: 'Ответим сегодня, цену назовём за 24 часа.',
    whatsapp: 'Написать в WhatsApp',
    telegram: 'Написать в Telegram',
  },
  footer: {
    tagline: 'Сайты, CRM и веб-приложения под ключ.',
    nav: 'Навигация',
    products: 'Продукты',
    contacts: 'Контакты',
    rights: 'Все права защищены',
    madeIn: 'Бишкек, Кыргызстан',
  },
};

export type SiteText = typeof ru;

const en: SiteText = {
  seo: {
    title: 'Website Development in Bishkek — alcha.dev',
    description:
      'A turnkey website for your business in Bishkek. Customers find you on Google, see your prices and write to you. SEO and Google Ads setup are included. From 10,000 som.',
    keywords: ['website development Bishkek', 'web developer Kyrgyzstan', 'business website Bishkek'],
  },
  nav: { label: 'Sections', how: 'How it works', works: 'Work', prices: 'Prices', cta: 'Message us' },
  hello: 'Hello! I would like a website for my business.',
  hero: {
    topic: 'Website development in Bishkek',
    title: 'A website that works for you',
    lead: 'Customers find you on Google, see your prices and write to you themselves.',
    cta: 'I want a website',
    more: 'How it works',
    included: 'SEO and Google Ads setup are included in the price',
    path: ['People find you on Google', 'They see prices and photos', 'They write to you'],
    query: 'flower delivery',
    result: 'Your website',
    resultLine: 'Bouquets delivered across Bishkek',
    url: 'your-site.kg',
    item: 'Tulips',
    price: '1,200 som',
    order: 'Order',
    time: '23:41',
    lead2: 'New request',
    leadText: 'Aigerim: tulips, 1,200 som',
  },
  demo: {
    you: 'You change',
    client: 'Customers see',
    sample: 'Example: a flower shop. Try it!',
    shop: 'Bouquet',
    items: ['Tulips', 'Roses'],
    prices: [1200, 2400],
    currency: 'som',
    order: 'Order',
    price: 'Price',
    less: 'Lower',
    more: 'Higher',
    photo: 'Photo',
    sale: '10% off',
    orders: 'Requests',
    empty: 'Press “Order”',
    customer: 'Aigerim',
    just: 'just now',
  },
  gain: {
    title: 'What changes for you',
    now: 'Now',
    then: 'With a website',
    rows: [
      ['A customer asks the price', 'You answer everyone', 'It’s on the website'],
      ['People search on Google', 'You’re not there', 'Your website is'],
      ['Your prices change', 'You tell everyone again', 'You change it once'],
    ],
  },
  steps: {
    title: 'Four simple steps',
    items: [
      { h: 'We discuss your task', p: 'One hour about your business.' },
      { h: 'We make the design', p: 'We adjust it until you like it.' },
      { h: 'We build the site', p: 'Nothing is needed from you.' },
      { h: 'We launch and teach', p: 'It takes 30 minutes, and you keep the video.' },
    ],
    ask: 'What do you sell?',
    answer: 'Flowers, delivered',
    yes: 'Yes, I like it!',
    building: 'Building the site',
    days: 'from 1 week',
    lesson: 'How to change a price',
  },
  control: {
    title: 'You control everything yourself',
    items: [
      { h: 'Change prices and photos', p: 'Yourself, without a developer.' },
      { h: 'Get requests on your phone', p: 'In Telegram or WhatsApp.' },
      { h: 'Add more when needed', p: 'A shop, booking or an app.' },
      { h: 'Everything belongs to you', p: 'The site, the domain and all access.' },
    ],
    lead: 'New request',
    leadText: 'Aigerim: roses, 2,100 som',
    site: 'Your website',
    add: ['Shop', 'Booking', 'App'],
    own: ['Website', 'Domain', 'All access'],
    yours: 'Yours',
  },
  works: {
    title: 'What we’ve already built',
    open: 'What changed',
    back: 'All work',
    before: 'Before',
    after: 'Now',
    cta: 'I want this too',
    next: 'One more project',
    cover: 'app screens',
    facts: { kind: 'Project', where: 'Runs on', whereValue: 'iPhone and Android', did: 'We did', didValue: 'Design, development and launch' },
    builtTitle: 'What’s inside',
    techTitle: 'What it’s built with',
    tech: [
      ['React Native', 'One app for both iPhone and Android.'],
      ['NestJS', 'The server that receives and keeps the data.'],
      ['PostgreSQL', 'A reliable database where nothing gets lost.'],
      ['Own server', 'The project doesn’t depend on a site builder.'],
    ],
    items: [
      {
        slug: 'chaban',
        name: 'Chaban',
        title: 'An app for sheep breeders',
        line: 'Every Arashan sheep farm on one map.',
        rows: [
          ['Choosing a farm', 'Only through friends', 'By its videos and history'],
          ['Finding a farm', 'Across social networks', 'On one map'],
          ['Writing to the owner', 'Looking for contacts', 'WhatsApp in the profile'],
        ],
        kind: 'Our own product',
        built: [
          ['Farm map', 'Every farm has its own profile.'],
          ['Animal pedigrees', 'Digital and always at hand.'],
          ['Care calendar', 'Reminds you what the herd needs.'],
          ['Farm checks', 'We review each farm before it appears.'],
        ],
        seoTitle: 'Chaban — an app for sheep breeders',
        seoDescription: 'An app for Arashan sheep breeders: every farm on one map.',
      },
      {
        slug: 'kit-store',
        name: 'Kit Store',
        title: 'Wholesale orders by phone',
        line: 'Shops order by themselves, without calls.',
        rows: [
          ['A shop places an order', 'Calls a sales rep', 'Orders from a phone'],
          ['The order is written down', 'In a notebook', 'In a shared list'],
          ['The manager hears of it', 'From the rep', 'On WhatsApp right away'],
        ],
        kind: 'Built for a client',
        built: [
          ['Catalogue and cart', 'Ordering works like an online shop.'],
          ['A CRM for managers', 'Products, orders and customers together.'],
          ['WhatsApp notifications', 'One for every new order.'],
          ['Reports', 'Sales and stock in the warehouse.'],
        ],
        seoTitle: 'Kit Store — an app for wholesale orders',
        seoDescription: 'Shops order from their supplier by phone, without calls or notebooks.',
      },
    ],
  },
  product: {
    label: 'Our own product',
    title: 'TOMO Chat answers your customers',
    line: 'An assistant for WhatsApp: it answers day and night, and passes tricky questions to you.',
    owner: 'Developer and owner: Alcha Dev, a brand of {name}.',
    open: 'Open chat.alcha.dev',
    offerTitle: 'Try it for free',
    offers: [
      ['1 week', 'For any business.'],
      ['1 month', 'If we build your website or app.'],
    ],
    try: 'I want to try it',
    tryText: 'Hello! I would like to try TOMO Chat.',
    alt: 'TOMO Chat: a customer asks the price, the assistant answers',
  },
  prices: {
    title: 'How much it costs',
    from: 'from',
    best: 'Best for companies',
    cta: 'Discuss',
    ask: 'Hello! I’m interested in “{plan}”.',
    currency: 'som',
    plans: [
      { name: 'Landing page', som: 10000, from: false, term: '1–2 weeks', p: 'One page for one service.' },
      { name: 'Company website', som: 30000, from: true, term: '3–6 weeks', p: 'A separate page for each service.' },
      { name: 'Website + CRM', som: 100000, from: true, term: 'quoted individually', p: 'Requests and customers in one window.' },
    ],
    includedTitle: 'Every website includes',
    included: ['Design', 'SEO: set up for Google', 'Google Ads launch', 'Training'],
    gift: 'With any website: a free month of TOMO Chat.',
    giftMore: 'What is TOMO Chat',
    pay: 'You pay in three parts',
    parts: [
      { share: 50, when: 'at the start' },
      { share: 30, when: 'after the design' },
      { share: 20, when: 'at launch' },
    ],
  },
  faq: {
    title: 'Common questions',
    items: [
      ['I’m not technical. Can I manage it?', 'Yes, we show you everything in 30 minutes and leave a video.'],
      ['How will customers find my site?', 'We set it up for Google search and launch Google Ads for you.'],
      ['What do I pay for later?', 'Only the domain and server, paid directly with no markup from us.'],
      ['What if I want to leave?', 'The site and access are yours, so any developer can take over.'],
      ['Do you make phone apps?', 'Yes, Chaban and Kit Store, for example.'],
    ],
  },
  end: {
    title: 'Tell us about your business',
    line: 'We reply today and name a price within 24 hours.',
    whatsapp: 'Message on WhatsApp',
    telegram: 'Message on Telegram',
  },
  footer: {
    tagline: 'Turnkey websites, CRMs and web apps.',
    nav: 'Navigation',
    products: 'Products',
    contacts: 'Contacts',
    rights: 'All rights reserved',
    madeIn: 'Bishkek, Kyrgyzstan',
  },
};

export const texts: Record<Locale, SiteText> = { ru, en };
