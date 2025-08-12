import { Mark, mergeAttributes } from '@tiptap/core'
import { Plugin, PluginKey } from 'prosemirror-state'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    highlightedText: {
      setHighlightedText: (attrs: {
        explanationId: string | null
      }) => ReturnType
      unsetHighlightedText: () => ReturnType
    }
  }
}

export const HighlightedText = Mark.create({
  name: 'highlightedText',
  group: 'inline',
  inclusive: false,

  addAttributes () {
    return {
      explanationId: {
        default: null
      }
    }
  },

  parseHTML () {
    return [
      {
        tag: 'span[data-highlighted-text]',
        getAttrs: el => ({
          explanationId: (el as HTMLElement).getAttribute('data-explanation-id')
        })
      }
    ]
  },

  renderHTML ({ HTMLAttributes }) {
    return [
      'span',
      mergeAttributes(HTMLAttributes, {
        'data-highlighted-text': '',
        'data-explanation-id': HTMLAttributes.explanationId ?? '',
        class:
          'highlighted-text bg-yellow-200 hover:bg-yellow-300 cursor-pointer rounded-sm px-0.5'
      }),
      0
    ]
  },

  addProseMirrorPlugins () {
    return [
      new Plugin({
        key: new PluginKey('highlightedTextHover'),
        props: {
          handleDOMEvents: {
            mouseover: (view, event) => {
              const target = event.target as HTMLElement
              if (!target.closest('[data-highlighted-text]')) return false

              const span = target.closest(
                '[data-highlighted-text]'
              ) as HTMLElement
              const explanationId = span.getAttribute('data-explanation-id')
              const rect = span.getBoundingClientRect()

              window.dispatchEvent(
                new CustomEvent('highlight-hover', {
                  detail: {
                    explanationId,
                    text: span.textContent || '',
                    mouseX: rect.left + window.scrollX,
                    mouseY: rect.top + window.scrollY + rect.height + 4,
                    triggerGenerate: true
                  }
                })
              )

              return false
            },

            mouseout: (view, event) => {
              const related = (event as MouseEvent)
                .relatedTarget as HTMLElement | null
              if (
                related &&
                (related.closest('[data-highlighted-text]') ||
                  related.closest('.explain-popup'))
              ) {
                return false
              }

              window.dispatchEvent(new CustomEvent('highlight-leave'))
              return false
            }
          }
        }
      })
    ]
  },

  addCommands () {
    return {
      setHighlightedText:
        attrs =>
        ({ commands }) =>
          commands.setMark(this.name, attrs),
      unsetHighlightedText:
        () =>
        ({ commands }) =>
          commands.unsetMark(this.name)
    }
  }
})
