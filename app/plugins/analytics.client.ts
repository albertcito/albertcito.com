export default defineNuxtPlugin(() => {
  const analytics = useAnalytics()
  analytics.start()

  const router = useRouter()
  router.afterEach(() => {
    nextTick(() => {
      analytics.trackPage()
    })
  })
})
