import { ui } from '~/i18n/ui'
import type { Locale } from '~/types/site'

export type { Locale }

type Vars = Record<string, string | number>

const read = (source: unknown, path: string): unknown =>
  path.split('.').reduce<unknown>((value, key) => {
    if (value && typeof value === 'object' && key in value) {
      return (value as Record<string, unknown>)[key]
    }
    return undefined
  }, source)

export const useLocale = () => {
  const cookie = useCookie<Locale>('site-lang', {
    default: () => 'ru',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  const locale = useState<Locale>('site-locale', () => (cookie.value === 'en' ? 'en' : 'ru'))
  const isEnglish = computed(() => locale.value === 'en')

  const t = (key: string, vars?: Vars) => {
    const value = read(ui[locale.value], key) ?? read(ui.ru, key)
    let text = typeof value === 'string' ? value : key
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in vars ? String(vars[name]) : match,
      )
    }
    return text
  }

  const set = (value: Locale) => {
    locale.value = value
    cookie.value = value
    if (import.meta.client) {
      document.documentElement.lang = value
      nextTick(() => {
        nextTick(() => {
          window.dispatchEvent(new CustomEvent('vansite:locale', { detail: value }))
        })
      })
    }
  }

  const toggle = () => set(locale.value === 'ru' ? 'en' : 'ru')

  onMounted(() => {
    document.documentElement.lang = locale.value
  })

  return { locale: readonly(locale), isEnglish, t, set, toggle }
}
