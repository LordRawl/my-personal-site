import type { ApproachCard, Fact, Locale } from '~/types/site'

export const approach: Record<Locale, ApproachCard[]> = {
  ru: [
    {
      title: 'Продуктовый подход',
      text: 'Понимаю связь между кодом, UX и бизнес-метриками и принимаю технические решения с оглядкой на результат продукта.',
    },
    {
      title: 'Самостоятельный frontend',
      text: 'Веду задачу от постановки до production сам: архитектура, разработка, интеграции и релиз. Без постоянного контроля.',
    },
    {
      title: 'Производительность',
      text: 'Оптимизирую тяжёлые таблицы и дашборды: SSR, lazy loading, виртуализация, контроль бандла. Скорость закладываю в архитектуру.',
    },
    {
      title: 'Качество кода',
      text: 'Code review, стандарты, рефакторинг и миграция на современные frontend-подходы. Код остаётся понятным и не превращается в долг.',
    },
  ],
  en: [
    {
      title: 'Product mindset',
      text: 'I understand how code, UX and business metrics connect, and I make technical decisions with the product outcome in mind.',
    },
    {
      title: 'Autonomous frontend',
      text: 'I own a task from brief to production: architecture, development, integrations and release — without constant supervision.',
    },
    {
      title: 'Performance',
      text: 'I optimise heavy tables and dashboards: SSR, lazy loading, virtualisation, bundle control. Speed is part of the architecture.',
    },
    {
      title: 'Code quality',
      text: 'Code review, standards, refactoring and migration to modern frontend practices. Code stays clear and does not turn into debt.',
    },
  ],
}

export const facts: Record<Locale, Fact[]> = {
  ru: [
    {
      value: 10000,
      text: 'элементов одновременно выводит панель управления сетевым оборудованием, и интерфейс остаётся быстрым.',
    },
    { value: 80, text: 'проектов в проде.' },
    { value: 9, text: 'лет в разработке. Основной стек: Vue и Nuxt.' },
    { value: 3, text: 'года средний срок в команде.' },
  ],
  en: [
    {
      value: 10000,
      text: 'items rendered at once by the network equipment dashboard — and the interface stays fast.',
    },
    { value: 80, text: 'projects shipped to production.' },
    { value: 9, text: 'years in development. Core stack: Vue and Nuxt.' },
    { value: 3, text: 'years average tenure in a team.' },
  ],
}
