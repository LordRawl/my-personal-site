import type { Locale } from '~/types/site'

export const formatCount = (value: number, locale: Locale = 'ru') =>
  `${value.toLocaleString(locale === 'en' ? 'en-US' : 'ru-RU')}+`
