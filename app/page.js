'use client'
import React from 'react'
 import BetterWayToTeach from './components/BetterWayTeach'
import Faq from './components/Faq'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import LearningProblemToday from './components/LearningProblemToday'
import StudentsTeachers from './components/StudentsTeachers'
import WhyItWorks from './components/WhyItWorks'
import WhyWait from './components/WhyWait'
import LandingLayout from './landingLayout'

const Home = () => {
  return (
    <LandingLayout>
      <Hero />
      <BetterWayToTeach/>
      <HowItWorks />
      <LearningProblemToday />
      <WhyItWorks />
      <StudentsTeachers />
      <Faq />
      <WhyWait />
    </LandingLayout>
  )
}

export default Home
