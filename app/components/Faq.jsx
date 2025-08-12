'use client'
import { useState, useRef } from 'react'

const Faq = () => {
  const [openItem, setOpenItem] = useState(null)
  const contentRefs = useRef([])

  const faqs = [
    {
      question: 'What makes this different from PowerPoint or Google Slides?',
      answer:
        "Everything. This isn't just a tool to organize your ideas—it's a platform to transform them. We use AI to help you craft lessons that are visually stunning and built for engagement."
    },
    {
      question: 'Do I need to know about AI or other technology to use this?',
      answer:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti quibusdam eos excepturi, ex quisquam quaerat fugit dolor voluptatum doloribus minima!'
    },
    {
      question:
        'Can I track what my students are engaging with most—for example peak usage?',
      answer:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti quibusdam eos excepturi, ex quisquam quaerat fugit dolor voluptatum doloribus minima!'
    },
    {
      question: 'What if I want to make changes after sharing my presentation?',
      answer:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti quibusdam eos excepturi, ex quisquam quaerat fugit dolor voluptatum doloribus minima!'
    },
    {
      question: 'Does your platform work for all learning styles?',
      answer:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti quibusdam eos excepturi, ex quisquam quaerat fugit dolor voluptatum doloribus minima!'
    }
  ]

  const handleToggle = index => {
    setOpenItem(openItem === index ? null : index)
  }

  return (
    <div className='container mx-auto px-6 py-24'>
      <h2 className='faq text-[25px] md:text-5xl font-semibold text-center mb-10 md:mb-20'>
        Frequently Asked{' '}
        <span className=' -ml-3 paint-effect-sm paint-effect-sm-bg-right text-white'>
          Questions
        </span>
      </h2>
      <div className='space-y-4'>
        {faqs.map((faq, index) => (
          <div key={index} className='border-b py-3'>
            {/* Question Section */}
            <div
              className='flex justify-between items-center cursor-pointer text-xl'
              onClick={() => handleToggle(index)}
            >
              <span
                className={`${
                  openItem === index ? 'text-red-600' : 'text-black'
                } text-lg md:text-2xl w-[80%]`}
              >
                {faq.question}
              </span>
              <span
                className={`${
                  openItem === index
                    ? 'border-orange-500 text-orange-500'
                    : 'border-gray-400 text-gray-400'
                } flex items-center justify-center text-3xl md:text-2xl border h-7 w-7 rounded-full pb-1 md:pb-[1px]`}
              >
                {openItem === index ? '-' : '+'}
              </span>
            </div>

            {/* Answer Section with Smooth Slide Effect */}
            <div
              ref={el => (contentRefs.current[index] = el)}
              className='overflow-hidden transition-all duration-500 ease-in-out'
              style={{
                height:
                  openItem === index
                    ? `${contentRefs.current[index]?.scrollHeight}px`
                    : '0px',
                opacity: openItem === index ? 1 : 0
              }}
            >
              <p className='mt-2 text-gray-600 md:w-[600px]'>
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Faq
