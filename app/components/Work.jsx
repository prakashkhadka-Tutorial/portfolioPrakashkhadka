'use client'
import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { motion } from 'motion/react'

const show = (delay) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: 'easeOut' },
})

const workData = [
  { title: 'Frontend project', description: 'Web Design', bgImage: '/work-1.png' },
  { title: 'Geo based app', description: 'Mobile App', bgImage: '/work-2.png' },
  { title: 'Photography site', description: 'Web Design', bgImage: '/work-3.png' },
  { title: 'UI/UX designing', description: 'UI/UX Design', bgImage: '/work-4.png' },
]

const workStyles = `
  .work-box { background: #fff; color: #111; }

  .work-arrow {
    border: 1px solid #000;
    box-shadow: 2px 2px 0 #000;
    transition: background 0.4s;
  }
  .work-card:hover .work-arrow { background: #bef264; }
  html.dark .work-card img.work-icon { filter: none !important; }

  .show-more { border: 1px solid #374151; transition: all 0.3s; }
  .show-more:hover {
    background: #fcf4ff;
    box-shadow: 4px 4px 0 #000;
    transform: translateY(-3px);
  }
  html.dark .show-more { border-color: #fff; color: #fff; }
  html.dark .show-more:hover { background: #2a004a; box-shadow: 4px 4px 0 #fff; }
`

const Work = () => {
  return (
    <div id='work' className='w-full px-[12%] py-10 scroll-mt-28'>
      <style>{workStyles}</style>

      <motion.h4 {...show(0)} className='text-center mb-2 text-lg font-Ovo'>
        My portfolio
      </motion.h4>
      <motion.h2 {...show(0.2)} className='text-center text-5xl font-Ovo'>
        My latest work
      </motion.h2>
      <motion.p {...show(0.4)} className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        Welcome to my web development portfolio! Explore a collection of
        projects showcasing my expertise in front-end development.
      </motion.p>

      <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] my-10 gap-5'>
        {workData.map(({ title, description, bgImage }, index) => (
          <motion.div key={title} {...show(0.6 + index * 0.3)}>
            <div
              className='work-card group relative aspect-square rounded-lg bg-cover bg-center bg-no-repeat cursor-pointer'
              style={{ backgroundImage: `url(${bgImage})` }}
            >
              <div className='work-box absolute bottom-5 left-1/2 -translate-x-1/2 w-10/12 rounded-md py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7'>
                <div>
                  <h3 className='font-semibold'>{title}</h3>
                  <p className='text-sm'>{description}</p>
                </div>
                <div className='work-arrow w-9 h-9 shrink-0 rounded-full flex items-center justify-center'>
                  <Image src={assets.send_icon} alt='send icon' className='work-icon w-5' />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div {...show(0.3)}>
        <button type='button' className='show-more w-max flex items-center gap-2 mx-auto my-20 px-10 py-3 rounded-full font-Ovo cursor-pointer'>
          Show more
          <Image src={assets.right_arrow_bold} alt='right arrow' className='w-4' />
        </button>
      </motion.div>
    </div>
  )
}

export default Work