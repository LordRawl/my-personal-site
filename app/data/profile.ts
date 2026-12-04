import type { Locale } from '~/types/site'

const links = {
  telegram: 'https://t.me/lordrawl',
  telegramHandle: '@lordrawl',
  github: 'https://github.com/lordrawl',
  email: 'lordrawl@gmail.com',
  phone: '+7 (953) 039-73-41',
  resumeUrl: '/Есин_И.П.pdf',
}

export const profile: Record<
  Locale,
  typeof links & {
    name: string
    fullName: string
    role: string
    city: string
    initials: string
  }
> = {
  ru: {
    ...links,
    name: 'Иван Есин',
    fullName: 'Есин Иван Павлович',
    role: 'Frontend-разработчик',
    city: 'Краснодар · удалённо',
    initials: 'ИЕ',
  },
  en: {
    ...links,
    name: 'Ivan Esin',
    fullName: 'Ivan Esin',
    role: 'Frontend Developer',
    city: 'Krasnodar · remote',
    initials: 'IE',
  },
}
