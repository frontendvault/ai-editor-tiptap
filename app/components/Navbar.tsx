'use client'

import Link from 'next/link'
import { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'
import Modal from './ui/Modal'
import AuthForm from './auth/authForm'
import { useSession, signOut } from 'next-auth/react'
import { usePathname } from 'next/navigation'

const Navbar = () => {
  const { data: session, status } = useSession()
  const pathname = usePathname()

  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [authType, setAuthType] = useState<'login' | 'register'>('login')

  const handleNavLinkClick = () => {
    setIsOpen(false)
  }

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '' },
    { name: 'Editor', href: '/editor' },
    { name: 'Document', href: '' },
    { name: 'Resources', href: '' },
    { name: 'Contact', href: '' }
  ]

  return (
    <>
      <nav className='absolute w-full z-50 bg-black bg-opacity-80 border-b border-gray-800'>
        <div className='container mx-auto px-4'>
          <div className='flex justify-between items-center py-4'>
            <div className='text-2xl font-bold text-blue-600'>
              <Link href='/'>
                <img
                  src='/learnza-logo.svg'
                  alt='Learnza AI'
                  width={195}
                  height={39}
                />
              </Link>
            </div>

            <div className='hidden md:flex space-x-6 text-base text-white'>
              {navItems.map(item => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`transition-all duration-300 opacity-70 hover:opacity-100 ${
                    pathname === item.href
                      ? 'text-transparent bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text'
                      : 'hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-300 hover:bg-clip-text hover:text-transparent'
                  }`}
                  onClick={handleNavLinkClick}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className='hidden md:flex space-x-4'>
              {session?.user ? (
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className='px-4 py-2 text-white bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] rounded-full '
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setAuthType('login')
                      setIsModalOpen(true)
                    }}
                    className='px-4 py-2 text-white transition duration-200 rounded-full hover:bg-gradient-to-r hover:from-orange-600 hover:to-orange-300'
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setAuthType('register')
                      setIsModalOpen(true)
                    }}
                    className='px-5 py-2 rounded-full text-white border border-orange-500 hover:bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66]'
                  >
                    Register
                  </button>
                </>
              )}
            </div>

            <button
              className='md:hidden focus:outline-none text-white'
              onClick={() => setIsOpen(!isOpen)}
            >
              <img
                src='/dashboard-hamburger.svg'
                alt='menu'
                className='hamburger-sm'
              />
            </button>
          </div>
        </div>

        {isOpen && (
          <div className='fixed inset-0 bg-black bg-opacity-90 flex flex-col justify-center items-center space-y-6 text-white text-lg z-50 transition-opacity duration-300'>
            <button
              className='absolute top-6 right-6 text-white text-3xl focus:outline-none'
              onClick={() => setIsOpen(false)}
            >
              <IoClose className='text-orange-500' />
            </button>

            {navItems.map(item => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-all text-lg font-medium ${
                  pathname === item.href
                    ? 'text-transparent bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text'
                    : 'hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-300 hover:bg-clip-text hover:text-transparent'
                }`}
                onClick={handleNavLinkClick}
              >
                {item.name}
              </Link>
            ))}

            <div className='flex flex-col w-2/3 space-y-4'>
              {session?.user ? (
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className='w-full py-3 bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white rounded-lg text-lg hover:bg-orange-700 transition'
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setAuthType('login')
                      setIsModalOpen(true)
                      setIsOpen(false)
                    }}
                    className='w-full py-3 border border-orange-600 rounded-lg text-lg hover:bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66] hover:text-white transition'
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setAuthType('register')
                      setIsModalOpen(true)
                      setIsOpen(false)
                    }}
                    className='w-full py-3 bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white rounded-lg text-lg hover:bg-orange-700 transition'
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AuthForm type={authType} />
      </Modal>
    </>
  )
}

export default Navbar

// 'use client'

// import Link from 'next/link'
// import { useState } from 'react'
// import { FaBars } from 'react-icons/fa'
// import { IoClose } from 'react-icons/io5'
// import Modal from './ui/Modal'
// import AuthForm from './auth/authForm'
// import { useSession, signOut } from 'next-auth/react'

// const Navbar = () => {
//   const { data: session, status } = useSession()

//   const [isOpen, setIsOpen] = useState<boolean>(false)
//   const [activeLink, setActiveLink] = useState<string>('home')
//   const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
//   const [authType, setAuthType] = useState<'login' | 'register'>('login')

//   const handleLinkClick = (link: string) => {
//     setActiveLink(link)
//     setIsOpen(false)
//   }

//   return (
//     <>
//       <nav className='absolute w-full z-50 bg-black bg-opacity-80 border-b border-gray-800'>
//         <div className='container mx-auto px-4'>
//           <div className='flex justify-between items-center py-4'>
//             <div className='text-2xl font-bold text-blue-600'>
//               <Link href='/'>
//                 <img
//                   src='/learnza-logo.svg'
//                   alt='Learnza AI'
//                   width={195}
//                   height={39}
//                 />
//               </Link>
//             </div>

//             <div className='hidden md:flex space-x-6 text-base text-white'>
//               {[
//                 'home',
//                 'about',
//                 'Editor',
//                 'document',
//                 'resources',
//                 'contact'
//               ].map(item => (
//                 <a
//                   key={item}
//                   href='#'
//                   className={`transition-all duration-300 opacity-70 hover:opacity-100 ${
//                     activeLink === item
//                       ? 'text-transparent bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text'
//                       : 'hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-300 hover:bg-clip-text hover:text-transparent'
//                   }`}
//                   onClick={() => handleLinkClick(item)}
//                 >
//                   {item.charAt(0).toUpperCase() + item.slice(1)}
//                 </a>
//               ))}
//             </div>

//             <div className='hidden md:flex space-x-4'>
//               {session?.user ? (
//                 <button
//                   onClick={() => signOut({ callbackUrl: '/' })}
//                   className='px-4 py-2 text-white bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] rounded-full '
//                 >
//                   Logout
//                 </button>
//               ) : (
//                 <>
//                   <button
//                     onClick={() => {
//                       setAuthType('login')
//                       setIsModalOpen(true)
//                     }}
//                     className='px-4 py-2 text-white transition duration-200 rounded-full hover:bg-gradient-to-r hover:from-orange-600 hover:to-orange-300'
//                   >
//                     Login
//                   </button>
//                   <button
//                     onClick={() => {
//                       setAuthType('register')
//                       setIsModalOpen(true)
//                     }}
//                     className='px-5 py-2 rounded-full text-white border border-orange-500 hover:bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66]'
//                   >
//                     Register
//                   </button>
//                 </>
//               )}
//             </div>

//             <button
//               className='md:hidden focus:outline-none text-white'
//               onClick={() => setIsOpen(!isOpen)}
//             >
//               <img
//                 src='/dashboard-hamburger.svg'
//                 alt='menu'
//                 className='hamburger-sm'
//               />
//             </button>
//           </div>
//         </div>

//         {isOpen && (
//           <div className='fixed inset-0 bg-black bg-opacity-90 flex flex-col justify-center items-center space-y-6 text-white text-lg z-50 transition-opacity duration-300'>
//             <button
//               className='absolute top-6 right-6 text-white text-3xl focus:outline-none'
//               onClick={() => setIsOpen(false)}
//             >
//               <IoClose className='text-orange-500' />
//             </button>

//             {[
//               'home',
//               'about',
//               'Editor',
//               'document',
//               'resources',
//               'contact'
//             ].map(item => (
//               <a
//                 key={item}
//                 href='#'
//                 className={`transition-all text-lg font-medium ${
//                   activeLink === item
//                     ? 'text-transparent bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text'
//                     : 'hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-300 hover:bg-clip-text hover:text-transparent'
//                 }`}
//                 onClick={() => handleLinkClick(item)}
//               >
//                 {item.charAt(0).toUpperCase() + item.slice(1)}
//               </a>
//             ))}

//             <div className='flex flex-col w-2/3 space-y-4'>
//               <button
//                 onClick={() => {
//                   setAuthType('login')
//                   setIsModalOpen(true)
//                   setIsOpen(false)
//                 }}
//                 className='w-full py-3 border border-orange-600 rounded-lg text-lg hover:bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66] hover:text-white transition'
//               >
//                 Login
//               </button>
//               <button
//                 onClick={() => {
//                   setAuthType('register')
//                   setIsModalOpen(true)
//                   setIsOpen(false)
//                 }}
//                 className='w-full py-3 bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white rounded-lg text-lg hover:bg-orange-700 transition'
//               >
//                 Register
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Authentication Modal */}
//       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
//         <AuthForm type={authType} />
//       </Modal>
//     </>
//   )
// }

// export default Navbar
