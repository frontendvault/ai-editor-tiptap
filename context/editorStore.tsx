
import { create } from 'zustand'

type EditorStore = {
  content: string
  setContent: (text: string) => void
}

export const useEditorStore = create<EditorStore>((set) => ({
  content: '',
  setContent: (text) => set({ content: text }),
}))
