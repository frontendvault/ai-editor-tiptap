
'use client'

import { useState } from 'react'
import ProfileSetting from './ProfileSetting'
import Modal from '../../../components/ui/Modal'
import { FaPlus, FaUserCircle } from 'react-icons/fa'
import { useEditorStore } from '../../../../context/editorStore'
import AiChatButton from '../aichat/AiChatButton'
import SharePopup from './SharePopup'
import { useDocs } from '@/context/DocsContext'

interface TopNavProps {
  toggleSidebar: () => void
  docId: string
}

const TopNav: React.FC<TopNavProps> = ({
  toggleSidebar,
  docId,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showSharePopup, setShowSharePopup] = useState(false)

  const { content } = useEditorStore()
  const { currentDocTitle } = useDocs()


  return (
    <>
      <div className='flex items-center justify-between bg-white text-white p-4'>
        <button onClick={toggleSidebar}>
          <img src='/dashboard-hamburger.svg' alt='Menu' />
        </button>

        <div className='flex items-center justify-end'>
          <button
            onClick={() => setShowSharePopup(true)}
            className='flex items-center px-3 py-2 mr-2 text-base text-[#06071B] border border-orange-500 rounded-lg'
          >
            <svg className='mr-2' width='20' height='20' fill='none'>
              <path
                d='M10.5932 4.73843C4.72178 5.04419 0 9.91755 0 15.8634V20.0068L1.48246 16.5556C3.23576 13.0497 6.71443 10.8079 10.5932 10.6018V15.344L19.9999 7.65464L10.5932 -0.00683594V4.73843Z'
                fill='url(#paint0_linear_12676_1976)'
              />
              <defs>
                <linearGradient
                  id='paint0_linear_12676_1976'
                  x1='4.26827'
                  y1='-0.00683596'
                  x2='18.4666'
                  y2='3.60785'
                  gradientUnits='userSpaceOnUse'
                >
                  <stop stopColor='#FD5662' />
                  <stop offset='1' stopColor='#FDBD66' />
                </linearGradient>
              </defs>
            </svg>
            <span className='hidden md:flex'>Share</span>
          </button>

       
          {docId && (
            <AiChatButton
              content={content}
              documentId={docId}
              documentTitle={currentDocTitle.slice(0, 20)}
            />
          )}

          <a
            onClick={() => setIsModalOpen(true)}
            className='relative cursor-pointer p-[6px] text-gray-600 rounded-lg border border-orange-500'
          >
            <FaUserCircle className='text-red-300 text-3xl' />
          </a>
        </div>
      </div>

      {showSharePopup && docId && (
        <SharePopup docId={docId} onClose={() => setShowSharePopup(false)} />
      )}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ProfileSetting />
      </Modal>
    </>
  )
}

export default TopNav
