

'use client'

import { use } from 'react'
import DashboardLayout from '../DashboardLayout'

export default function EditorLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params) 

  return <DashboardLayout docId={id}>{children}</DashboardLayout>
}
