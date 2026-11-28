import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const EASE = [0.76, 0, 0.24, 1]

// module-level so StrictMode's double mount in dev resumes instead of restarting the bar
let progress = 0

function Preloader({ onDone }) {
  const [count, setCount] = useState(progress)
  const [exiting, setExiting] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (count >= 100) return undefined
    const t = setTimeout(() => {
      setCount(() => {
        progress = Math.min(100, progress + 1)
        return progress
      })
    }, 30)
    return () => clearTimeout(t)
  }, [count])

  useEffect(() => {
    if (count < 100) return undefined
    const start = setTimeout(() => {
      setExiting(true)
      onDone?.()
    }, 600)
    const end = setTimeout(() => {
      progress = 0
      setGone(true)
    }, 1750)
    return () => {
      clearTimeout(start)
      clearTimeout(end)
    }
  }, [count, onDone])

  if (gone) return null

  return (
    <motion.div
      className='fixed inset-0 z-[100] overflow-hidden bg-[#0b0b0b]'
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      animate={exiting ? { clipPath: 'circle(0% at 50% 50%)' } : {}}
      transition={{ duration: 1.05, ease: EASE, delay: 0.4 }}
    >
      <motion.div
        className='absolute inset-0 flex flex-col px-8 py-8 text-white md:px-14 md:py-10'
        animate={exiting ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        {/* top row: kicker left, date-style counter right */}
        <div className='flex items-start justify-between text-xs font-semibold uppercase tracking-[0.22em] text-white/75 md:text-sm md:tracking-[0.18em]'>
          <span>Full Stack &amp; Data</span>
          <span className='flex items-start gap-2 tabular-nums leading-none text-white'>
            <span
              className='font-black normal-case tracking-normal text-red-500 text-[clamp(1.6rem,5vw,3.5rem)]'
            >
              {String(count).padStart(3, '0')}%
            </span>
            <span aria-hidden className='mt-1 text-base md:text-lg text-white/70'>→</span>
          </span>
        </div>

        {/* center poster: giant lowercase word */}
        <div className='flex flex-1 items-center justify-center'>
          <h1 className='m-0 select-none font-black lowercase leading-[0.8] tracking-[-0.05em] text-white text-[clamp(4rem,17vw,15rem)]'>
            portfolio
          </h1>
        </div>

        {/* thin red progress line */}
        <div className='mb-5 h-[2px] w-full bg-white/10'>
          <motion.div
            className='h-full bg-red-600'
            animate={{ width: `${count}%` }}
            transition={{ ease: 'linear', duration: 0.1 }}
          />
        </div>

        {/* bottom meta row */}
        <div className='flex flex-wrap items-center justify-between gap-3 text-xs text-white/70 md:text-sm'>
          <span>@adityamurthi</span>
          <span>adityamurthi570@gmail.com</span>
          <span>Hyderabad, India</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Preloader
