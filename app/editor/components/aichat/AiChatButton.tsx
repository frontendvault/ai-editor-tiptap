'use client'

import { useState } from 'react'
import ChatWithAi from './ChatWithAi'
import Image from 'next/image'

interface AiChatButtonProps {
  content: string
  documentId: string
  documentTitle?: string
}

const AiChatButton = ({ content, documentId, documentTitle = 'Untitled Document' }: AiChatButtonProps) => {
  const [open, setOpen] = useState(false)

  const handleToggle = () => setOpen(prev => !prev)

  return (
    <>
      <button
        className='flex items-center px-3 py-2 text-base text-[#06071B] border border-orange-500 rounded-lg mr-2'
        onClick={handleToggle}
      >
        <Image
          src='/chat-with-ai.svg'
          height={20}
          width={20}
          alt='Chat With AI'
          className='mr-2'
        />
        {open ? 'Close AI Chat' : 'Chat With AI'}
      </button>

      {open && (
        <ChatWithAi
          content={content}
          documentId={documentId} 
          documentTitle={documentTitle}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}

export default AiChatButton
