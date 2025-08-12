'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { FiPlus } from 'react-icons/fi'
import { IoIosSend } from 'react-icons/io'
import { RxCross2 } from 'react-icons/rx'
import debounce from 'lodash.debounce'

interface Props {
  content?: string
  onClose: () => void
  documentTitle: string
  documentId: string
}

const ChatWithAi = ({
  content = '',
  onClose,
  documentTitle,
  documentId 
}: Props) => {
  const [query, setQuery] = useState('')
  const [chat, setChat] = useState<{ role: 'user' | 'assistant'; message: string }[]>([])

  const [loading, setLoading] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    // console.log('[ChatWithAi] documentId:', documentId);
    const fetchChat = async () => {
      try {
        const res = await fetch(`/api/editor/${documentId}/ai-chat`)
        const data = await res.json()
  
        if (res.ok && data.success) {
          setChat(data.data || [])
        } else {
          console.warn('[AI Chat] Failed to load chat:', data.message)
        }
      } catch (err) {
        console.error('[AI Chat] Load error:', err)
      }
    }
    fetchChat()

  }, [documentId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat, loading])

  const saveChatToDb = async (message: string, role: 'user' | 'assistant' = 'user') => {
    try {
      const res = await fetch(`/api/editor/${documentId}/ai-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, role })  
      })
  
      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText)
      }
  
      // console.log('[✅ Chat Saved]', { role, message })
    } catch (error) {
      console.error('[❌ Chat Save Error]', error)
    }
  }

  const debouncedSave = useCallback(
    debounce((text: string) => {
      if (text.trim()) {
        saveChatToDb(text, 'user')
      }
    }, 1000),
    [documentId]
  )

  const handleAsk = async () => {
    if (!query.trim()) return
  
    const safeContent = content?.trim() || 'User has no content yet.'
  
    const userMessage = { role: 'user' as const, message: query }
    setChat(prev => [...prev, userMessage])
    await saveChatToDb(query, 'user') 
  
    setQuery('')
    setLoading(true)
  
    try {
      const res = await fetch('/api/chat-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: safeContent, query })
      })
  
      const data = await res.json()
  
      const aiReply = {
        role: 'assistant' as const, 
        message: data.result || data.message || 'AI failed to respond.'
      }
  
      setChat(prev => [...prev, aiReply])
      await saveChatToDb(aiReply.message, 'assistant')
    } catch (err) {
      const errorReply = {
        role: 'assistant' as const, 
        message: 'Error fetching AI response.'
      }
      setChat(prev => [...prev, errorReply])
    } finally {
      setLoading(false)
    }
  }
  

  return (
    <div className='fixed bottom-4 right-4 w-[350px] max-h-[80vh] bg-white rounded-xl shadow-lg border flex flex-col z-50 overflow-hidden text-sm'>
      <div className='bg-white border-b p-3 flex justify-between items-center'>
        <span className='font-semibold text-gray-600 first-letter:uppercase lowercase'>{documentTitle}</span>
        <button onClick={onClose} className='text-gray-500 hover:text-black'>
          <RxCross2 />
        </button>
      </div>

      <div className='flex-1 p-3 space-y-3 overflow-y-auto bg-[#f9f9f9]'>
        {chat.map((item, idx) => (
          <div
          key={idx}
          className={`flex ${
            item.role === 'assistant' ? 'justify-end' : 'justify-start'
          }`}
        >
          <div
            className={`rounded-lg px-4 py-2 max-w-[80%] ${
              item.role === 'assistant'
                ? 'bg-gradient-to-br from-[#FD5E53] to-[#FCA43D] text-white'
                : 'bg-gray-200 text-gray-800'
            }`}
          >
            {item.message}
          </div>
        </div>        
        ))}

        {loading && (
          <div className='flex justify-end'>
            <div className='bg-gradient-to-br from-[#FD5E53] to-[#FCA43D] text-white px-4 py-2 rounded-lg max-w-[80%]'>
              AI is thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className='border-t flex items-center px-3 py-2 bg-white'>
        <button className='text-[#FD5E53] mr-2'>
          <FiPlus size={18} />
        </button>
        <input
          ref={inputRef}
          className='flex-1 text-sm px-3 py-2 border border-gray-300 rounded-full focus:outline-none text-gray-600'
          placeholder='Write here...'
          value={query}
          onChange={e => {
            setQuery(e.target.value)
          }}
          onKeyDown={e => e.key === 'Enter' && handleAsk()}
        />
        <button
          className='ml-2 bg-gradient-to-br from-[#FD5E53] to-[#FCA43D] p-2 rounded-xl text-white disabled:opacity-50'
          onClick={handleAsk}
          disabled={loading}
        >
          <IoIosSend size={18} />
        </button>
      </div>
    </div>
  )
}

export default ChatWithAi