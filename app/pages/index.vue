<script setup lang="ts">
useHomeMotion()
</script>

<template>
  <div>
    <SiteHeader />
    <SiteMenu />

    <main id="top">
      <HeroSection />
      <AboutSection />
      <WorksSection />
      <StackSection />
      <ExperienceSection />
      <ContactsSection />
    </main>

    <SiteFooter />

    <ProjectDialog />
    <GameDialog />
  </div>
</template>
