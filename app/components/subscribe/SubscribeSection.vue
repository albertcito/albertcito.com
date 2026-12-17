<script setup lang="ts">
const { t, locale } = useI18n()
const config = useRuntimeConfig()
const analytics = useAnalytics()
const email = ref('')
const emailInput = ref<HTMLInputElement | null>(null)
const pending = ref(false)
const failed = ref(false)
const invalid = ref(false)
const accepted = ref(false)

const downloadHref = computed(() => sampleDownloadLink(locale.value))

async function onSubmit(event: Event) {
  event.preventDefault()
  if (pending.value || accepted.value) {
    return
  }

  failed.value = false
  invalid.value = false
  const form = event.currentTarget
  const honeypot = form instanceof HTMLFormElement
    ? String(new FormData(form).get('email_address_check') ?? '')
    : ''
  const action = brevoFormAction(locale.value, {
    en: config.public.brevoFormUrlEn,
    es: config.public.brevoFormUrlEs
  })

  if (honeypot !== '') {
    return
  }

  if (!isValidEmail(email.value)) {
    invalid.value = true
    emailInput.value?.focus()
    return
  }

  if (!action) {
    failed.value = true
    return
  }

  const language = locale.value === 'es' ? 'es' : 'en'
  pending.value = true
  try {
    const ok = await postBrevoSignup({
      action,
      email: email.value,
      locale: language,
      honeypot
    })
    if (!ok) {
      failed.value = true
      return
    }

    accepted.value = true
    const signup = sampleSignupEvent(language)
    analytics.event(signup.name, signup.params)
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section
    id="sample"
    class="scroll-mt-24 border-t border-cream/15 px-5 py-16 md:px-16"
  >
    <div class="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div class="max-w-md">
        <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
          {{ t('subscribe.title') }}
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          {{ t('subscribe.description') }}
        </p>
      </div>
      <div
        v-if="accepted"
        class="flex w-full max-w-xl flex-col gap-3"
      >
        <p class="text-sm leading-relaxed text-highlighted">
          {{ t('subscribe.success') }}
        </p>
        <a
          v-if="downloadHref"
          :href="downloadHref"
          class="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-cream uppercase hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream sm:w-auto"
        >
          {{ t('subscribe.download') }}
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <form
        v-else
        class="flex w-full max-w-xl flex-col gap-3"
        @submit="onSubmit"
      >
        <p
          v-if="invalid"
          id="chapter-email-error"
          role="alert"
          class="text-sm text-primary"
        >
          {{ t('subscribe.invalid') }}
        </p>
        <p
          v-else-if="failed"
          role="alert"
          class="text-sm text-primary"
        >
          {{ t('subscribe.error') }}
        </p>
        <div class="flex flex-col gap-3 sm:flex-row">
          <label
            class="sr-only"
            for="chapter-email"
          >{{ t('subscribe.emailLabel') }}</label>
          <input
            id="chapter-email"
            ref="emailInput"
            v-model="email"
            type="email"
            name="email"
            required
            autocomplete="email"
            :aria-invalid="invalid || undefined"
            :aria-describedby="invalid ? 'chapter-email-error' : undefined"
            :placeholder="t('subscribe.emailPlaceholder')"
            :class="invalid ? 'border-primary' : 'border-cream/25'"
            class="min-w-0 flex-1 border bg-transparent px-4 py-2.5 text-sm text-highlighted placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            @input="invalid = false"
          >
          <input
            type="text"
            name="email_address_check"
            tabindex="-1"
            autocomplete="off"
            class="sr-only"
            aria-hidden="true"
          >
          <button
            type="submit"
            :disabled="pending"
            :aria-busy="pending"
            class="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-cream uppercase hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream disabled:cursor-wait disabled:opacity-70"
          >
            <span
              v-if="pending"
              class="size-3 shrink-0 animate-spin rounded-full border border-cream/40 border-t-transparent"
              aria-hidden="true"
            />
            {{ t('subscribe.submit') }}
            <span
              v-if="!pending"
              aria-hidden="true"
            >→</span>
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
