import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { i18n } = useTranslation()
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [soundOn, setSoundOn] = useState(false)

  const soundEngine = useMemo(() => {
    let ctx
    let master
    let filter
    let delay
    let delayGain
    let nodes = []
    let chimeTimer

    const start = () => {
      if (ctx) return
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      ctx = new AudioCtx()
      master = ctx.createGain()
      filter = ctx.createBiquadFilter()
      delay = ctx.createDelay()
      delayGain = ctx.createGain()

      master.gain.setValueAtTime(0.0001, ctx.currentTime)
      master.gain.exponentialRampToValueAtTime(0.014, ctx.currentTime + 1.2)
      filter.type = 'lowpass'
      filter.frequency.value = 980
      delay.delayTime.value = 0.42
      delayGain.gain.value = 0.12

      master.connect(filter)
      filter.connect(ctx.destination)
      filter.connect(delay)
      delay.connect(delayGain)
      delayGain.connect(filter)

      nodes = [220, 277.18, 329.63].flatMap((freq, index) => {
        const osc = ctx.createOscillator()
        const oscGain = ctx.createGain()
        const pan = ctx.createStereoPanner()

        osc.type = 'sine'
        osc.frequency.value = freq
        oscGain.gain.value = index === 0 ? 0.13 : 0.055
        pan.pan.value = index === 1 ? -0.25 : index === 2 ? 0.25 : 0

        osc.connect(oscGain)
        oscGain.connect(pan)
        pan.connect(master)
        osc.start()
        return [osc, oscGain, pan]
      })

      const playChime = () => {
        if (!ctx) return
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(659.25, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(987.77, ctx.currentTime + 0.16)
        gain.gain.setValueAtTime(0.0001, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7)
        osc.connect(gain)
        gain.connect(master)
        osc.start()
        osc.stop(ctx.currentTime + 0.75)
      }

      playChime()
      chimeTimer = window.setInterval(playChime, 9000)
    }

    const stop = () => {
      if (!ctx) return
      window.clearInterval(chimeTimer)
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45)
      window.setTimeout(() => {
        nodes.forEach((node) => {
          if (node.stop) node.stop()
          if (node.disconnect) node.disconnect()
        })
        ctx.close()
        ctx = undefined
        master = undefined
        filter = undefined
        delay = undefined
        delayGain = undefined
        nodes = []
      }, 520)
    }

    return { start, stop }
  }, [])

  useEffect(() => {
    const isRtl = i18n.language === 'ar'
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', i18n.language)
  }, [i18n.language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => () => soundEngine.stop(), [soundEngine])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  const toggleSound = () => {
    setSoundOn((current) => {
      if (current) soundEngine.stop()
      else soundEngine.start()
      return !current
    })
  }

  return (
    <>
      <Navbar
        theme={theme}
        soundOn={soundOn}
        onToggleTheme={toggleTheme}
        onToggleSound={toggleSound}
      />
      <main>
        <Hero soundOn={soundOn} onToggleSound={toggleSound} />
        <Story />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
