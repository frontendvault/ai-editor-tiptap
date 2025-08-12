import React from 'react'
import Tabs from '../../../components/ui/Tabs' 
import Security from '../profile/Security'
import Privacy from '../profile/Privacy'
import Terms from '../profile/Terms'
import Profile from '../profile/Profile'
import { FaUser } from 'react-icons/fa'
import { AiOutlineSafetyCertificate } from 'react-icons/ai'
import { SlLock } from 'react-icons/sl'
import { FaRegFileLines } from 'react-icons/fa6'

const ProfileSetting = () => {
  const tabData = [
    {
      id: '1',
      icon: <FaUser />,
      label: 'Account',
      content: <Profile />
    },
    {
      id: '2',
      icon: <AiOutlineSafetyCertificate />,
      label: 'Security',
      content: <Security />
    },
    {
      id: '3',
      icon: <SlLock />,
      label: 'Privacy',
      content: <Privacy />
    },
    {
      id: '4',
      icon: <FaRegFileLines />,
      label: 'Terms',
      content: <Terms />
    }
  ]

  return <Tabs tabs={tabData} />
}

export default ProfileSetting
