import hljs from 'highlight.js/lib/core'

export interface CodeSegment {
  text: string
  className?: string
}

/**
 * Build a highlighter for one language.
 *
 * The caller (course module) registers the grammar, so a course bundle
 * carries only its own language — not every highlight.js grammar.
 */
export function createHighlighter(
  language: string,
  grammar: Parameters<typeof hljs.registerLanguage>[1],
) {
  hljs.registerLanguage(language, grammar)

  /**
   * Split code into per-line segments so each line keeps syntax colours and
   * can be handled on its own (clicked, highlighted, etc).
   */
  return function highlightPerLine(code: string): CodeSegment[][] {
    const html = hljs.highlight(code, { language }).value
    const root = new DOMParser().parseFromString(
      `<div>${html}</div>`,
      'text/html',
    ).body.firstElementChild as HTMLElement | null

    const result: CodeSegment[][] = [[]]
    if (!root) return result

    const push = (text: string, className?: string) => {
      if (!text) return
      const parts = text.split('\n')
      parts.forEach((part, index) => {
        if (index > 0) result.push([])
        if (part) result[result.length - 1].push({ text: part, className })
      })
    }

    const walk = (node: Node, className?: string) => {
      if (node.nodeType === Node.TEXT_NODE) {
        push(node.textContent ?? '', className)
        return
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return
      const el = node as HTMLElement
      const cls =
        [className, ...el.className.split(' ')].filter(Boolean).join(' ') ||
        undefined
      if (el.tagName === 'BR') {
        result.push([])
        return
      }
      el.childNodes.forEach((child) => walk(child, cls))
    }

    root.childNodes.forEach((node) => walk(node))
    return result
  }
}
