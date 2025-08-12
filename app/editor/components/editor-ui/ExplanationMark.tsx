// import { Mark } from '@tiptap/core'

// export const ExplanationMark = Mark.create({
//   name: 'explanationMark',

//   addOptions() {
//     return {
//       HTMLAttributes: {},
//     }
//   },

//   parseHTML() {
//     return [
//       {
//         tag: 'span[data-explanation]',
//       },
//     ]
//   },

//   renderHTML({ HTMLAttributes }) {
//     return ['span', {
//       ...HTMLAttributes,
//       'data-explanation': 'true',
//       class: 'bg-gray-200 rounded px-1'
//     }, 0]
//   },

//   addAttributes() {
//     return {
//       explanationId: {
//         default: null,
//       },
//     }
//   }
// })
