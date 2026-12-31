<script setup lang="ts">
const name = ref('')
const library = ref('')
const town = ref('')
const email = ref('')
const purpose = ref('')
const message = ref('')
const errors = ref<LibraryRequestErrors>({})
const failed = ref(false)
const pending = ref(false)
const sent = ref(false)

const fieldClass = 'mt-1 w-full border bg-transparent px-4 py-2.5 text-sm text-highlighted placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream'

function fieldBorder(field: LibraryRequestField): string {
  return errors.value[field] ? 'border-primary' : 'border-cream/25'
}

function clearFieldError(field: LibraryRequestField) {
  if (!errors.value[field]) {
    return
  }

  const next: LibraryRequestErrors = {}
  for (const key of libraryRequestFieldsInOrder) {
    if (key !== field && errors.value[key]) {
      next[key] = errors.value[key]
    }
  }
  errors.value = next
}

async function onSubmit(event: Event) {
  event.preventDefault()
  if (pending.value || sent.value) {
    return
  }

  const request = {
    name: name.value,
    library: library.value,
    town: town.value,
    email: email.value,
    purpose: purpose.value,
    message: message.value
  }

  const nextErrors = libraryRequestErrors(request)
  const firstInvalid = libraryRequestFirstInvalidField(nextErrors)
  if (firstInvalid) {
    errors.value = nextErrors
    failed.value = false
    await nextTick()
    document.getElementById(`library-request-${firstInvalid}`)?.focus()
    return
  }

  errors.value = {}
  failed.value = false
  pending.value = true
  const ok = await postLibraryRequest({ request })
  pending.value = false
  if (!ok) {
    failed.value = true
    return
  }

  sent.value = true
}
</script>

<template>
  <div>
    <p
      v-if="sent"
      class="text-sm leading-relaxed text-highlighted"
      role="status"
    >
      Thank you. I will reply by email.
    </p>
    <form
      v-else
      class="flex max-w-xl flex-col gap-4"
      novalidate
      @submit="onSubmit"
    >
      <p
        v-if="failed"
        id="library-request-send-error"
        role="alert"
        class="text-sm text-primary"
      >
        The request could not be sent. Please try again, or write to {{ libraryEmail }}.
      </p>
      <div>
        <label
          class="text-sm text-highlighted"
          for="library-request-name"
        >
          Your name
        </label>
        <input
          id="library-request-name"
          v-model="name"
          type="text"
          name="name"
          required
          autocomplete="name"
          :disabled="pending"
          :aria-invalid="errors.name ? true : undefined"
          :aria-describedby="errors.name ? 'library-request-name-error' : undefined"
          :class="[fieldClass, fieldBorder('name')]"
          @input="clearFieldError('name')"
        >
        <p
          v-if="errors.name"
          id="library-request-name-error"
          class="mt-1 text-sm text-primary"
        >
          {{ errors.name }}
        </p>
      </div>
      <div>
        <label
          class="text-sm text-highlighted"
          for="library-request-library"
        >
          Library
        </label>
        <input
          id="library-request-library"
          v-model="library"
          type="text"
          name="library"
          required
          autocomplete="organization"
          :disabled="pending"
          :aria-invalid="errors.library ? true : undefined"
          :aria-describedby="errors.library ? 'library-request-library-error' : undefined"
          :class="[fieldClass, fieldBorder('library')]"
          @input="clearFieldError('library')"
        >
        <p
          v-if="errors.library"
          id="library-request-library-error"
          class="mt-1 text-sm text-primary"
        >
          {{ errors.library }}
        </p>
      </div>
      <div>
        <label
          class="text-sm text-highlighted"
          for="library-request-town"
        >
          Town and state
        </label>
        <input
          id="library-request-town"
          v-model="town"
          type="text"
          name="town"
          required
          :disabled="pending"
          :aria-invalid="errors.town ? true : undefined"
          :aria-describedby="errors.town ? 'library-request-town-error' : undefined"
          :class="[fieldClass, fieldBorder('town')]"
          @input="clearFieldError('town')"
        >
        <p
          v-if="errors.town"
          id="library-request-town-error"
          class="mt-1 text-sm text-primary"
        >
          {{ errors.town }}
        </p>
      </div>
      <div>
        <label
          class="text-sm text-highlighted"
          for="library-request-email"
        >
          Email
        </label>
        <input
          id="library-request-email"
          v-model="email"
          type="email"
          name="email"
          required
          autocomplete="email"
          :disabled="pending"
          :aria-invalid="errors.email ? true : undefined"
          :aria-describedby="errors.email ? 'library-request-email-error' : undefined"
          :class="[fieldClass, fieldBorder('email')]"
          @input="clearFieldError('email')"
        >
        <p
          v-if="errors.email"
          id="library-request-email-error"
          class="mt-1 text-sm text-primary"
        >
          {{ errors.email }}
        </p>
      </div>
      <div>
        <label
          class="text-sm text-highlighted"
          for="library-request-purpose"
        >
          What is it for?
        </label>
        <select
          id="library-request-purpose"
          v-model="purpose"
          name="purpose"
          required
          :disabled="pending"
          :aria-invalid="errors.purpose ? true : undefined"
          :aria-describedby="errors.purpose ? 'library-request-purpose-error' : undefined"
          :class="[fieldClass, fieldBorder('purpose')]"
          @change="clearFieldError('purpose')"
        >
          <option
            value=""
            disabled
          >
            Choose one
          </option>
          <option
            v-for="option in libraryPurposes"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>
        <p
          v-if="errors.purpose"
          id="library-request-purpose-error"
          class="mt-1 text-sm text-primary"
        >
          {{ errors.purpose }}
        </p>
      </div>
      <div>
        <label
          class="text-sm text-highlighted"
          for="library-request-message"
        >
          Message (optional)
        </label>
        <textarea
          id="library-request-message"
          v-model="message"
          name="message"
          rows="4"
          :disabled="pending"
          :class="[fieldClass, 'border-cream/25']"
        />
      </div>
      <button
        type="submit"
        class="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-cream uppercase hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        :disabled="pending"
      >
        Send request
        <span aria-hidden="true">→</span>
      </button>
    </form>
  </div>
</template>
