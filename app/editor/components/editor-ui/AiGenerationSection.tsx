
'use client'

import React from 'react'

interface AiGenerationSectionProps {
  prompt: string
  setPrompt: (prompt: string) => void
  loadingAI: boolean
  onGenerateContent: () => Promise<void> 
}

const AiGenerationSection: React.FC<AiGenerationSectionProps> = ({
  prompt,
  setPrompt,
  loadingAI,
  onGenerateContent
}) => {
  return (
    <div className='mb-4 flex items-center gap-3'>
      <input
        type='text'
        placeholder='Ask AI to generate text...'
        className='flex-1 px-4 py-2 border border-gray-300 rounded-md'
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
      />

      <button
        onClick={onGenerateContent}
        disabled={loadingAI}
        className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white px-4 py-2 rounded-md hover:bg-[#a0832f] transition'
      >
        {loadingAI ? 'Generating...' : 'Search'}
      </button>
    </div>
  )
}

export default AiGenerationSection