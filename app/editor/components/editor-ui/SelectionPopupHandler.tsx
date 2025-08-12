'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import ExplainPopup from './ExplainPopup'

interface Explanation {
  _id?: string
  originalText: string
  explanation: string
  startIndex: number
  endIndex: number
  createdBy: string
}

interface SelectionPopupHandlerProps {
  documentId: string
  userId?: string
  onNewExplanation?: (ex: Explanation) => void
  selectionFrom: number
  selectionTo: number
  selectedText: string
  showPopup: boolean
  setShowPopup: (val: boolean) => void 
  onClose: () => void
  explanationId?: string | null
  mousePosition?: { x: number; y: number } | null
}

const SelectionPopupHandler = ({
  documentId,
  userId,
  onNewExplanation,
  selectionFrom,
  selectionTo,
  selectedText,
  showPopup,
  setShowPopup,
  onClose,
  explanationId: propExplanationId,
  mousePosition,
}: SelectionPopupHandlerProps) => {
  const [popupText, setPopupText] = useState('')
  const [popupPosition, setPopupPosition] = useState<{ x: number; y: number } | null>(null)
  const [explanationId, setExplanationId] = useState<string | null>(propExplanationId || null)

  const explanationCache = useRef<Map<string, string>>(new Map())
  const popupRef = useRef<HTMLDivElement>(null)
  const [explanation, setExplanation] = useState<string | null>(null)

  const [rangeFrom, setRangeFrom] = useState(selectionFrom)
  const [rangeTo, setRangeTo] = useState(selectionTo)
  const [loading, setLoading] = useState(false)


  const hidePopup = () => {
    setPopupText('')
    setExplanationId(null)
    setPopupPosition(null)
    setExplanation(null)
    setShowPopup(false) 
  }

  // const fetchExplanationById = async (id: string) => {
  //   if (!id || !documentId) return
  //   if (explanationCache.current.has(id)) {
  //     setExplanation(explanationCache.current.get(id)!)
  //     return
  //   }

  //   try {
  //     const res = await fetch(`/api/editor/${documentId}/explain/${id}`)
  //     const data = await res.json()
  //     if (res.ok && data?.explanation?.explanation) {
  //       explanationCache.current.set(id, data.explanation.explanation)
  //       setExplanation(data.explanation.explanation)
  //     }
  //   } catch (err) {
  //     console.error('[Expand] Explanation fetch error:', err)
  //   }
  // }
  const fetchExplanationById = async (id: string) => {
    if (!id || !documentId) return
  
    // ✅ Start loading
    setExplanation('') // Optional: clear text
    setLoading(true)   // 👈 ADD THIS LINE
  
    if (explanationCache.current.has(id)) {
      setExplanation(explanationCache.current.get(id)!)
      setLoading(false) // ✅ Stop loading
      return
    }
  
    try {
      const res = await fetch(`/api/editor/${documentId}/explain/${id}`)
      const data = await res.json()
      if (res.ok && data?.explanation?.explanation) {
        explanationCache.current.set(id, data.explanation.explanation)
        setExplanation(data.explanation.explanation)
      }
    } catch (err) {
      console.error('[Expand] Explanation fetch error:', err)
    } finally {
      setLoading(false) // ✅ Ensure loading stops
    }
  }
  

  const handleGenerateExplanation = async (
    selectedText: string,
    startIndex: number,
    endIndex: number
  ) => {
    if (!selectedText || !userId || !documentId) return
  
    try {
      const aiRes = await fetch('/api/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Explain the following phrase in no more than 60 words:\n\n"${selectedText}"`,
        }),
      })
  
      const aiData = await aiRes.json()
      if (!aiRes.ok || !aiData.result) throw new Error('AI failed')
  
      const res = await fetch(`/api/editor/${documentId}/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          documentId,
          originalText: selectedText,
          explanation: aiData.result,
          startIndex,
          endIndex,
        }),
      })
  
      const data = await res.json()
  
      if (res.ok && data?.data) {
        const ex = data.data
        setExplanation(ex.explanation)
        setExplanationId(ex._id)
        onNewExplanation?.(ex)
      } else {
        setExplanation(aiData.result)
      }
    } catch (err) {
      console.error('[Popup] Explanation generation failed:', err)
    }
  }
  useEffect(() => {
    
    const handleExpandRequest = (e: Event) => {
      const detail = (e as CustomEvent).detail
    
      if (!detail?.text || !detail.documentId) {
        console.warn('[Expand] Missing text or documentId')
        return
      }
    
      // console.log('[SelectionPopupHandler] expand-request received:', detail)
    
      setPopupText(detail.text)
      setPopupPosition({ x: detail.x, y: detail.y })
      setExplanationId(detail.explanationId ?? null)
      setExplanation(null)
      setRangeFrom(detail.selectionFrom)   // ✅ NEW: store selection range
      setRangeTo(detail.selectionTo)
      setShowPopup(true)
    
      if (detail.explanationId) {
        fetchExplanationById(detail.explanationId)
      } else {
        handleGenerateExplanation(detail.text, detail.selectionFrom, detail.selectionTo)
      }
    }

    window.addEventListener('expand-request', handleExpandRequest)
    return () => window.removeEventListener('expand-request', handleExpandRequest)
  }, [])

  useEffect(() => {
    const handleHighlightHover = (e: Event) => {
      const detail = (e as CustomEvent).detail
      setExplanationId(detail.explanationId)
      setPopupText(detail.text)
      setPopupPosition({ x: detail.mouseX, y: detail.mouseY })
      setExplanation(null) 
    }

    window.addEventListener('highlight-hover', handleHighlightHover)
    return () => window.removeEventListener('highlight-hover', handleHighlightHover)
  }, [])
  useEffect(() => {
    if (explanationId && !explanationCache.current.has(explanationId)) {
      fetchExplanationById(explanationId)
    } else if (explanationId) {
      setExplanation(explanationCache.current.get(explanationId)!)
    }
  }, [explanationId])
  
  const cachedExplanation = useMemo(() => {
    return explanationId ? explanationCache.current.get(explanationId) : null
  }, [explanationId])

  const finalText = popupText || selectedText
  const finalPosition = popupPosition || mousePosition || null


  const shouldRender = showPopup && userId

  if (!shouldRender) return null


  return (
    <ExplainPopup
      documentId={documentId}
      userId={userId}
      selectedText={finalText}
      startIndex={selectionFrom}
      endIndex={selectionTo}
      cachedExplanation={cachedExplanation || explanation}
      explanationId={explanationId}
      onClose={hidePopup}
      onSave={(ex) => {
        onNewExplanation?.(ex)
        explanationCache.current.set(ex._id!, ex.explanation)
        setExplanation(ex.explanation)
        setExplanationId(ex._id!)
      }}
      mousePosition={finalPosition}
      popupRef={popupRef}
      loading={loading}
    />
  )
}

export default SelectionPopupHandler

