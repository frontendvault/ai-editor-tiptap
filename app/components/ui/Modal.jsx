import React from 'react'
import * as motion from 'motion/react-client'
import { FaTimes } from 'react-icons/fa'

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null

  return (
    <div
      className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50'

    >
      <motion.div className='bg-white p-6 md:rounded-lg  w-[80%] md:w-[80%] lg:w-[50%] relative  top-[95px] md:top-[auto] md:h-auto'
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
            }}
      >
        <button
          onClick={onClose}
          
          className='absolute top-3 right-3 text-gray-600 hover:text-black '
        >
          <FaTimes size={20} className='text-orange-500'/>
        </button>
        {children}
      </motion.div>
    </div>
  )
}

export default Modal
