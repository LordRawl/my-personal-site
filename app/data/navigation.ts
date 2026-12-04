import type { Locale, NavItem } from '~/types/site'

export const nav: Record<Locale, NavItem[]> = {
  ru: [
    { id: 'about', num: '01', label: 'Обо мне' },
    { id: 'works', num: '02', label: 'Проекты' },
    { id: 'stack', num: '03', label: 'Стек' },
    { id: 'experience', num: '04', label: 'Опыт' },
    { id: 'contacts', num: '05', label: 'Контакты' },
  ],
  en: [
    { id: 'about', num: '01', label: 'About me' },
    { id: 'works', num: '02', label: 'Projects' },
    { id: 'stack', num: '03', label: 'Stack' },
    { id: 'experience', num: '04', label: 'Experience' },
    { id: 'contacts', num: '05', label: 'Contacts' },
  ],
}
