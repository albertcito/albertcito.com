<script setup lang="ts">
const name = ref('')
const library = ref('')
const town = ref('')
const email = ref('')
const purpose = ref('')
const message = ref('')
const invalid = ref(false)
const failed = ref(false)
const pending = ref(false)
const sent = ref(false)

const fieldClass = 'mt-1 w-full border border-cream/25 bg-transparent px-4 py-2.5 text-sm text-highlighted placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream'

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

  if (!libraryRequestIsComplete(request)) {
    invalid.value = true
    failed.value = false
    return
  }

  invalid.value = false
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
        v-if="invalid"
        id="library-request-error"
        role="alert"
        class="text-sm text-primary"
      >
        Please fill in your name, library, town and state, a valid email, and what the copy is for.
      </p>
      <p
        v-if="failed"
        id="library-request-send-error"
        role="alert"
        class="text-sm text-primary"
      >
        The request could not be sent. Please try again, or write to {{ libraryEmail }}.
      </p>
      <label class="text-sm text-highlighted">
        Your name
        <input
          v-model="name"
          type="text"
          name="name"
          required
          autocomplete="name"
          :disabled="pending"
          :class="fieldClass"
        >
      </label>
      <label class="text-sm text-highlighted">
        Library
        <input
          v-model="library"
          type="text"
          name="library"
          required
          autocomplete="organization"
          :disabled="pending"
          :class="fieldClass"
        >
      </label>
      <label class="text-sm text-highlighted">
        Town and state
        <input
          v-model="town"
          type="text"
          name="town"
          required
          :disabled="pending"
          :class="fieldClass"
        >
      </label>
      <label class="text-sm text-highlighted">
        Email
        <input
          v-model="email"
          type="email"
          name="email"
          required
          autocomplete="email"
          :disabled="pending"
          :class="fieldClass"
        >
      </label>
      <label class="text-sm text-highlighted">
        What is it for?
        <select
          v-model="purpose"
          name="purpose"
          required
          :disabled="pending"
          :class="fieldClass"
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
      </label>
      <label class="text-sm text-highlighted">
        Message (optional)
        <textarea
          v-model="message"
          name="message"
          rows="4"
          :disabled="pending"
          :class="fieldClass"
        />
      </label>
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
