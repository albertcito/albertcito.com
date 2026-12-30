<script setup lang="ts">
definePageMeta({
  i18n: {
    locales: ['en']
  }
})

useSeoMeta({
  title: 'Grown — For Librarians',
  description: 'A Boston waterfront techno-thriller exploring politics and theology through personhood, memory, coercion, and freedom.',
  ogTitle: 'Grown — For Librarians',
  ogDescription: 'A Boston waterfront techno-thriller exploring politics and theology through personhood, memory, coercion, and freedom.'
})

const copied = ref('')

function copyValue(value: string) {
  const field = document.createElement('textarea')
  field.value = value
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.left = '-9999px'
  document.body.appendChild(field)
  field.select()
  const copiedWithCommand = document.execCommand('copy')
  field.remove()
  if (copiedWithCommand) {
    copied.value = value
    return
  }

  navigator.clipboard.writeText(value).then(() => {
    copied.value = value
  }).catch(() => {
    copied.value = ''
  })
}
</script>

<template>
  <div class="bg-default text-default">
    <header class="border-b border-cream/10 px-5 py-4 md:px-16">
      <a
        href="/grown/"
        class="text-[11px] tracking-[0.18em] text-highlighted uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
      >
        albertcito.com
      </a>
    </header>
    <main>
      <section class="px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
            For librarians and book clubs
          </p>
          <h1 class="mt-4 font-serif text-5xl leading-none text-highlighted md:text-7xl">
            Grown
          </h1>
          <p class="mt-4 max-w-2xl font-serif text-xl text-highlighted/90 italic md:text-2xl">
            A Boston waterfront techno-thriller exploring politics and theology through personhood, memory, coercion, and freedom.
          </p>
          <p class="mt-4 text-sm leading-relaxed text-highlighted/80 md:text-base">
            by Albert Tjornehoj, a Chilean-American author living in Massachusetts.
          </p>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            About the book
          </h2>
          <div class="mt-6 space-y-6">
            <p
              v-for="paragraph in libraryAbout"
              :key="paragraph"
              class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl border-l border-primary py-1 pl-5">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            Why this book, why here
          </h2>
          <ul class="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-highlighted/90 md:text-base">
            <li
              v-for="reason in libraryReasons"
              :key="reason"
            >
              {{ reason }}
            </li>
          </ul>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            Bibliographic information
          </h2>
          <table class="mt-6 w-full text-left text-sm leading-relaxed md:text-base">
            <tbody>
              <tr
                v-for="row in libraryBibliography"
                :key="row.label"
                class="border-t border-cream/15 align-top"
              >
                <th
                  scope="row"
                  class="w-[38%] py-3 pr-4 font-medium text-highlighted/70"
                >
                  {{ row.label }}
                </th>
                <td class="py-3 text-highlighted">
                  <span class="select-all">{{ row.value }}</span>
                  <button
                    type="button"
                    class="mt-2 block text-[11px] tracking-[0.16em] text-highlighted/70 uppercase underline decoration-cream/30 underline-offset-4 hover:text-highlighted sm:mt-0 sm:ml-3 sm:inline"
                    @click="copyValue(row.value)"
                  >
                    {{ copied === row.value ? 'Copied' : 'Copy' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            Request a copy
          </h2>
          <p class="mt-4 max-w-2xl text-sm leading-relaxed text-highlighted/90 md:text-base">
            North Shore libraries: I am glad to donate a copy for your collection or book club. Other libraries: write to me and we will figure it out.
          </p>
          <div class="mt-8">
            <LibraryRequestForm />
          </div>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            Downloads
          </h2>
          <ul class="mt-6 space-y-3">
            <template
              v-for="(item, index) in libraryDownloads"
              :key="item.href"
            >
              <li>
                <a
                  :href="item.href"
                  :target="'newTab' in item && item.newTab ? '_blank' : undefined"
                  :rel="'newTab' in item && item.newTab ? 'noopener' : undefined"
                  class="text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream md:text-base"
                >
                  {{ item.label }}
                </a>
              </li>
              <li
                v-if="index === 1"
                class="text-sm leading-relaxed text-highlighted/90 md:text-base"
              >
                {{ libraryDiscussionNote.before }}<a
                  :href="libraryDiscussionNote.href"
                  class="text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
                >{{ libraryDiscussionNote.link }}</a>{{ libraryDiscussionNote.after }}
              </li>
            </template>
          </ul>
        </div>
      </section>
    </main>
    <p class="px-5 pb-10 text-center text-sm text-highlighted/80 md:px-16">
      Questions:
      <a
        href="mailto:albert@albertcito.com"
        class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >{{ libraryEmail }}</a>
    </p>
    <SiteFooter />
  </div>
</template>
