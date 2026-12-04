import type { Locale, Project } from '~/types/site'

export const projects: Record<Locale, Project[]> = {
  ru: [
    {
      tag: 'Highload SPA',
      company: 'Cognitech',
      period: '2024 — сейчас',
      title: 'Панель управления сетевым оборудованием',
      summary: 'Вывод 10 000+ элементов одновременно.',
      description:
        'Коммерческий высоконагруженный веб-сервис для настройки сетевого оборудования: дашборды, таблицы и формы с одновременным выводом 10 000+ элементов.',
      points: [
        'Сложные экраны с большим объёмом данных: виртуализация таблиц, отложенный рендер, аккуратная работа с реактивностью.',
        'Автономные модули со сложной бизнес-логикой и реальным временем на WebSockets.',
        'Миграция существующего кода на архитектуру FSD без остановки поставки фич.',
        'Участие в проектировании архитектуры и технических решений для ключевых модулей.',
      ],
      stack: ['Vue 3', 'TypeScript', 'Vite', 'Quasar', 'Pinia', 'WebSockets'],
      metric: { value: '10 000+', label: 'элементов в одном экране' },
    },
    {
      tag: 'Design System',
      company: 'Cognitech',
      period: '2025',
      title: 'Внутренняя библиотека UI-компонентов',
      summary: 'Библиотека компонентов с тестами для внутренних продуктов.',
      description:
        'Развивал внутреннюю дизайн-систему для продуктовой команды: проектировал API компонентов, документацию и тестовую инфраструктуру.',
      points: [
        'Проектирование публичного API компонентов: предсказуемые пропсы, слоты и события.',
        'Документация (README) и примеры использования для каждой единицы библиотеки.',
        'Покрытие тестами на Vitest и Vue Test Utils.',
        'Ревью внедрений и помощь командам при переходе на общие компоненты.',
      ],
      stack: ['Vue 3', 'TypeScript', 'Vitest', 'Vue Test Utils', 'SCSS'],
      metric: { value: 'Единый UI', label: 'одна библиотека компонентов для всей команды' },
    },
    {
      tag: 'Marketplace · SSR',
      company: 'Skycoach',
      period: '2023 — 2024',
      title: 'Маркетплейс игровых товаров',
      summary: 'Маркетплейс с серверным рендерингом ради SEO.',
      description:
        'Запуск маркетплейса игровых товаров с каталогом, сделками, личным кабинетом и SEO-ориентированными страницами.',
      points: [
        'Запуск с нуля на Vue 3, Nuxt 3, Pinia и Tailwind CSS.',
        'Аутентификация и авторизация на основе JWT.',
        'Оптимизация загрузки: ленивые компоненты и SSR для SEO и быстрого первого экрана.',
        'Конструктор витрины маркетплейса и аналитика продаж для продавцов.',
      ],
      stack: ['Nuxt 3', 'Vue 3', 'Pinia', 'Tailwind', 'JWT', 'SSR'],
      metric: { value: 'SSR', label: 'SEO и быстрый первый экран' },
    },
    {
      tag: 'Product · Platform',
      company: 'Skycoach',
      period: '2021 — 2023',
      title: 'Сервис внутриигровых услуг',
      summary: 'Четыре крупных модуля на одной платформе.',
      description:
        'Единая платформа для продажи внутриигровых услуг с четырьмя крупными модулями: публичный каталог, личный кабинет клиента, кабинет продавца и административная панель.',
      points: [
        'Разработал кабинет клиента с нуля: управление заказами, коммуникация с исполнителями, чаты и система чаевых.',
        'Развивал кабинет исполнителя: поиск и ведение заказов, мультичаты, работа с офферами и маркетплейсом, управление выплатами.',
        'Разрабатывал внутреннюю админ-панель для управления продуктами, контентом, отзывами, маркетплейсом и финансовой отчётностью.',
        'Поддерживал и развивал публичную часть платформы: статические страницы, редизайн и развитие UI-компонентов, блог и SSR.',
      ],
      stack: ['Vue 2', 'Vuex', 'Vue Router', 'SCSS', 'Webpack', 'SSR'],
      metric: {
        value: '4 крупных модуля',
        label: 'каталог · кабинет клиента · кабинет продавца · админ-панель',
      },
    },
    {
      tag: 'ERP · B2C',
      company: 'Like Центр',
      period: '2019 — 2021',
      title: 'ERP-система',
      summary: 'Ключевая роль в разработке продукта.',
      description:
        'Коммерческая бизнес-платформа, объединяющая 10+ модулей: календарь гипотез, дашборды, CRM, маркетинговую и финансовую отчётность, учёт сотрудников и базу знаний.',
      points: [
        'Единолично разработал MVP платформы на jQuery за ~1 месяц во внерабочее время.',
        'После MVP участвовал в полной переработке и масштабировании платформы на Vue 2 + Vuex + Vue Router совместно с расширенной командой разработки.',
        'Играл ключевую роль в развитии продукта: от проектирования и прототипирования новых модулей до реализации и выпуска релизов.',
        'Развивал продукт в тесном взаимодействии с маркетингом, дизайном и backend-разработчиками.',
        'Участвовал в онбординге новых разработчиков и проведении технических собеседований.',
      ],
      stack: ['Vue 2', 'Vuex', 'Vue Router', 'jQuery', 'SCSS'],
      metric: { value: '10+ модулей', label: 'единая коммерческая ERP-платформа' },
    },
    {
      tag: 'Landing · Motion',
      company: 'Like Центр',
      period: '2017 — 2021',
      title: 'Лендинги и анимации для курсов',
      summary: 'Десятки лендингов с живыми анимациями.',
      description:
        'Разрабатывал и поддерживал продающие страницы для крупных образовательных проектов — от вёрстки и анимации до интеграции с backend-шаблонизаторами.',
      points: [
        'Живые CSS и SVG-анимации, точечное использование GSAP и Animate.css.',
        'Перенос вёрстки на шаблонизаторы Twig и Blade.',
        'Техподдержка и постоянная оптимизация уже работающих решений.',
        '80+ страниц за 4 года при параллельной поддержке существующих проектов.',
      ],
      stack: ['HTML', 'Pug', 'Sass', 'jQuery', 'БЭМ', 'SVG'],
      metric: { value: '80+', label: 'лендингов за четыре года' },
    },
  ],
  en: [
    {
      tag: 'Highload SPA',
      company: 'Cognitech',
      period: '2024 — present',
      title: 'Network equipment management dashboard',
      summary: '10,000+ items rendered at once.',
      description:
        'A commercial high-load web service for configuring network equipment: dashboards, tables and forms rendering 10,000+ items at once.',
      points: [
        'Complex data-heavy screens: table virtualisation, deferred rendering and careful reactivity handling.',
        'Standalone modules with complex business logic and real-time WebSockets.',
        'Migrating the existing codebase to FSD architecture without pausing feature delivery.',
        'Contributing to architecture and technical decisions for key modules.',
      ],
      stack: ['Vue 3', 'TypeScript', 'Vite', 'Quasar', 'Pinia', 'WebSockets'],
      metric: { value: '10,000+', label: 'items on a single screen' },
    },
    {
      tag: 'Design System',
      company: 'Cognitech',
      period: '2025',
      title: 'Internal UI component library',
      summary: 'A tested component library for internal products.',
      description:
        'I developed an internal design system for the product team: component APIs, documentation and testing infrastructure.',
      points: [
        'Designing public component APIs: predictable props, slots and events.',
        'README documentation and usage examples for every library entry.',
        'Test coverage with Vitest and Vue Test Utils.',
        'Reviewing adoption and helping teams migrate to shared components.',
      ],
      stack: ['Vue 3', 'TypeScript', 'Vitest', 'Vue Test Utils', 'SCSS'],
      metric: { value: 'Unified UI', label: 'one component library for the whole team' },
    },
    {
      tag: 'Marketplace · SSR',
      company: 'Skycoach',
      period: '2023 — 2024',
      title: 'Game item marketplace',
      summary: 'A marketplace with server-side rendering for SEO.',
      description:
        'Launching a game item marketplace with a catalogue, deals, a customer account and SEO-focused pages.',
      points: [
        'Built from scratch with Vue 3, Nuxt 3, Pinia and Tailwind CSS.',
        'JWT-based authentication and authorisation.',
        'Load optimisation: lazy components and SSR for SEO and a fast first screen.',
        'Marketplace storefront builder and sales analytics for sellers.',
      ],
      stack: ['Nuxt 3', 'Vue 3', 'Pinia', 'Tailwind', 'JWT', 'SSR'],
      metric: { value: 'SSR', label: 'SEO and a fast first screen' },
    },
    {
      tag: 'Product · Platform',
      company: 'Skycoach',
      period: '2021 — 2023',
      title: 'In-game services platform',
      summary: 'Four major modules on one platform.',
      description:
        'A single platform for selling in-game services with four major modules: a public catalogue, customer account, seller account and admin panel.',
      points: [
        'Built the customer account from scratch: order management, communication with performers, chats and a tipping system.',
        'Developed the seller account: finding and managing orders, multi-chats, offers and marketplace work, payout management.',
        'Built the internal admin panel for managing products, content, reviews, the marketplace and financial reporting.',
        'Maintained and improved the public part of the platform: static pages, redesign, UI components, blog and SSR.',
      ],
      stack: ['Vue 2', 'Vuex', 'Vue Router', 'SCSS', 'Webpack', 'SSR'],
      metric: {
        value: '4 major modules',
        label: 'catalogue · customer account · seller account · admin panel',
      },
    },
    {
      tag: 'ERP · B2C',
      company: 'Like Center',
      period: '2019 — 2021',
      title: 'ERP system',
      summary: 'A key role in product development.',
      description:
        'A commercial business platform combining 10+ modules: hypothesis calendar, dashboards, CRM, marketing and financial reporting, employee records and a knowledge base.',
      points: [
        'Single-handedly built the platform MVP on jQuery in about a month outside working hours.',
        'After the MVP, took part in a full rebuild and scaling on Vue 2 + Vuex + Vue Router with an expanded development team.',
        'Played a key role in product development: from design and prototyping of new modules to implementation and releases.',
        'Developed the product in close collaboration with marketing, design and backend developers.',
        'Took part in onboarding new developers and conducting technical interviews.',
      ],
      stack: ['Vue 2', 'Vuex', 'Vue Router', 'jQuery', 'SCSS'],
      metric: { value: '10+ modules', label: 'a single commercial ERP platform' },
    },
    {
      tag: 'Landing · Motion',
      company: 'Like Center',
      period: '2017 — 2021',
      title: 'Course landing pages and animations',
      summary: 'Dozens of landing pages with lively animations.',
      description:
        'Built and maintained sales pages for major educational projects — from layout and animation to integration with backend templating engines.',
      points: [
        'Lively CSS and SVG animations, targeted use of GSAP and Animate.css.',
        'Porting layouts to Twig and Blade templating engines.',
        'Technical support and ongoing optimisation of live solutions.',
        '80+ pages over four years while supporting existing projects in parallel.',
      ],
      stack: ['HTML', 'Pug', 'Sass', 'jQuery', 'BEM', 'SVG'],
      metric: { value: '80+', label: 'landing pages in four years' },
    },
  ],
}
