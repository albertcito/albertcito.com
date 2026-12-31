export type PressTextPart = {
  italic: boolean
  bold: boolean
  text: string
}

/** Turns **bold** and *italic* markers from the press copy into spans. */
export function pressTextParts(text: string): PressTextPart[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).filter(part => part.length > 0).map((part) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return { italic: false, bold: true, text: part.slice(2, -2) }
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return { italic: true, bold: false, text: part.slice(1, -1) }
    }

    return { italic: false, bold: false, text: part }
  })
}
