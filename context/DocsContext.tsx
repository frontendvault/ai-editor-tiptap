'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export interface DocType {
  _id: string
  title: string
  content: object
  permissions: string[]
}

interface DocsContextType {
  docs: DocType[]
  setDocs: React.Dispatch<React.SetStateAction<DocType[]>>
  currentDocTitle: string
  setCurrentDocTitle: React.Dispatch<React.SetStateAction<string>>
}

const DocsContext = createContext<DocsContextType | undefined>(undefined)

export const DocsProvider = ({ children }: { children: React.ReactNode }) => {
  const [docs, setDocs] = useState<DocType[]>([])
  const [currentDocTitle, setCurrentDocTitle] = useState<string>('')

  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const res = await fetch('/api/docs', {
          method: 'GET',
          credentials: 'include'
        })
        console.log('Docs fetch status:', res.status)

        const data = await res.json()
        console.log('Docs fetched:', data)

        if (res.ok && data.success && data.data) {
          setDocs(data.data)
        } else {
          console.error('Docs fetch error:', data.message)
        }
      } catch (err) {
        console.error('Failed to load docs:', err)
      }
    }

    fetchDocs()
  }, [])

  return (
    <DocsContext.Provider
      value={{ docs, setDocs, currentDocTitle, setCurrentDocTitle }}
    >
      {children}
    </DocsContext.Provider>
  )
}

export const useDocs = () => {
  const context = useContext(DocsContext)
  if (!context) {
    throw new Error('useDocs must be used within a DocsProvider')
  }
  return context
}
