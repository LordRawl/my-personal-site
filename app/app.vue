<script setup lang="ts">
const nuxtApp = useNuxtApp()
const siteUrl = (useRuntimeConfig().public.siteUrl as string) || ''
const { locale, t } = useLocale()

const showLoader = import.meta.server || nuxtApp.isHydrating

onMounted(() => {
  if (!showLoader) document.documentElement.classList.remove('is-loading')
})

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  title: t('seo.title'),
  link: siteUrl ? [{ rel: 'canonical', href: siteUrl }] : [],
  meta: [
    { name: 'theme-color', content: '#0b0705' },
    {
      name: 'description',
      content: t('seo.description'),
    },
    { name: 'author', content: t('seo.author') },
    { property: 'og:title', content: t('seo.ogTitle') },
    { property: 'og:description', content: t('seo.ogDescription') },
    { property: 'og:site_name', content: t('seo.ogSiteName') },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: '/og.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: t('seo.ogImageAlt') },
    { property: 'og:locale', content: t('seo.ogLocale') },
    {
      property: 'og:locale:alternate',
      content: locale.value === 'ru' ? 'en_US' : 'ru_RU',
    },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: t('seo.ogTitle') },
    { name: 'twitter:description', content: t('seo.twitterDescription') },
    { name: 'twitter:image', content: '/og.png' },
    {
      name: 'google-site-verification',
      content: 'D8pwAXJQOWb-_5Fuy9wRscagleLgr7qV5wpDaF-wbI4',
    },
    ...(siteUrl ? [{ property: 'og:url', content: siteUrl }] : []),
  ],
  script: [
    {
      key: 'theme-init',
      innerHTML:
        "(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);function u(){var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#f6eee4':'#0b0705'}u();document.addEventListener('DOMContentLoaded',u)})()",
    },
    {
      key: 'loader-init',
      innerHTML:
        "(function(){if(document.readyState!=='loading')return;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('no-loader'))return}catch(e){}document.documentElement.classList.add('is-loading')})()",
    },
    {
      key: 'reveal-flag',
      innerHTML:
        "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reveal')",
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: t('seo.author'),
        alternateName: t('seo.alternateName'),
        jobTitle: t('seo.jobTitle'),
        description: t('seo.shortDescription'),
        email: 'mailto:lordrawl@gmail.com',
        telephone: '+7 953 039-73-41',
        address: {
          '@type': 'PostalAddress',
          addressLocality: t('seo.locality'),
          addressCountry: 'RU',
        },
        sameAs: ['https://t.me/lordrawl', 'https://github.com/lordrawl'],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: t('seo.university'),
        },
        knowsAbout: [
          'Vue.js',
          'Nuxt',
          'TypeScript',
          'JavaScript',
          'Vite',
          'Pinia',
          'Tailwind CSS',
          'SSR',
        ],
        ...(siteUrl ? { url: siteUrl } : {}),
      }),
    },
    {
      key: 'yandex-metrika',
      type: 'text/javascript',
      innerHTML: `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=112000128','ym');ym(112000128,'init',{ssr:true,webvisor:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});`,
    },
  ],
  noscript: [
    {
      innerHTML:
        '<div><img src="https://mc.yandex.ru/watch/112000128" style="position:absolute;left:-9999px" alt=""/></div>',
    },
  ],
}))
</script>

<template>
  <div>
    <SiteLoader v-if="showLoader" />
    <NuxtPage />
    <CookieNotice />
  </div>
</template>
