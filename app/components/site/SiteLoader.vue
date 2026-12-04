<script setup lang="ts">
const MIN_SHOW = 450 // не мигать, если всё загрузилось мгновенно
const MAX_SHOW = 2000 // потолок, если шрифты или гидрация зависли

const done = useState('loader-done', () => false)
const visible = ref(true)
const leaving = ref(false)

const finish = () => {
  if (!visible.value) return
  visible.value = false
  done.value = true
  document.documentElement.classList.remove('is-loading')
  window.dispatchEvent(new CustomEvent('vansite:loader-done'))
}

onMounted(() => {
  const root = document.documentElement
  const skip =
    root.classList.contains('no-loader') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches

  if (skip) {
    finish()
    return
  }

  try {
    sessionStorage.setItem('loader-seen', '1')
  } catch {
    /* storage may be unavailable */
  }

  const started = performance.now()
  const fontsReady = document.fonts?.ready ?? Promise.resolve()
  const cap = new Promise<void>((resolve) => window.setTimeout(resolve, MAX_SHOW))

  Promise.race([fontsReady, cap]).then(() => {
    const wait = Math.max(0, MIN_SHOW - (performance.now() - started))
    window.setTimeout(() => {
      leaving.value = true
      window.setTimeout(finish, 1000)
    }, wait)
  })
})

const onEnd = (event: TransitionEvent) => {
  if (event.propertyName === 'transform' && leaving.value) finish()
}
</script>

<template>
  <div
    v-if="visible"
    class="loader"
    :class="{ 'loader--leaving': leaving }"
    aria-hidden="true"
    @transitionend="onEnd"
  >
    <span class="loader__mark">ИЕ</span>
    <svg class="loader__ridge" viewBox="0 0 160 16" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H160V3L124 13L96 4L58 15L26 5L0 11Z" />
    </svg>
  </div>
</template>

<style>
.loader {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  background: var(--hot);
  color: var(--dk);
  will-change: transform;
  transition: transform 0.85s cubic-bezier(0.76, 0, 0.24, 1);
}
.loader--leaving {
  transform: translateY(-118%);
}
.loader__mark {
  font: 900 clamp(3rem, 12vw, 7rem) var(--disp);
  letter-spacing: -0.03em;
  animation: loader-mark 0.45s var(--ease) both;
}
.loader__ridge {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  width: 100%;
  height: clamp(4rem, 12vh, 9rem);
  display: block;
  fill: var(--hot);
}
html.no-loader .loader {
  display: none;
}
html.is-loading {
  overflow: hidden;
}
@keyframes loader-mark {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .loader {
    display: none;
  }
}
</style>
