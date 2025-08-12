'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useEffect, useRef, useState, useCallback } from 'react'
import Heading from '@tiptap/extension-heading'
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Blockquote from '@tiptap/extension-blockquote'
import CodeBlock from '@tiptap/extension-code-block'
import Link from '@tiptap/extension-link'
import CustomContextMenu from '@/context/CustomContextMenu'

import Document from '@tiptap/extension-document'
import { HighlightedText } from '@/app/components/extension/highlightedText'
import { useEditorStore } from '../../../context/editorStore'
import { useSession } from 'next-auth/react'

import Modal from '@/app/components/ui/Modal'
import AuthForm from '@/app/components/auth/authForm'

import AiGenerationSection from './editor-ui/AiGenerationSection'
import TiptapToolbar from './editor-ui/TiptapToolbar'
import EditorSavingStatus from './editor-ui/EditorSavingStatus'
import SelectionPopupHandler from './editor-ui/SelectionPopupHandler'

import { useDocs } from '@/context/DocsContext'

import { Paragraph } from '@tiptap/extension-paragraph'

const CustomParagraph = Paragraph.extend({
  renderHTML ({ HTMLAttributes }) {
    return ['p', HTMLAttributes, 0]
  }
})
const CustomDocument = Document.extend({
  content: 'block+'
})

interface Explanation {
  _id?: string
  originalText: string
  explanation: string
  startIndex: number
  endIndex: number
  createdBy: string
}

interface EditorProps {
  initialContent: any
  docId: string
  documentTitle: string
  explanations: Explanation[]
  editable: boolean
  isOwner: boolean
}

const Editor: React.FC<EditorProps> = ({
  initialContent,
  docId,
  documentTitle,
  explanations,
  editable,
  isOwner
}) => {
  const { data: session, status } = useSession()
  const user = session?.user
  const isLoggedIn = status === 'authenticated'
  const userId = session?.user?.id

  const [saving, setSaving] = useState(false)
  const [currentDocId, setCurrentDocId] = useState<string | null>(docId || null)
  const [prompt, setPrompt] = useState('')
  const [loadingAI, setLoadingAI] = useState(false)
  const { setContent } = useEditorStore()
  const [title, setTitle] = useState(documentTitle || '')
  const [message, setMessage] = useState<string | null>(null)
  const [selectedText, setSelectedText] = useState('')
  const [showPopup, setShowPopup] = useState(false)
  const [hasEditedContent, setHasEditedContent] = useState(false)
  const [hasCreatedDoc, setHasCreatedDoc] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showEditor, setShowEditor] = useState(false)
  const { docs, setDocs, setCurrentDocTitle } = useDocs()
  const [contextMenuVisible, setContextMenuVisible] = useState(false)
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 })
  const [hoveredExplanationId, setHoveredExplanationId] = useState<
    string | null
  >(null)
  const [hoveredText, setHoveredText] = useState<string>('')
  const [hoverPosition, setHoverPosition] = useState<{
    x: number
    y: number
  } | null>(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [authType, setAuthType] = useState<'login' | 'register'>('login')
  const lastSavedContentRef = useRef<string>(
    JSON.stringify(initialContent || {})
  )

  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const [selectionFrom, setSelectionFrom] = useState(0)
  const [selectionTo, setSelectionTo] = useState(0)
  const [lastRightClickSelection, setLastRightClickSelection] = useState<{
    text: string
    explanationId: string | null
    rect: DOMRect | null
  } | null>(null)

  const editor = useEditor({
    editable: editable,
    extensions: [
      CustomDocument,
      HighlightedText,
      Link,
      StarterKit.configure({
        paragraph: false,
        document: false
      }),
      CustomParagraph,
      Heading.configure({ levels: [1, 2] }),
      BulletList,
      OrderedList,
      TaskList,
      TaskItem,
      Blockquote,
      CodeBlock
    ],
    content: initialContent || '',

    onCreate: ({ editor }) => {
      if (!explanations) return
      explanations.forEach(expl => {
        editor.commands.setTextSelection({
          from: expl.startIndex,
          to: expl.endIndex
        })
        editor.commands.setHighlightedText({ explanationId: expl._id || null })
      })
      editor.commands.setTextSelection({ from: 0, to: 0 }) 
      lastSavedContentRef.current = JSON.stringify(editor.getJSON())
    },
    onUpdate: ({ editor }) => {
      try {
        const newContent = editor.getText().trim()
        if (newContent.length > 0) {
          setHasEditedContent(true)
        }
        setContent(newContent)
      } catch (err) {
        console.error('Error during editor update:', err)
      }
    },
    
    onSelectionUpdate: ({ editor }) => {
      const selection = editor.state.selection
      const text = editor.state.doc
        .textBetween(selection.from, selection.to)
        .trim()

      if (text && text.length > 2) {
        setSelectedText(text)
        setSelectionFrom(selection.from)
        setSelectionTo(selection.to)
      } else {
        setTimeout(() => {
          const popupEl = document.querySelector('.explain-popup')
          if (!popupEl?.matches(':hover')) {
            setSelectedText('')
            setSelectionFrom(0)
            setSelectionTo(0)
          }
        }, 300)
      }
    },

    immediatelyRender: false
  })

  const addExplanation = (newExplanation: Explanation) => {
    if (!editor || !newExplanation || !newExplanation._id) return

    editor.commands.setTextSelection({
      from: newExplanation.startIndex,
      to: newExplanation.endIndex
    })

    editor.commands.setHighlightedText({ explanationId: newExplanation._id })

    editor.commands.setTextSelection({ from: 0, to: 0 })
  }

  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleAIContent = useCallback(async () => {
    if (!editor || !prompt.trim() || loadingAI) return

    if (!isLoggedIn) {
      alert(
        "You are not logged in. AI content will be generated, but it won't be automatically saved to your account. Please log in to save your work."
      )
    }

    setLoadingAI(true)

    try {
      const res = await fetch('/api/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      const data = await res.json()

      if (data.success && data.result) {
        const paragraphs = data.result
          .split(/\n{2,}/)
          .map((p: string) => p.trim())
          .filter(Boolean)

        if (!paragraphs.length) {
          alert('AI returned no useful content. Please try a different prompt.')
          return
        }

        const nodes = paragraphs.map((p: string) => ({
          type: 'paragraph',
          content: [{ type: 'text', text: p }]
        }))

        if (editor.isEmpty) {
          editor.chain().focus().setContent(nodes).run()
        } else {
          editor.chain().focus().insertContent(nodes).run()
        }

        if (isLoggedIn && userId) {
          const createRes = await fetch('/api/editor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: userId,
              title: prompt || 'Untitled AI Generation',
              content: {
                type: 'doc',
                content: nodes
              },
              permissions: []
            })
          })

          const created = await createRes.json()

          if (!createRes.ok || !created?.data?._id) {
            alert(
              'Failed to save generated content to a new document, but content is in editor.'
            )
          } else {
            const newId = created.data._id
            setPrompt('')
            setTitle(prompt)
            setHasEditedContent(false)

            if (isOwner || !docId) {
              setDocs(prev => [...prev, created.data])
            }
            router.push(`/editor/${newId}`)
            console.log(
              '[Editor] AI content generated and saved to new document:',
              newId
            )
          }
        } else {
          console.log(
            '[Editor] User not logged in, AI content generated but NOT saved to database.'
          )
          setPrompt('')
          setTitle(prompt)
        }
      } else {
        alert('Failed to fetch AI content. No result or success flag missing.')
      }
    } catch (err) {
      alert(
        'AI Error: ' +
          (err instanceof Error
            ? err.message
            : 'Unknown error occurred during AI generation.')
      )
    } finally {
      setLoadingAI(false)
    }
  }, [
    editor,
    prompt,
    loadingAI,
    isLoggedIn,
    userId,
    setDocs,
    router,
    setTitle,
    setHasEditedContent
  ])

  useEffect(() => {
    setCurrentDocTitle(title)
  }, [title])

  useEffect(() => {
    if (editor) {
      editor.setEditable(editable)
    }
  }, [editor, editable])
  useEffect(() => {
    const editorEl = document.querySelector('.ProseMirror')
    if (!editorEl || !editor) return

    const handleRightClick = (e: MouseEvent) => {
      e.preventDefault()

      const selection = editor.state.selection
      const text = editor.state.doc
        .textBetween(selection.from, selection.to)
        .trim()

      const domSelection = window.getSelection()
      const range = domSelection?.getRangeAt(0)
      const rect = range?.getBoundingClientRect()
      const explanationId =
        domSelection?.anchorNode?.parentElement?.getAttribute(
          'data-explanation-id'
        ) || null

      if (text?.length > 2 && rect) {
        setSelectedText(text)
        setSelectionFrom(selection.from)
        setSelectionTo(selection.to)
        setContextMenuPos({ x: e.pageX, y: e.pageY })
        setLastRightClickSelection({ text, rect, explanationId })
        setContextMenuVisible(true)
      } else {
        setContextMenuVisible(false)
      }
    }

    editorEl.addEventListener('contextmenu', handleRightClick as EventListener)
    return () =>
      editorEl.removeEventListener(
        'contextmenu',
        handleRightClick as EventListener
      )
  }, [editor])

  useEffect(() => {
    if (!editor || status === 'loading') return

    const urlPrompt = searchParams.get('prompt')
    if (urlPrompt) {
      const decodedPrompt = decodeURIComponent(urlPrompt)
      setPrompt(decodedPrompt)

      if (editor.isEmpty && !loadingAI) {
        handleAIContent()

        const newSearchParams = new URLSearchParams(searchParams.toString())
        newSearchParams.delete('prompt')
        router.replace(`${pathname}?${newSearchParams.toString()}`)
      }
    }
  }, [
    searchParams,
    editor,
    status,
    router,
    pathname,
    handleAIContent,
    loadingAI
  ])
  useEffect(() => {
    const handleHover = (e: any) => {
      const { explanationId, text, mouseX, mouseY } = e.detail
      setHoveredExplanationId(explanationId)
      setHoveredText(text)
      setHoverPosition({ x: mouseX, y: mouseY })
      setShowPopup(true)
    }

    const handleLeave = () => {
      const popupEl = document.querySelector('.explain-popup')
      if (!popupEl?.matches(':hover')) {
        setHoveredExplanationId(null)
        setHoveredText('')
        setHoverPosition(null)
      }
    }

    window.addEventListener('highlight-hover', handleHover)
    window.addEventListener('highlight-leave', handleLeave)

    return () => {
      window.removeEventListener('highlight-hover', handleHover)
      window.removeEventListener('highlight-leave', handleLeave)
    }
  }, [])
  useEffect(() => {
    if (!editor || !isLoggedIn || (!hasEditedContent && !hasCreatedDoc)) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      return
    }

    const json = editor.getJSON?.()
    if (
      !json ||
      !json.content ||
      !Array.isArray(json.content) ||
      json.content.length === 0
    ) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      return
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    timeoutRef.current = setTimeout(async () => {
      setSaving(true)
      setMessage(null)

      try {
        
        if (currentDocId) {
          const res = await fetch('/api/share', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'update',
              docId: currentDocId,
              userEmail: user?.email,
              content: json,
              title: title
            })
          })

          const data = await res.json()
          if (!res.ok) throw new Error(data.message || 'Save failed')

          if (data?.data?._id && data?.isOwner) {
            setDocs(prev =>
              prev.map(doc =>
                doc._id === currentDocId
                  ? { ...doc, title: data.data.title || doc.title }
                  : doc
              )
            )
          }
        } else {
          const docTitleToSave = title || 'Untitled'

          const res = await fetch('/api/editor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId,
              title: docTitleToSave,
              content: json,
              permissions: []
            })
          })

          const data = await res.json()
          if (!res.ok) throw new Error(data.message || 'Save failed')

          if (data?.data?._id) {
            setCurrentDocId(data.data._id)
            setHasCreatedDoc(true)

            if (isOwner) {
              setDocs(prev => [
                { ...data.data, title: docTitleToSave },
                ...prev.filter(d => d._id !== data.data._id)
              ])
            }

            if (!documentTitle && title !== docTitleToSave) {
              setTitle(docTitleToSave)
            }
          }
        }

        setMessage(' ✅ Saved')
        setHasEditedContent(false)
        lastSavedContentRef.current = JSON.stringify(json)
      } catch (err: any) {
        console.error('Auto-save error:', err.message)
        setMessage(` ${err.message}`)
      } finally {
        setSaving(false)
      }
    }, 1500)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [
    editor,
    hasEditedContent,
    title,
    currentDocId,
    hasCreatedDoc,
    isLoggedIn,
    isOwner,
    userId,
    user?.email,
    setDocs,
    documentTitle
  ])

  if (!editor) {
    return <p className='text-center text-gray-500'>Loading editor...</p>
  }
  const handleExpand = () => {
    if (!lastRightClickSelection) return

    const { text, explanationId, rect } = lastRightClickSelection

    if (!text || !rect) return

    setContextMenuVisible(false)

    window.dispatchEvent(
      new CustomEvent('expand-request', {
        detail: {
          text,
          x: rect.left + window.scrollX,
          y: rect.bottom + window.scrollY,
          explanationId: explanationId || null,
          documentId: docId,
          userId,
          selectionFrom,
          selectionTo
        }
      })
    )

    setShowPopup(true)
  }

  return (
    <div className='p-4 space-y-4'>
      {documentTitle && (
        <h1 className='text-2xl font-bold mb-4 text-gray-800 first-letter:uppercase lowercase'>
          {documentTitle.slice(0, 40)}
        </h1>
      )}
      {!isLoggedIn && editable && status !== 'loading' && (
        <div className='mt-8 p-6 bg-yellow-100 border border-yellow-400 text-yellow-800 rounded-lg text-center shadow-md'>
          <p className='font-bold text-lg mb-3'>Important:</p>
          <p className='mb-4 text-base leading-relaxed'>
            You are currently{' '}
            <strong className='text-yellow-900'>not logged in</strong>. Content
            generated or edited here will{' '}
            <strong className='text-yellow-900'>
              NOT be automatically saved
            </strong>{' '}
            to your account. Please log in to ensure your work is saved and to
            access all features.
          </p>
          <button
            onClick={() => {
              setAuthType('login')
              setIsModalOpen(true)
            }}
            className='mt-4 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg transition-colors duration-200 ease-in-out shadow-lg transform hover:scale-105'
          >
            Log In Now
          </button>
        </div>
      )}

      {!editor?.getText().trim() && (
        <AiGenerationSection
          prompt={prompt}
          setPrompt={setPrompt}
          loadingAI={loadingAI}
          onGenerateContent={handleAIContent}
        />
      )}

      {editor?.getText().trim() && (
        <div
          className={`border rounded-lg p-4 bg-white shadow-md editor ${
            editable ? '' : 'read-only'
          }`}
        >
          <TiptapToolbar editor={editor} />
          <EditorContent editor={editor} />
          <EditorSavingStatus saving={saving} message={message} />

          {currentDocId && user?.email && (
            <SelectionPopupHandler
              documentId={currentDocId}
              userId={user.email}
              selectedText={hoveredText || selectedText}
              explanationId={hoveredExplanationId}
              mousePosition={hoverPosition}
              showPopup={showPopup}
              setShowPopup={setShowPopup}
              onClose={() => setShowPopup(false)}
              onNewExplanation={addExplanation}
              selectionFrom={selectionFrom}
              selectionTo={selectionTo}
            />
          )}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AuthForm type={authType} />
      </Modal>
     
      <CustomContextMenu
        visible={contextMenuVisible}
        position={contextMenuPos}
        onExpand={handleExpand}
      />
    </div>
  )
}

export default Editor
