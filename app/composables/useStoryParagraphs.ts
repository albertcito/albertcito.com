export function useStoryParagraphs() {
  const { tm, rt } = useI18n()
  return computed(() => (tm('premise.paragraphs') as string[]).map(paragraph => rt(paragraph)))
}
