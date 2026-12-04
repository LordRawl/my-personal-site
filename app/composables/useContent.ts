import { approach, facts } from '~/data/about'
import { courses, education, jobs, languages } from '~/data/experience'
import { nav } from '~/data/navigation'
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'
import { marqueeRows, skillGroups } from '~/data/skills'

export const useContent = () => {
  const { locale } = useLocale()

  return {
    profile: computed(() => profile[locale.value]),
    nav: computed(() => nav[locale.value]),
    approach: computed(() => approach[locale.value]),
    facts: computed(() => facts[locale.value]),
    projects: computed(() => projects[locale.value]),
    skillGroups: computed(() => skillGroups[locale.value]),
    jobs: computed(() => jobs[locale.value]),
    education: computed(() => education[locale.value]),
    courses: computed(() => courses[locale.value]),
    languages: computed(() => languages[locale.value]),
    marqueeRows,
  }
}
