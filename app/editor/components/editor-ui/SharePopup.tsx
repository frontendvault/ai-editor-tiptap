'use client'

import { useState } from 'react'

interface Props {
  docId: string
  onClose: () => void
}

const SharePopup = ({ docId, onClose }: Props) => {
  const [email, setEmail] = useState('')
  const [access, setAccess] = useState<'read' | 'write'>('read')
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)

  const handleShare = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage('Please enter a valid email address')
      setIsSuccess(false)
      return
    }

    try {
      setLoading(true)

      const res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'share',
          docId,
          email,
          access
        })
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setMessage('Shared successfully')
        setIsSuccess(true)
        setTimeout(() => handleClose(), 1500)
      } else {
        setMessage(data.message || 'Failed to share')
        setIsSuccess(false)
      }
    } catch (err) {
      setMessage('Error sharing document')
      setIsSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setEmail('')
    setAccess('read')
    setMessage('')
    setIsSuccess(null)
    onClose()
  }

  return (
    <div className='fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50'>
      <div className='bg-white p-6 rounded-lg w-[400px] shadow-xl'>
        <h2 className='text-xl font-semibold mb-4 text-gray-800'>
          Share Document
        </h2>

        <input
          type='email'
          placeholder='Recipient email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          className='w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring focus:border-blue-400'
        />

        <select
          value={access}
          onChange={e => setAccess(e.target.value as 'read' | 'write')}
          className='w-full p-2 border border-gray-300 rounded mb-4'
        >
          <option value='read'>Read-only</option>
          <option value='write'>Read &amp; Write</option>
        </select>

        <div className='flex justify-end gap-2'>
          <button
            onClick={handleShare}
            disabled={loading}
            className={`px-4 py-2 bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white rounded-full transition ${
              loading ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Sharing...' : 'Share'}
          </button>
          <button
            onClick={handleClose}
            className='px-4 py-2 border border-gray-400 text-gray-700 rounded-full hover:bg-gray-100'
          >
            Cancel
          </button>
        </div>

        {message && (
          <p
            className={`mt-4 text-sm text-center ${
              isSuccess ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  )
}

export default SharePopup
