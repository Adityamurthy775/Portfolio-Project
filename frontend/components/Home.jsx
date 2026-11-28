import React, { useState } from 'react'
import { motion } from 'motion/react'
import { ReactLenis } from 'lenis/react'
import Preloader from './Preloader';
import Shuffle from './Shuffle';
import TextType from './TextType';
import About from './About';
import ScrollIndicator from './ScrollIndicator';
import Work from './Work';
import { CinematicFooter } from './ui/motion-footer'
import { SterlingGateKineticNavigation } from './ui/sterling-gate-kinetic-navigation'
import InkRidges from './ui/ink-ridges'

const menuLinks = [
  { label: 'About', href: '#about', shape: 1 },
  { label: 'Work', href: '#work', shape: 2 },
  { label: 'Skills', href: '#skills', shape: 3 },
  { label: 'Resume', href: '/resume.pdf', shape: 4, target: '_blank' },
  { label: 'Contact', href: 'mailto:adityamurthi570@gmail.com', shape: 5 },
]

function Home() {
  const [ready, setReady] = useState(false)

  return (
    <ReactLenis
      root
      options={{ lerp: 0.09, anchors: { offset: -80 }, syncTouch: false, wheelMultiplier: 1 }}
    >
    <Preloader onDone={() => setReady(true)} />
    <div id='home' className='relative flex min-h-screen flex-col text-white'>
      {/* Kinetic navigation */}
      <SterlingGateKineticNavigation links={menuLinks} />

      {/* Hero Section */}
      <InkRidges
        className='min-h-dvh text-white px-6 bg-[#0b0b0b]'
        seed={7}
        layers={4}
        paintIn={2800}
      >
        <div className='flex h-full min-h-dvh flex-col'>
        {/* Content */}
        <div className='flex-1 flex items-center justify-center max-w-7xl w-full mx-auto text-center relative z-10'>
          <div className='flex flex-col items-center w-full'>
            {/* Eyebrow Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className='text-white text-xs md:text-sm uppercase tracking-[0.28em] font-semibold text-white/60 mb-6 md:mb-8'
            >
              Welcome to my portfolio
            </motion.p>

            {/* Name with Shuffle animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <h1 className='text-white text-[clamp(2.75rem,11vw,10rem)] font-bold tracking-tight'>
                {ready && (
                  <Shuffle
                    text="Aditya Murthi"
                    shuffleDirection="left"
                    duration={0.35}
                    animationMode="evenodd"
                    shuffleTimes={1}
                    ease="power3.out"
                    stagger={0.03}
                    threshold={0.1}
                    triggerOnce={true}
                    triggerOnHover={false}
                    respectReducedMotion={true}
                    tag="span"
                    textAlign="center"
                  />
                )}
              </h1>
            </motion.div>

            {/* TextType Component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className='mt-10 md:mt-12'
            >
              {ready && (
                <TextType
                  text={["Full Stack Developer", "Data Scientist", "ML Engineer", "Data Analyst"]}
                  typingSpeed={75}
                  pauseDuration={2000}
                  showCursor={true}
                  cursorCharacter="|"
                  loop={true}
                  as="span"
                  className="text-xl md:text-3xl lg:text-4xl font-semibold text-red-500"
                />
              )}
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className='mt-8 max-w-2xl'
            >
              <p className='text-white/70 text-base md:text-lg leading-relaxed'>
                I'm a 3rd-Year Computer Science Student at{' '}
                <span className='text-white font-medium'>Anurag University</span>{' '}
                passionate about building intuitive web applications, exploring artificial intelligence, and transforming data into intelligent solutions.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className='mt-10 flex flex-wrap items-center justify-center gap-4'
            >
              <a
                href='#about'
                className='px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-red-500 hover:text-white transition-colors duration-300 cursor-pointer'
              >
                Explore My Work
              </a>
              <a
                href='mailto:adityamurthi570@gmail.com'
                className='px-6 py-3 border border-white/30 text-white font-semibold rounded-md hover:border-red-500 hover:text-red-500 transition-colors duration-300'
              >
                Get In Touch
              </a>
            </motion.div>


          </div>
        </div>

        {/* Scroll Indicator */}
        <div>
          <ScrollIndicator/>
        </div>
        </div>
      </InkRidges>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className='relative z-10'
      >
        <About/>
      </motion.div>
      <Work/>
      <div id='footer'>
        <CinematicFooter/>
      </div>
      </div>
    </ReactLenis>
  );
}

export default Home;

