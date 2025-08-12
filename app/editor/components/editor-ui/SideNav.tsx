'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  FaEllipsisV,
  FaFile,
  FaTrash
} from 'react-icons/fa'
import { GrUploadOption } from 'react-icons/gr'
import { TbFileDescription } from 'react-icons/tb'
import React, { useState } from 'react'
import { useDocs } from '@/context/DocsContext'
import { useRouter } from 'next/navigation'

interface SideNavProps {
  isOpen: boolean
  toggleSidebar: () => void
}

const SideNav: React.FC<SideNavProps> = ({ isOpen, toggleSidebar }) => {
  const { docs, setDocs } = useDocs()
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)
  const router = useRouter()

  const handleDelete = async (docId: string) => {
    try {
      const res = await fetch(`/api/docs/${docId}`, {
        method: 'DELETE'
      })

      const data = await res.json()

      if (data.success) {
        setDocs(prev => prev.filter(doc => doc._id !== docId))
        setDropdownOpen(null)
      } else {
        console.log('Delete failed:', data.message)
      }
    } catch (err) {
      console.log('Failed to delete document', err)
    }
  }


  return (
    <aside
      className={`bg-gray-900 text-white h-screen fixed transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-[0]'
      } overflow-hidden`}
    >
      <div className='flex justify-between items-center p-4'>
        <div className={`${isOpen ? 'block' : 'hidden'}`}>
          <Link href='/editor'>
            <Image src='/learnza-logo.svg' height={39} width={195} alt='Logo' />
          </Link>
        </div>
      </div>

      <div className={`p-4 transition-all duration-300 ${isOpen ? 'block' : 'hidden'}`}>
        <div className='flex space-x-2'>
          <Link href="/editor"
            // onClick={handleCreateNew}
            className='flex items-center justify-center bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] px-4 py-2 rounded-full w-full'
          >
            Create New &nbsp; <FaFile size={20} />
          </Link>
        </div>

        <div className='mt-8'>
          <p className='text-sm font-semibold mb-4'>List of Documents</p>
          <ul className='space-y-4'>
            {docs.length > 0 ? (
              docs.map(doc => (
                <li key={doc._id} className='relative group'>
                  <div className='flex justify-between items-center text-sm'>
                    <Link
                      href={`/editor/${doc._id}`}
                      className='flex items-center space-x-2 hover:text-yellow-400'
                    >
                      <TbFileDescription />
                      <span className='first-letter:uppercase lowercase'>{doc.title?.trim() ? doc.title.slice(0, 24) : 'Untitled'}</span>

                    </Link>

                    <div className='relative'>
                      <button
                        onClick={() =>
                          setDropdownOpen(prev =>
                            prev === doc._id ? null : doc._id
                          )
                        }
                        className='ml-2 text-gray-400 hover:text-white'
                      >
                        <FaEllipsisV />
                      </button>

                      {dropdownOpen === doc._id && (
                        <div className='absolute right-0 mt-2 w-28 bg-gray-600 rounded-md shadow-md z-10'>
                          <button
                            onClick={() => handleDelete(doc._id)}
                            className='flex w-full items-center justify-center p-2 text-sm text-gray-300'
                          >
                            Delete <FaTrash className='ml-2' />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <li className='text-xs text-gray-400'>No documents yet.</li>
            )}
          </ul>
        </div>

        <div className='mt-6'>
          <p className='text-sm font-semibold mb-4'>Group</p>
          <ul className='space-y-4 text-sm'>
            <li>
              <Link href='#'>Economics</Link>
            </li>
            <li>
              <Link href='#'>English</Link>
            </li>
            <li>
              <Link href='#'>Math</Link>
            </li>
          </ul>
        </div>

        <button className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] px-4 py-3 flex items-center rounded-full w-full justify-center mt-6'>
          <GrUploadOption className='mr-2' /> Upgrade Plan
        </button>
      </div>
    </aside>
  )
}

export default SideNav


