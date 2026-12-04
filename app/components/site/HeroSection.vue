<script setup lang="ts">
const { t } = useLocale()
</script>

<template>
  <section class="hero page-section" aria-labelledby="hero-title">
    <h1 id="hero-title" class="sr">{{ t('hero.title') }}</h1>
    <p class="mono hero__eyebrow">{{ t('hero.eyebrow') }}</p>

    <div class="hero__stage">
      <div class="hero__word hero__word--back" aria-hidden="true">FRONTEND</div>
      <div class="hero__pic" style="--ph: url(/portrait.webp)">
        <i class="hero__plate" aria-hidden="true" />
        <img
          id="me"
          class="hero__photo"
          src="/portrait.webp"
          width="800"
          height="1586"
          :alt="t('hero.alt')"
        />
      </div>
      <div class="hero__word hero__word--front" aria-hidden="true">{{ t('hero.word') }}</div>
    </div>

    <div class="hero__copy">
      <p class="hero__text">{{ t('hero.text') }}</p>
      <div class="hero__cta">
        <a class="btn btn--big" href="#works">{{ t('hero.cta') }}</a>
      </div>
    </div>

    <span class="section-num section-num--hero" aria-hidden="true">01</span>
  </section>
</template>

<style>
.hero {
  --fs: min(12.6vw, 21svh);
  position: relative;
  height: max(100svh, 38rem);
  overflow: hidden;
  isolation: isolate;
  display: grid;
  grid-template-rows: auto 1fr auto;
  padding: 6.2rem var(--pad) 1.6rem;
}
.hero__eyebrow {
  color: var(--fg);
  grid-column: 1;
  grid-row: 1;
  position: relative;
  z-index: 5;
}
.hero__stage {
  grid-column: 1;
  grid-row: 2/4;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  margin: 0 calc(var(--pad) * -1);
  min-height: 0;
}
.hero__word {
  position: absolute;
  left: 0;
  right: 0;
  margin: 0;
  font: 900 var(--fs)/0.92 var(--fd);
  letter-spacing: -0.04em;
  white-space: nowrap;
  padding-bottom: 0.12em;
  text-align: center;
  pointer-events: none;
  user-select: none;
}
.hero__word--back {
  top: 2%;
  color: var(--ink);
  z-index: 1;
}
.hero__word--front {
  top: 50%;
  color: var(--acc);
  z-index: 3;
}
.hero__pic {
  position: relative;
  z-index: 2;
  height: 92%;
  aspect-ratio: 800/1586;
  margin-left: 14vw;
}
.hero__pic::after {
  content: '';
  position: absolute;
  left: -40px;
  right: -40px;
  bottom: -42px;
  height: calc(26% + 40px);
  background: linear-gradient(to bottom, rgba(11, 7, 5, 0), var(--bg) 92%);
  z-index: 3;
  pointer-events: none;
}
.hero__photo {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  filter: grayscale(1) contrast(1.14) brightness(1.04);
}
.hero__plate {
  position: absolute;
  inset: 0;
  background: var(--acc);
  -webkit-mask: var(--ph) center/100% 100% no-repeat;
  mask: var(--ph) center/100% 100% no-repeat;
  transform: translateX(0);
  will-change: transform;
}
.hero__copy {
  grid-column: 1;
  grid-row: 3;
  position: relative;
  z-index: 5;
  max-width: 31rem;
  align-self: end;
}
.hero__copy::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: -1.2rem -4rem -1rem calc(var(--pad) * -1);
  background: linear-gradient(90deg, rgba(11, 7, 5, 0.92) 38%, rgba(11, 7, 5, 0));
  pointer-events: none;
}
.hero__text {
  margin: 0 0 1.4rem;
  font-size: clamp(0.95rem, 1.25vw, 1.1rem);
}
.hero__cta {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 1rem 1.6rem;
}
html[data-theme='light'] .hero__pic::after {
  background: linear-gradient(to bottom, rgba(246, 238, 228, 0), var(--bg) 80%);
}
html[data-theme='light'] .hero__copy::before {
  background: linear-gradient(90deg, rgba(246, 238, 228, 0.94) 38%, rgba(246, 238, 228, 0));
}
@media (max-width: 800px) {
  .hero {
    --fs: min(12vw, 13svh);
    padding-top: 5.6rem;
    height: auto;
    min-height: max(100svh, 38rem);
  }
  .hero__eyebrow {
    font-size: 0.64rem;
  }
  .hero__stage {
    grid-row: 2;
    height: clamp(22rem, calc(100svh - 24rem), 48rem);
    margin-top: 1.2rem;
  }
  .hero__copy {
    grid-row: 3;
    max-width: none;
    margin-top: 0.8rem;
  }
  .hero__text {
    margin-bottom: 1rem;
  }
  .hero__cta {
    flex-wrap: wrap;
  }
  .hero__pic {
    margin-left: 0;
  }
  .hero__word--back {
    top: 0;
  }
  .hero__word--front {
    top: 50%;
  }
}
html.reveal .hero:not(.hero--played) .hero__word {
  clip-path: inset(0 0 100% 0);
  transform: translateY(30%);
}
html.reveal .hero:not(.hero--played) .hero__photo {
  clip-path: inset(100% 0 0 0);
  transform: translateY(40px);
}
html.reveal .hero:not(.hero--played) .hero__plate {
  opacity: 0;
}
html.reveal .hero:not(.hero--played) .hero__eyebrow,
html.reveal .hero:not(.hero--played) .hero__copy > * {
  opacity: 0;
  transform: translateY(20px);
}
</style>
