import React from 'react'
import FlowArt, { FlowSection } from './ui/story-scroll'

const internships = [
  {
    title: 'Data visualization',
    company: 'Excelerate',
    year: '2025',
    summary: 'Completed a Data Visualization Internship at Excelerate Global, cleaning and analyzing datasets with Python, Excel, and SQL. Built interactive Looker Studio dashboards to present business insights.',
    link: '/Excelerate.pdf',
  },
  {
    title: 'Data Analyst',
    company: 'Eduskills / Google',
    year: '2026',
    summary: 'Completed a Google Cloud Data Analytics Internship through AICTE Edunet Foundation, working with GCP, Python, Pandas, SQL, EDA, and Looker Studio.',
    link: '/Data Analytics Virtual Internship.pdf',
  },
]

const projects = [
  {
    title: 'CampusFlow',
    tech: 'React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB',
    year: '2026',
    summary: 'A full-stack campus management platform with a REST API spanning students, faculty, courses, assignments, attendance, placements, events, and requests. JWT auth with role-based access, file uploads, rate limiting, and architecture docs.',
    link: 'https://campusflow-nplz.onrender.com/',
  },
  {
    title: 'Trello Clone',
    tech: 'React, Node.js, MongoDB, JavaScript',
    year: '2026',
    summary: 'A full-stack project management application with drag-and-drop task management, customizable boards, real-time updates, authentication, and responsive collaboration tools.',
    link: 'https://trello-clone-5d5t.onrender.com/',
  },
  {
    title: 'Smart Placement Tracker',
    tech: 'React, Node.js, MongoDB, JavaScript',
    year: '2026',
    summary: 'A placement management dashboard for tracking job applications, interview progress, placement statistics, analytics, and role-based access.',
    link: 'https://smart-placement-tracker-ebon.vercel.app',
  },
  {
    title: 'Stock Market Prediction',
    tech: 'FastAPI, Python, React',
    year: '2025',
    summary: 'An AI-powered platform that analyzes historical market data and forecasts price trends using technical indicators, sentiment analysis, and interactive visualizations.',
    link: 'https://stock-zen-predict.lovable.app',
  },
]

function ResumeCard({ item, badge }) {
  return (
    <a
      href={item.link}
      target='_blank'
      rel='noopener noreferrer'
      className='group relative block rounded-md border border-dashed border-white/30 bg-black/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-red-400 hover:bg-black/35 md:p-8'
    >
      <span className='absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-white/80' />
      <span className='absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-white/80' />
      <span className='absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-white/80' />
      <span className='absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-white/80' />
      <div className='flex items-start justify-between gap-4'>
        <div>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-red-300'>{badge}</p>
          <h3 className='mt-3 text-2xl font-bold tracking-tight md:text-4xl'>{item.title}</h3>
          <p className='mt-2 text-sm text-white/60'>{item.company || item.tech} - {item.year}</p>
        </div>
        <span className='text-2xl text-red-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1'>↗</span>
      </div>
      <p className='mt-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg'>{item.summary}</p>
      <p className='mt-8 text-xs font-bold uppercase tracking-[0.2em] text-white/55 group-hover:text-red-300'>View details</p>
    </a>
  )
}

function SectionHeading({ index, eyebrow, title }) {
  return (
    <>
      <p className='text-xs font-bold uppercase tracking-[0.2em] text-current/70'>{index} - {eyebrow}</p>
      <div className='my-8 h-px w-full bg-current/30' />
      <h2 className='max-w-5xl text-[clamp(3.5rem,12vw,11rem)] font-black uppercase leading-[0.82] tracking-tight'>{title}</h2>
    </>
  )
}

function Work() {
  return (
    <section id='work' className='relative z-10 w-full overflow-hidden bg-black/75 text-white'>
      <FlowArt aria-label='Resume story scroll'>
        <FlowSection aria-label='Work introduction' style={{ backgroundColor: '#100c18', color: '#fff' }}>
          <SectionHeading index='01' eyebrow='Selected work' title={<>Build.<br />Ship.<br />Learn.</>} />
          <p className='mt-auto max-w-[52ch] text-[clamp(1rem,2.2vw,1.6rem)] leading-relaxed text-white/75'>A scrollable story of internships and projects built across data science, machine learning, and full-stack development.</p>
        </FlowSection>

        <FlowSection aria-label='Internships' style={{ backgroundColor: '#4b1d0b', color: '#fff' }}>
          <SectionHeading index='02' eyebrow='Experience' title={<>Learn<br />By<br />Doing.</>} />
          <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
            {internships.map((item) => <ResumeCard key={item.title} item={item} badge='Internship' />)}
          </div>
        </FlowSection>

        <FlowSection aria-label='Projects' style={{ backgroundColor: '#101b4d', color: '#fff' }}>
          <SectionHeading index='03' eyebrow='Projects' title={<>Ideas<br />Into<br />Impact.</>} />
          <div className='grid grid-cols-1 gap-5 lg:grid-cols-3'>
            {projects.map((item) => <ResumeCard key={item.title} item={item} badge='Project' />)}
          </div>
        </FlowSection>
      </FlowArt>
    </section>
  )
}

export default Work
