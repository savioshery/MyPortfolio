import { useEffect, useRef, useState } from 'react'
import Room from './Room'

// Edit the portfolio details and links here.
const portfolio = {
  name: 'Savio Shery',
  email: 'savioshery2@gmail.com',
  headline: 'Hello, world. I’m Savio Shery.',
  intro: 'I’m an Information Technology student interested in coding and web application development.',
  background: [
    { label: 'Education', title: 'B.Tech in Information Technology', description: 'In progress · Expected graduation: 2028' },
    { label: 'Internship', title: 'Industry Immersion Program on Data Science and Machine Learning', description: 'Completed at NeST Digital Academy' },
  ],
  skills: ['Web Development', 'Programming', 'Database Management', 'Artificial Intelligence', 'Machine Learning'],
  repositories: 'https://github.com/savioshery?tab=repositories',
  profiles: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/savio-shery-ba657b333/' },
    { label: 'GitHub', url: 'https://github.com/savioshery' },
  ],
}

const nav = ['Home', 'About', 'Projects', 'Contact']
const bootLine = '> loading portfolio.exe...'
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (p: number) => p * p * (3 - 2 * p)
const motionQuery = '(prefers-reduced-motion: reduce)'
const scan = 'pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(transparent_0px,transparent_3px,#050513_5px)] opacity-20'

function Arrow({ down = false }: { down?: boolean }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{down ? <path d="M12 4v15m-6-6 6 6 6-6"/> : <path d="M5 12h14m-6-6 6 6-6 6"/>}</svg>
}

function Signal() {
  return <span className="inline-flex items-end gap-[3px]" aria-hidden="true"><i className="h-1.5 w-[3px] bg-current"/><i className="h-2.5 w-[3px] bg-current"/><i className="h-3.5 w-[3px] bg-current"/></span>
}

function Terminal({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active || reduced) return
    let length = 0
    const timer = window.setInterval(() => {
      length += 1
      setCount(length)
      if (length >= portfolio.headline.length) window.clearInterval(timer)
    }, 63)
    return () => window.clearInterval(timer)
  }, [active, reduced])

  return (
    <main id="terminal" tabIndex={-1} className="relative min-h-svh bg-[#080e0c] font-terminal text-terminal">
      <div className={scan} aria-hidden="true"/>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-x-6 border-b border-terminal/25 py-3">
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-xl"><span aria-hidden="true">&gt;_</span> portfolio.exe</a>
          <nav aria-label="Portfolio navigation" className="flex flex-wrap gap-x-2 sm:gap-x-5">
            {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="inline-flex min-h-11 items-center px-1 font-mono text-sm text-[#c5dbcb] hover:text-terminal">{item}</a>)}
          </nav>
        </header>
        <section id="home" className="scroll-mt-6 pt-20 pb-14 sm:pt-28">
          <p className="mb-5 font-mono text-sm tracking-widest text-[#a7c9b2]">// CONNECTION ESTABLISHED</p>
          <h2 className="text-5xl leading-[.92] [text-shadow:0_0_24px_#33ff6650] sm:text-7xl lg:text-8xl">
            <span className="sr-only">{portfolio.headline}</span>
            <span aria-hidden="true">{reduced || !active ? portfolio.headline : portfolio.headline.slice(0, count)}<span className="ml-1 inline-block h-[.69em] w-[.39em] bg-terminal motion-safe:animate-[cursor_1.1s_steps(1)_infinite]"/></span>
          </h2>
          <p className="mt-6 max-w-2xl font-body text-base leading-8 text-[#ccdcd0] sm:text-lg">{portfolio.intro}</p>
          <a href="#projects" className="mt-6 inline-flex min-h-11 items-center gap-3 border border-terminal/45 px-4 text-xl transition-colors hover:bg-terminal hover:text-[#08130b]">Explore projects <Arrow down/></a>
        </section>
        <section id="about" className="scroll-mt-6 border-y border-terminal/25 py-10">
          <p className="font-mono text-sm text-[#a7c9b2]">01 / WHOAMI</p>
          <h2 className="mt-2 text-4xl">About me</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {portfolio.background.map((item) => (
              <article key={item.label} className="border border-terminal/25 bg-[#0b1610] p-5">
                <p className="font-mono text-sm text-[#a7c9b2]">{item.label}</p>
                <h3 className="mt-2 text-3xl leading-none">{item.title}</h3>
                <p className="mt-3 font-body text-sm leading-6 text-[#ccdcd0]">{item.description}</p>
              </article>
            ))}
          </div>
          <h3 className="mt-7 text-3xl">Skills</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {portfolio.skills.map((skill) => <li key={skill} className="border border-terminal/25 bg-[#0b1610] px-3 py-2 font-mono text-sm text-[#ccdcd0]">{skill}</li>)}
          </ul>
        </section>
        <section id="projects" className="scroll-mt-6 py-16">
          <p className="font-mono text-sm text-[#a7c9b2]">02 / DIRECTORY</p>
          <h2 className="mt-2 mb-7 text-4xl sm:text-5xl">Projects</h2>
          <a href={portfolio.repositories} className="flex max-w-2xl flex-wrap items-center gap-x-5 gap-y-3 border border-terminal/25 bg-[#0b1610] p-5 transition-shadow hover:border-terminal/70 hover:shadow-[0_0_24px_#33ff662a] sm:p-6">
            <svg viewBox="0 0 48 38" className="h-9 w-12 shrink-0" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true"><path d="M3 33V8h15l5 5h22v20H3zm0-14h42"/></svg>
            <span className="min-w-0 flex-1">
              <span className="block text-3xl leading-none">GitHub repositories</span>
              <span className="mt-1 block font-mono text-sm text-[#a7c9b2]">Browse my projects on GitHub</span>
            </span>
            <Arrow/>
          </a>
        </section>
        <section id="contact" className="scroll-mt-6 border-t border-terminal/25 py-14">
          <p className="font-mono text-sm text-[#a7c9b2]">03 / OPEN CHANNEL</p>
          <h2 className="mt-2 text-4xl sm:text-5xl">Let’s talk.</h2>
          <p className="mt-3 font-body text-base leading-7 text-[#ccdcd0]">Have something in mind? I’d love to hear from you.</p>
          <a className="mt-4 inline-flex min-h-11 max-w-full items-center gap-3 break-all text-2xl underline decoration-terminal/60 underline-offset-4 hover:text-[#b3ffc1]" href={`mailto:${portfolio.email}`}>{portfolio.email} <Arrow/></a>
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {portfolio.profiles.map((profile) => <li key={profile.label}><a href={profile.url} className="inline-flex min-h-11 items-center gap-2 font-mono text-sm underline underline-offset-4 hover:text-[#b3ffc1]">{profile.label} <Arrow/></a></li>)}
          </ul>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-x-5 border-t border-terminal/25 py-4 font-mono text-sm text-[#a7c9b2]">
          <p>© {new Date().getFullYear()} {portfolio.name}</p>
          {window.location.protocol !== 'file:' && <a href={`${import.meta.env.BASE_URL}crt-portfolio.zip`} download className="inline-flex min-h-11 items-center hover:text-terminal">↓ Download source ZIP</a>}
          <a href="#room" className="inline-flex min-h-11 items-center hover:text-terminal">↑ Back to the room</a>
        </footer>
      </div>
    </main>
  )
}

export default function App() {
  const room = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const ui = useRef<HTMLDivElement>(null)
  const blackout = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(() => window.matchMedia(motionQuery).matches)
  const [booted, setBooted] = useState(false)
  const [bootCount, setBootCount] = useState(0)
  const [inBoot, setInBoot] = useState(false)
  const [flash, setFlash] = useState(false)
  const enterRequested = useRef(false)

  useEffect(() => {
    const query = window.matchMedia(motionQuery)
    const change = () => setReduced(query.matches)
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])

  useEffect(() => {
    let raf = 0
    let current = 0
    let width = 0
    let height = 0
    let travel = 1
    let start = 0
    const measure = () => {
      if (!frame.current || !room.current) return
      width = frame.current.clientWidth
      height = frame.current.clientHeight
      travel = Math.max(1, room.current.offsetHeight - height)
      start = room.current.getBoundingClientRect().top + window.scrollY
    }
    const paint = (jump = false) => {
      raf = 0
      const target = reduced ? 0 : clamp((window.scrollY - start) / travel)
      current = jump || Math.abs(target - current) < .002 ? target : current + (target - current) * .22
      const zoom = smooth(clamp((current - .025) / .81))
      const base = Math.max(width / 1440, height / 900)
      const end = Math.max(base * 6.7, width / 158, height / 116)
      const scale = base * Math.pow(end / base, zoom)
      const initialX = width / base < 1050 ? 812 : 720
      const x = width / 2 - (initialX + (831 - initialX) * zoom) * scale
      const y = height / 2 - (450 + (365 - 450) * zoom) * scale
      const fade = 1 - smooth(clamp((current - .04) / .26))
      if (art.current) art.current.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`
      if (blackout.current) blackout.current.style.opacity = `${smooth(clamp((current - .69) / .18))}`
      if (ui.current) {
        ui.current.style.opacity = `${fade}`
        ui.current.inert = fade < .08
      }
      if (bar.current) bar.current.style.transform = `scaleX(${current})`
      setInBoot(!reduced && (target >= .86 || current >= .86) && window.scrollY < start + travel + height + 70)
      if (Math.abs(target - current) >= .002) raf = requestAnimationFrame(() => paint())
    }
    const scroll = () => { if (!raf) raf = requestAnimationFrame(() => paint()) }
    const resize = () => { measure(); if (raf) cancelAnimationFrame(raf); paint(true) }
    const observer = new ResizeObserver(resize)
    if (room.current) observer.observe(room.current)
    resize()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scroll)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  useEffect(() => {
    if (!inBoot || booted || reduced) return
    const start = performance.now()
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - start
      setBootCount(Math.min(bootLine.length, Math.floor(elapsed / 37)))
      if (elapsed > 1160) {
        setBooted(true)
        setFlash(true)
      }
    }, 25)
    return () => window.clearInterval(timer)
  }, [inBoot, booted, reduced])

  useEffect(() => {
    if (!flash) return
    const terminal = document.getElementById('terminal')
    if (terminal && terminal.getBoundingClientRect().top > 2) {
      terminal.scrollIntoView({ behavior: 'smooth' })
    }
    if (enterRequested.current) {
      terminal?.focus({ preventScroll: true })
      enterRequested.current = false
    }
    const timeout = window.setTimeout(() => setFlash(false), 420)
    return () => window.clearTimeout(timeout)
  }, [flash])

  return (
    <>
      <section ref={room} id="room" aria-labelledby="room-title" className={reduced ? 'h-svh' : 'h-[245svh]'}>
        <div ref={frame} className="sticky top-0 isolate h-svh overflow-hidden bg-[#13152b]">
          <div ref={art} className="pointer-events-none absolute top-0 left-0 h-[900px] w-[1440px] origin-top-left will-change-transform">
            <Room/>
          </div>
          <div ref={blackout} className="pointer-events-none absolute inset-0 bg-[#080e0c] opacity-0" aria-hidden="true"/>
          <div ref={ui} className="absolute inset-0 text-[#fff0db]">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#070a19df_0%,#0a0b1ab8_28%,#0a0b1a35_59%,transparent_79%),radial-gradient(ellipse_at_54%_45%,transparent_31%,#0909168c_100%)]" aria-hidden="true"/>
            <div className={scan} aria-hidden="true"/>
            <div className="pointer-events-none absolute inset-x-4 top-4 bottom-4 border border-[#e5d5ee36] sm:inset-7" aria-hidden="true">
              <span className="absolute -top-px -left-px size-3 border-t border-l border-[#e5d5ee8a]"/><span className="absolute -top-px -right-px size-3 border-t border-r border-[#e5d5ee8a]"/><span className="absolute -bottom-px -left-px size-3 border-b border-l border-[#e5d5ee8a]"/><span className="absolute -right-px -bottom-px size-3 border-r border-b border-[#e5d5ee8a]"/>
            </div>
            <header className="absolute inset-x-8 top-7 flex items-center justify-between gap-3 border-b border-[#e5d5ee30] pb-3 font-mono text-xs tracking-[.15em] text-[#e3d9eb] sm:inset-x-12 sm:top-11 sm:text-sm">
              <span className="flex items-center gap-2.5"><i className="size-2 bg-amber shadow-[0_0_12px_#ffb3479e]" aria-hidden="true"/> PERSONAL TERMINAL</span>
              <span className="flex items-center gap-2.5 text-terminal"><Signal/><span>STANDBY</span></span>
            </header>
            <div className="absolute inset-x-8 top-[29%] sm:top-[28%] sm:right-auto sm:left-[7%] [@media(max-height:520px)]:top-[23%]">
              <p className="mb-3 flex items-center gap-3 font-mono text-sm tracking-[.19em] text-amber sm:mb-5"><span className="h-px w-6 bg-amber sm:w-9" aria-hidden="true"/> A DIGITAL TIME CAPSULE</p>
              <h1 id="room-title" className="font-terminal text-[clamp(3.1rem,9.25vw,9.4rem)] leading-[.78] tracking-[-.035em] [text-shadow:0_4px_24px_#0b0a1b] [@media(max-height:520px)]:text-[clamp(2.8rem,12svh,4rem)]">
                Welcome to<br/><span className="text-terminal [text-shadow:0_0_30px_#33ff6640]">my world</span><span className="ml-[.14em] inline-block h-[.55em] w-[.27em] bg-terminal shadow-[0_0_20px_#33ff6645]" aria-hidden="true"/>
              </h1>
              <p className="mt-5 max-w-[20rem] font-body text-sm leading-relaxed text-[#e8deec] sm:mt-7 sm:text-base [@media(max-height:520px)]:mt-2">A little corner of the internet, left running since ’89.</p>
            </div>
            <a href="#terminal" onClick={(e) => {
              if (reduced || booted) return
              e.preventDefault()
              enterRequested.current = true
              document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' })
            }} className="group absolute bottom-[81px] left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-1.5 whitespace-nowrap border border-[#e1cddd51] bg-[#0b0b1acb] px-6 py-2 font-mono text-sm tracking-[.14em] text-[#fff0db] uppercase transition-colors hover:border-terminal hover:text-terminal sm:bottom-[85px]">
              {reduced ? 'Enter terminal' : 'Scroll to enter'} <span className="text-terminal motion-safe:animate-[bob_1.9s_ease-in-out_infinite]"><Arrow down/></span>
            </a>
            <div className="absolute inset-x-8 bottom-7 flex items-center justify-between gap-3 border-t border-[#e5d5ee30] pt-3 font-mono text-xs tracking-[.13em] text-[#e3d9eb] sm:inset-x-12 sm:bottom-11">
              <span>01 / THE BEDROOM</span><span>EST. 1989</span>
            </div>
          </div>
          {!reduced && <div ref={bar} className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-terminal/65" aria-hidden="true"/>}
        </div>
      </section>
      <Terminal active={booted || reduced} reduced={reduced}/>
      {inBoot && !booted && !reduced && (
        <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#080e0c] px-6 font-terminal text-3xl text-terminal sm:text-5xl" role="status" aria-label="Loading portfolio">
          <div className={scan} aria-hidden="true"/>
          <div className="w-full max-w-lg [text-shadow:0_0_17px_#33ff667f]" aria-hidden="true">{bootLine.slice(0, bootCount)}<span className="ml-1 inline-block h-[.65em] w-[.35em] bg-terminal"/></div>
        </div>
      )}
      {flash && inBoot && !reduced && <div className="pointer-events-none fixed inset-0 z-20 bg-terminal opacity-0 motion-safe:animate-[flash_.42s_ease-out]" aria-hidden="true"/>}
    </>
  )
}
