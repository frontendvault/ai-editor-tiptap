'use client'

import { ReactNode, useEffect, useState } from 'react'
import TopNav from './components/editor-ui/TopNav'
import SideNav from './components/editor-ui/SideNav'
import { DocsProvider } from '@/context/DocsContext'
// import { SessionProvider } from 'next-auth/react'

interface DashboardLayoutProps {
  children: ReactNode
  docId: string
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  docId
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true)

  //  Detect screen size and default close for mobile
  useEffect(() => {
    const isMobile = window.innerWidth < 768 // tailwind md breakpoint
    setSidebarOpen(!isMobile)
  }, [])

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen)
  }

  return (
    <DocsProvider>
      <div className='h-screen flex flex-col'>
        <div className='flex h-full'>
          <SideNav isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
          <div
            className={`flex-1 transition-all duration-300 ${
              isSidebarOpen ? 'ml-64' : 'ml-0'
            }`}
          >
            <TopNav toggleSidebar={toggleSidebar} docId={docId}  />
            <main>{children}</main>
          </div>
        </div>
      </div>
    </DocsProvider>
  )
}

export default DashboardLayout
