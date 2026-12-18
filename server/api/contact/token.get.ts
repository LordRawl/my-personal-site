import { defineEventHandler } from 'h3'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  return { token: createContactToken(config.contactTokenSecret || config.telegramBotToken) }
})
