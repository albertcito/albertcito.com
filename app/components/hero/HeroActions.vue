<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <div class="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      <InertButton
        :label="t('hero.download')"
        href="#sample"
        arrow
      />
      <InertButton
        :label="t('hero.getBook')"
        :href="`#${getTheBookTargetId}`"
        appearance="ghost"
      />
    </div>
    <p
      v-if="t('hero.sampleNote')"
      class="text-xs leading-relaxed text-muted"
    >
      {{ t('hero.sampleNote') }}
    </p>
  </div>
</template>
