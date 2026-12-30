export type DiscussionTextPart = {
  italic: boolean
  text: string
}

/** Turns *title* markers from the draft into italic spans. */
export function discussionTextParts(text: string): DiscussionTextPart[] {
  return text.split(/(\*[^*]+\*)/).filter(part => part.length > 0).map((part) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return { italic: true, text: part.slice(1, -1) }
    }

    return { italic: false, text: part }
  })
}

export function discussionEmailParts(text: string, email: string): { before: string, email: string, after: string } {
  const index = text.indexOf(email)
  if (index === -1) {
    return { before: text, email: '', after: '' }
  }

  return {
    before: text.slice(0, index),
    email,
    after: text.slice(index + email.length)
  }
}
