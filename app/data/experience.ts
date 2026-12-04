import type { Course, Job, Language, Locale } from '~/types/site'

export const jobs: Record<Locale, Job[]> = {
  ru: [
    {
      period: 'окт. 2024 — наст. время',
      place: 'Краснодар',
      company: 'Cognitech',
      role: 'Frontend-разработчик',
      points: [
        'Высоконагруженный сервис управления сетевым оборудованием: развитие функциональности, рефакторинг, производительность.',
        'Сложные страницы с 10 000+ элементов: таблицы, дашборды, формы.',
        'Автономные модули с бизнес-логикой и WebSockets, миграция на FSD.',
        'Один из ключевых ревьюеров.',
        'Развитие внутренней библиотеки UI-компонентов с тестами и документацией.',
      ],
      stack: 'Vue 3 · TypeScript · Vite · Quasar · Pinia · SCSS · REST · WebSockets',
    },
    {
      period: 'июнь 2021 — сент. 2024',
      place: 'Санкт-Петербург',
      company: 'Skycoach',
      role: 'Frontend-разработчик',
      points: [
        'Запуск маркетплейса игровых товаров на Vue 3, Nuxt 3, Pinia и Tailwind.',
        'JWT-аутентификация и авторизация, ленивая загрузка и SSR ради SEO.',
        'Личный кабинет клиента с нуля и развитие кабинета исполнителя.',
        'Админ-панель: заказы, продукты, финансы, отзывы, блог, конструктор маркетплейса.',
      ],
      stack: 'Vue 3 · Nuxt 3 · Vite · Tailwind · Pinia · Vue 2 · Vuex · SCSS',
    },
    {
      period: 'нояб. 2017 — май 2021',
      place: 'Москва',
      company: 'Like Центр',
      role: 'Frontend-разработчик',
      points: [
        'Десятки лендингов для продвижения и продажи курсов, CSS- и SVG-анимации.',
        'Ключевая роль в разработке собственной ERP-системы компании.',
        'Решение, ускорившее подключение внешних сайтов к сервисам в 6 раз.',
        'Технические собеседования, онбординг и наставничество новых сотрудников.',
      ],
      stack: 'Vue 2 · Vuex · jQuery · Pug · Sass · Twig · Blade · SVG',
    },
    {
      period: 'янв. — нояб. 2017',
      place: 'Удалённо',
      company: 'Начало пути',
      role: 'HTML-верстальщик',
      points: ['Вёрстка и наполнение сайтов.', 'Подключение и настройка сторонних плагинов.'],
      stack: 'HTML · CSS · JavaScript · плагины',
    },
  ],
  en: [
    {
      period: 'Oct 2024 — present',
      place: 'Krasnodar',
      company: 'Cognitech',
      role: 'Frontend Developer',
      points: [
        'High-load network equipment management service: feature development, refactoring, performance.',
        'Complex pages with 10,000+ elements: tables, dashboards, forms.',
        'Standalone modules with business logic and WebSockets, migration to FSD.',
        'One of the key reviewers.',
        'Developing the internal UI component library with tests and documentation.',
      ],
      stack: 'Vue 3 · TypeScript · Vite · Quasar · Pinia · SCSS · REST · WebSockets',
    },
    {
      period: 'Jun 2021 — Sep 2024',
      place: 'Saint Petersburg',
      company: 'Skycoach',
      role: 'Frontend Developer',
      points: [
        'Launching a game item marketplace on Vue 3, Nuxt 3, Pinia and Tailwind.',
        'JWT authentication and authorisation, lazy loading and SSR for SEO.',
        'Customer account from scratch and development of the seller account.',
        'Admin panel: orders, products, finances, reviews, blog, marketplace builder.',
      ],
      stack: 'Vue 3 · Nuxt 3 · Vite · Tailwind · Pinia · Vue 2 · Vuex · SCSS',
    },
    {
      period: 'Nov 2017 — May 2021',
      place: 'Moscow',
      company: 'Like Center',
      role: 'Frontend Developer',
      points: [
        'Dozens of landing pages for course promotion and sales, CSS and SVG animations.',
        'A key role in developing the company’s own ERP system.',
        'A solution that made connecting external sites to services 6× faster.',
        'Technical interviews, onboarding and mentoring new employees.',
      ],
      stack: 'Vue 2 · Vuex · jQuery · Pug · Sass · Twig · Blade · SVG',
    },
    {
      period: 'Jan — Nov 2017',
      place: 'Remote',
      company: 'The beginning',
      role: 'HTML/CSS Developer',
      points: [
        'Markup and content filling for websites.',
        'Integrating and configuring third-party plugins.',
      ],
      stack: 'HTML · CSS · JavaScript · plugins',
    },
  ],
}

export const education: Record<Locale, { year: string; university: string; faculty: string }> = {
  ru: {
    year: '2015',
    university: 'Уральский федеральный университет имени первого Президента России Б.Н. Ельцина',
    faculty: 'Институт математики и компьютерных наук — Механика, математическое моделирование',
  },
  en: {
    year: '2015',
    university: 'Ural Federal University named after the first President of Russia B. N. Yeltsin',
    faculty: 'Institute of Mathematics and Computer Science — Mechanics, Mathematical Modelling',
  },
}

export const courses: Record<Locale, Course[]> = {
  ru: [
    { year: '2022', title: 'Курс по Vue 3 — JavaScript.Ninja' },
    { year: '2021', title: 'Архитектура клиентских приложений — HTML Academy' },
    { year: '2020', title: 'JavaScript Senior — Владилен Минин' },
    { year: '2019', title: 'Комплексное обучение JavaScript — Loftschool' },
    { year: '2019', title: 'Идеальная вёрстка — Дмитрий Лаврик' },
  ],
  en: [
    { year: '2022', title: 'Vue 3 course — JavaScript.Ninja' },
    { year: '2021', title: 'Client-side application architecture — HTML Academy' },
    { year: '2020', title: 'JavaScript Senior — Vladilen Minin' },
    { year: '2019', title: 'Comprehensive JavaScript training — Loftschool' },
    { year: '2019', title: 'Perfect markup — Dmitry Lavrik' },
  ],
}

export const languages: Record<Locale, Language[]> = {
  ru: [
    { name: 'Русский', level: 'родной' },
    { name: 'Английский', level: 'A2' },
  ],
  en: [
    { name: 'Russian', level: 'native' },
    { name: 'English', level: 'A2' },
  ],
}
