<script setup lang="ts">
const { t } = useLocale()
const loaderDone = useState('loader-done', () => false)

const KEY = 'cookie-log'
const open = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let unwatch: (() => void) | null = null

const readConsent = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

const writeConsent = () => {
  try {
    localStorage.setItem(KEY, '1')
  } catch {
    return
  }
}

const reveal = () => {
  timer = setTimeout(() => {
    open.value = true
  }, 1000)
}

onMounted(() => {
  if (readConsent()) return

  if (loaderDone.value) {
    reveal()
    return
  }

  unwatch = watch(loaderDone, (done) => {
    if (!done) return
    unwatch?.()
    reveal()
  })
})

onBeforeUnmount(() => {
  unwatch?.()
  if (timer) clearTimeout(timer)
})

const accept = () => {
  open.value = false
  writeConsent()
}
</script>

<template>
  <Transition name="cookie-notice">
    <aside
      v-if="open"
      class="cookie-notice"
      role="status"
      aria-live="polite"
      aria-label="Cookie notice"
    >
      <p class="cookie-notice__badge">{{ t('cookie.badge') }}</p>
      <p class="cookie-notice__text">{{ t('cookie.text') }}</p>
      <button class="btn btn--sm cookie-notice__action" type="button" @click="accept">
        {{ t('cookie.accept') }}
      </button>
    </aside>
  </Transition>
</template>

<style>
.cookie-notice {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right, 0px));
  bottom: max(1rem, env(safe-area-inset-bottom, 0px));
  z-index: 60;
  width: min(26rem, calc(100vw - 2rem));
  padding: 1.5rem;
  border: 1px solid rgba(243, 233, 223, 0.18);
  border-radius: 1rem;
  background: rgba(23, 13, 8, 0.9);
  color: var(--cream);
  box-shadow: 0 18px 40px rgba(11, 7, 5, 0.35);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.cookie-notice__badge {
  margin: 0 0 0.65rem;
  font: 700 1rem/1.2 var(--fd);
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: var(--hot);
}
.cookie-notice__text {
  margin: 0;
  font: 500 0.78rem/1.65 var(--fm);
  color: rgba(243, 233, 223, 0.88);
}
.cookie-notice__action {
  margin-top: 1.25rem;
}
.cookie-notice-enter-active,
.cookie-notice-leave-active {
  transition:
    opacity 0.35s var(--ease),
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.cookie-notice-enter-from,
.cookie-notice-leave-to {
  opacity: 0;
  transform: translateY(14px) scale(0.98);
}
html[data-theme='light'] .cookie-notice {
  background: rgba(255, 248, 241, 0.94);
  border-color: rgba(11, 7, 5, 0.12);
  color: var(--dk);
  box-shadow: 0 18px 40px rgba(11, 7, 5, 0.12);
}
html[data-theme='light'] .cookie-notice__text {
  color: #3f2e24;
}
@media (max-width: 700px) {
  .cookie-notice {
    right: max(0.75rem, env(safe-area-inset-right, 0px));
    left: max(0.75rem, env(safe-area-inset-left, 0px));
    bottom: max(0.75rem, env(safe-area-inset-bottom, 0px));
    width: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cookie-notice-enter-active,
  .cookie-notice-leave-active {
    transition: none;
  }
}
</style>
