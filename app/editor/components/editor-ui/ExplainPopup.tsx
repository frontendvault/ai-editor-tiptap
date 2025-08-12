'use client'

import { useEffect, useRef, useState } from 'react'
import { FaEdit, FaRedo, FaTimes } from 'react-icons/fa'

interface Explanation {
  _id?: string
  originalText: string
  explanation: string
  startIndex: number
  endIndex: number
  createdBy: string
}

interface ExplainPopupProps {
  documentId: string
  userId: string
  selectedText: string
  startIndex: number
  endIndex: number
  explanationId?: string | null
  onClose: () => void
  onSave?: (explanation: Explanation) => void
  mousePosition?: { x: number; y: number } | null
  cachedExplanation?: string | null
  popupRef?: React.RefObject<HTMLDivElement | null>
  loading?: boolean
}

const ExplainPopup = ({
  documentId,
  userId,
  selectedText,
  startIndex,
  endIndex,
  onClose,
  explanationId,
  onSave,
  mousePosition,
  cachedExplanation,
  popupRef,
  loading
}: ExplainPopupProps) => {
  const [editableText, setEditableText] = useState('')
  const [description, setDescription] = useState('')
  // const [loading, setLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [popupPosition, setPopupPosition] = useState({ top: 100, left: 100 })

  const fetchedOnce = useRef<Set<string>>(new Set())


  useEffect(() => {
    if (cachedExplanation && !description) {
      setDescription(cachedExplanation)
    }
  }, [cachedExplanation])
  useEffect(() => {
    if (!selectedText) return

    setEditableText(selectedText)

    const selection = window.getSelection()
    if (selection?.rangeCount) {
      const range = selection.getRangeAt(0)
      const rect = range.getBoundingClientRect()
      setPopupPosition({
        top: rect.bottom + window.scrollY + 10,
        left: rect.left + window.scrollX
      })
    } else if (mousePosition) {
      setPopupPosition({
        top: mousePosition.y + 20,
        left: mousePosition.x
      })
    }

    if (explanationId && fetchedOnce.current.has(explanationId)) return

    if (explanationId && cachedExplanation) {
      setDescription(cachedExplanation)
      fetchedOnce.current.add(explanationId)
      return
    }

    if (explanationId) {
      fetchSavedExplanation(explanationId)
      fetchedOnce.current.add(explanationId)
    }
  }, [selectedText, explanationId, cachedExplanation, mousePosition])

  // const fetchExplanation = async () => {
  //   setLoading(true)
  //   try {
  //     const res = await fetch('/api/openai', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({
  //         prompt: `Explain the following phrase in about 60 words:\n\n"${selectedText}"`
  //       })
  //     })

  //     const data = await res.json()
  //     if (data.success && data.result) {
  //       setDescription(data.result)
  //       await handleSaveExplanation(data.result)
  //     } else {
  //       setDescription('Failed to fetch explanation.')
  //     }
  //   } catch (err) {
  //     console.error('Fetch explanation error:', err)
  //     setDescription('Error fetching explanation.')
  //   } finally {
  //     setLoading(false)
  //     setIsEditing(false)
  //   }
  // }
  const fetchExplanation = async () => {
    try {
      const res = await fetch('/api/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Explain the following phrase in about 60 words:\n\n"${selectedText}"`
        })
      })
  
      const data = await res.json()
      if (data.success && data.result) {
        setDescription(data.result)
        await handleSaveExplanation(data.result)
      } else {
        setDescription('Failed to fetch explanation.')
      }
    } catch (err) {
      console.error('Fetch explanation error:', err)
      setDescription('Error fetching explanation.')
    } finally {
      setIsEditing(false)
    }
  }
  

  const fetchSavedExplanation = async (id: string) => {
    try {
      const res = await fetch(
        `/api/editor/${documentId}/explain/${explanationId}`
      )
      const data = await res.json()

      if (!res.ok || !data?.explanation?.explanation) {
        throw new Error('Explanation not found')
      }

      setDescription(data.explanation.explanation)
    } catch (err) {
      console.error('Failed to load saved explanation:', err)
      setDescription('Error loading explanation.')
    }
  }

  const handleSaveExplanation = async (overrideDescription?: string) => {
    const explanationToSave = overrideDescription ?? description

    if (!selectedText || !explanationToSave || !documentId || !userId) return

    try {
      const start = Math.min(startIndex, endIndex)
      const end = Math.max(startIndex, endIndex)

      const res = await fetch(`/api/editor/${documentId}/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          originalText: selectedText,
          explanation: explanationToSave,
          startIndex: start,
          endIndex: end,
          createdBy: userId
        })
      })

      const data = await res.json()

      if (res.ok && data?.data) {
        onSave?.(data.data)
      } else {
        console.error('Failed to save explanation:', data.message)
      }
    } catch (err) {
      console.error('Error saving explanation:', err)
    }
  }

  const handleClose = () => {
    onClose()
    setEditableText('')
    setDescription('')
    setIsEditing(false)
  }

  useEffect(() => {
    if (!isEditing && description && editableText) {
      const timeoutId = setTimeout(() => {
        handleSaveExplanation().catch(err =>
          console.error('Autosave failed:', err)
        )
      }, 1500)

      return () => clearTimeout(timeoutId)
    }
  }, [description, isEditing, editableText])

  return (
    <div
      ref={popupRef}
      className='absolute explain-popup z-50 w-[90%] md:w-[580px] rounded-2xl shadow-lg bg-white border border-gray-200'
      style={{ top: popupPosition.top, left: popupPosition.left }}
    >
      <div className='flex justify-between items-center px-4 pt-4'>
        <div className='flex gap-2 text-sm font-semibold'>
          <button className='px-3 py-1 rounded-full bg-red-500 text-white'>
            Definition
          </button>
          <button className='px-3 py-1 text-gray-600 hover:text-black'>
            Context
          </button>
          <button className='px-3 py-1 text-gray-600 hover:text-black'>
            Image
          </button>
        </div>
        <button
          onClick={handleClose}
          className='text-sm text-gray-400 hover:text-black'
        >
          <FaTimes />
        </button>
      </div>

      <div className='px-4 py-2'>
        <h2 className='text-xl font-bold text-gray-800 mt-2 mb-2'>
          {editableText}
        </h2>

        {isEditing ? (
          <textarea
            className='w-full p-2 border rounded-md text-sm'
            rows={5}
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        ) : (
          <p className='text-gray-700 text-base leading-relaxed mb-4'>
            {loading ? 'Loading...' : description}
          </p>
        )}
      </div>

      <div className='grid grid-cols-2 gap-4 justify-between items-center px-4 py-4 border-t'>
        <button
          onClick={fetchExplanation}
          disabled={loading}
          className='flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-red-500 to-orange-400 hover:from-red-600 hover:to-orange-500 transition'
        >
          <FaRedo className='text-sm' />
          Regenerate
        </button>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className='flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-500 border border-red-400 rounded-full hover:bg-red-50 transition'
        >
          <FaEdit className='text-sm' />
          {isEditing ? 'Done' : 'Edit'}
        </button>
      </div>
    </div>
  )
}

export default ExplainPopup
