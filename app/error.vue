<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const { locale, t } = useLocale()

const code = computed(() => String(props.error.statusCode || 500))
const isNotFound = computed(() => props.error.statusCode === 404)

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  script: [
    {
      key: 'theme-init',
      innerHTML:
        "(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)})()",
    },
  ],
}))

useSeoMeta({
  title: () => `${code.value} — ${t(isNotFound.value ? 'error.notFoundTitle' : 'error.failTitle')}`,
  robots: 'noindex, nofollow',
})

const go = (to = '/') => clearError({ redirect: to })
</script>

<template>
  <div>
    <SiteHeader home-links />
    <SiteMenu home-links />

    <main class="err">
      <div class="err__stage">
        <div class="err__ground" aria-hidden="true">
          <p class="err__digits err__digits--ground">{{ code }}</p>
        </div>
        <div class="err__rim" aria-hidden="true" />
        <p class="err__digits" aria-hidden="true">{{ code }}</p>

        <div class="err__copy">
          <h1 class="err__title">
            {{ t(isNotFound ? 'error.notFoundTitle' : 'error.failTitle') }}
          </h1>
          <p class="err__text">{{ t(isNotFound ? 'error.notFoundText' : 'error.failText') }}</p>
          <a class="err__btn" href="/" @click.prevent="go()">{{ t('error.home') }}</a>
        </div>
      </div>
    </main>
  </div>
</template>

<style>
@property --r {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 0%;
}

.err {
  --ridge: 0.5;
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding-top: calc(4.75rem + env(safe-area-inset-top, 0px));
  overflow: hidden;
  background: var(--bg);
  color: var(--ink);
  animation: err-rise 1s cubic-bezier(0.76, 0, 0.24, 1) both;
}
.err__stage {
  position: relative;
  flex: 1;
  min-height: 34rem;
}
.err__ground,
.err__rim {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: var(--hot);
  color: var(--bg);
  clip-path: polygon(
    0 calc(var(--ridge) * 100% + 14% + var(--r)),
    24% calc(var(--ridge) * 100% + var(--r)),
    41% calc(var(--ridge) * 100% + 12% + var(--r)),
    64% calc(var(--ridge) * 100% - 8% + var(--r)),
    82% calc(var(--ridge) * 100% + 6% + var(--r)),
    100% calc(var(--ridge) * 100% - 3% + var(--r)),
    100% 100%,
    0 100%
  );
}
/* тот же контур под красным, поднятый на 5px — даёт кромку */
.err__rim {
  z-index: 1;
  background: var(--fg);
  transform: translateY(-5px);
}
.err__digits {
  position: absolute;
  left: -0.03em;
  bottom: 4%;
  margin: 0;
  font: 700 min(42vw, 78svh) / 0.8 var(--disp);
  letter-spacing: -0.02em;
  color: var(--ink);
  pointer-events: none;
  user-select: none;
}
.err__digits--ground {
  color: var(--bg);
}

.err__copy {
  position: absolute;
  z-index: 4;
  right: var(--pad);
  bottom: calc(var(--pad) + 1rem);
  width: min(26rem, 30vw);
  color: var(--dk);
}
.err__title {
  margin: 0 0 0.9rem;
  font: 900 clamp(1.5rem, 2.4vw, 2.2rem) / 1.08 var(--fd);
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.err__text {
  margin: 0 0 1.4rem;
  font: 500 0.95rem / 1.55 var(--fm);
}
.err__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 1rem 1.6rem;
  border-radius: 99px;
  background: var(--dk);
  color: var(--cream);
  font: 700 0.85rem var(--fm);
  text-decoration: none;
  text-transform: uppercase;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.err__btn:hover {
  transform: translateX(6px);
}
@media (max-width: 899px) {
  .err__stage {
    min-height: 38rem;
  }
  .err__digits {
    left: 50%;
    font-size: 56vw;
    bottom: auto;
    top: 41%;
    white-space: nowrap;
    transform: translateX(-50%);
  }
  .err__copy {
    top: 0;
    bottom: auto;
    left: var(--pad);
    right: var(--pad);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: auto;
    max-width: 30rem;
    height: 38%;
    color: var(--ink);
  }
  .err__btn {
    background: var(--hot);
    color: #fff;
  }
}

@keyframes err-rise {
  from {
    --r: 64%;
  }
  to {
    --r: 0%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .err {
    animation: none;
  }
}
</style>
