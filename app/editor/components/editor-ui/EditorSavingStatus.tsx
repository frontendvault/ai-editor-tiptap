
'use client'

import React from 'react'

interface EditorSavingStatusProps {
  saving: boolean
  message: string | null
}

const EditorSavingStatus: React.FC<EditorSavingStatusProps> = ({
  saving,
  message
}) => {
  return (
    <>
      {saving && <p className='text-sm text-gray-400 mt-2'>Saving...</p>}
      {message && (
        <p
          className={`text-sm mt-1 ${
            message.startsWith(' ✅') ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {message}
        </p>
      )}
    </>
  )
}

export default EditorSavingStatus