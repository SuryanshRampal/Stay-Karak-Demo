import '@fontsource-variable/fraunces/full.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/permanent-marker/400.css'
import 'lenis/dist/lenis.css'
import './styles.css'

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
document.documentElement.classList.toggle('no-motion', reduceMotion)

/* ------------------------------------------------------------
   Smooth scroll: Lenis and ScrollTrigger share GSAP's one ticker.
   Off for reduced motion. Touch devices keep native scrolling
   (Lenis default), which feels better than smoothed touch.
------------------------------------------------------------ */
let lenis = null
if (!reduceMotion) {
  lenis = new Lenis()
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

// In-page links go through Lenis so they glide instead of jump
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')
    const target = id === '#top' ? 0 : $(id)
    if (target === null) return
    e.preventDefault()
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 })
    else window.scrollTo({ top: target === 0 ? 0 : target.offsetTop })
  })
})

// Nav hairline once the page has moved
ScrollTrigger.create({
  start: 40,
  onToggle: (self) => $('.nav').classList.toggle('is-scrolled', self.isActive),
})

/* Liquid surface: a long wave path the loop slides sideways (period 100) */
const wave = $('.pour__wave')
if (wave) {
  let d = 'M-100 0'
  for (let x = -50; x <= 600; x += 50) d += x === -50 ? ' Q-75 -9 -50 0' : ` T${x} 0`
  wave.setAttribute('d', `${d} L600 320 L-100 320 Z`)
}

/* ------------------------------------------------------------
   Motion. Everything lives inside matchMedia so reduced motion
   gets a calm, complete page and resizes clean up after themselves.
------------------------------------------------------------ */
const mm = gsap.matchMedia()

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const ease = 'power3.out'

  /* Hero title: switches on like a cafeteria lightbox sign. Unlit letters
     flicker on one by one, flash saffron and cool to brown, a warm halo swells,
     and one dodgy letter buzzes now and then. */
  const title = $('.hero__title')
  title.classList.add('is-lightbox')
  const KARAK = getComputedStyle(title).color
  const SAFFRON = '#e3a72f'
  // on/off stutter of a tube light; `lit` is the colour while it's on
  const flicker = (lit) => [
    { opacity: 1, duration: 0.04, ...(lit && { color: lit }) }, { opacity: 0.18, duration: 0.06 },
    { opacity: 0.9, duration: 0.03 }, { opacity: 0.35, duration: 0.09 },
    { opacity: 1, duration: 0.05 },
  ]
  let faulty = null
  SplitText.create('.hero__title .line > span', {
    type: 'chars',
    autoSplit: true, // re-split when fonts load or the size changes
    onSplit: (self) => {
      faulty = self.chars[6] // the r in Karak: every cafeteria sign has one bad letter
      gsap.set(self.chars, { opacity: 0.12 }) // unlit tubes
      const tl = gsap.timeline({ delay: 0.35 })
      self.chars.forEach((c) => {
        const at = gsap.utils.random(0, 0.75)
        const isDot = !!c.closest('.dot')
        // a tube catches: stutters on, lit bright saffron...
        tl.to(c, { keyframes: flicker(isDot ? null : SAFFRON), ease: 'none' }, at)
        // ...then cools to the brand brown
        if (!isDot) tl.to(c, { color: KARAK, duration: 0.8, ease: 'power2.out' }, at + 0.3)
      })
      // a warm halo swells once everything is on, then fades away
      tl.fromTo(title, { '--glow': 0 }, { '--glow': 1, duration: 0.15 }, 0.75)
        .to(title, { '--glow': 0, duration: 1.4, ease: 'power2.out' }, '>0.1')
      return tl
    },
  })
  const buzz = () => {
    if (faulty) gsap.timeline()
      .to(faulty, { keyframes: flicker(SAFFRON), ease: 'none' })
      .to(faulty, { color: KARAK, duration: 0.6, ease: 'power2.out' }, '-=0.05')
    gsap.delayedCall(gsap.utils.random(4, 8), buzz)
  }
  gsap.delayedCall(4, buzz)

  gsap.from('.hero__lede, .hero .btn, .hero .eyebrow', { y: 18, opacity: 0, duration: 0.9, ease, stagger: 0.08, delay: 0.45 })
  // The cup is the first big thing on screen, so it never starts invisible:
  // it slaps down like a sticker instead of fading in (keeps first paint fast)
  gsap.from('.hero__art', { y: 24, scale: 0.92, rotation: -4, duration: 0.9, ease: 'back.out(2)', delay: 0.2 })

  /* Small loops: steam drifts up, liquid surface ripples */
  $$('.steam path').forEach((p, i) => {
    gsap.fromTo(p, { y: 6, opacity: 0 }, {
      y: -14, opacity: 1, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.45,
    })
  })
  gsap.to(wave, { x: -100, duration: 2.2, ease: 'none', repeat: -1 })

  /* Sticker life: drips stretch, sparks flicker, the star wobbles.
     The wallpaper drifts one tile diagonally, so the loop is seamless. */
  gsap.to('.hero .drip', { scaleY: 1.2, transformOrigin: '50% 0%', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.7 })
  gsap.fromTo('.hero .sparks path', { opacity: 0.15 }, { opacity: 1, duration: 0.5, ease: 'steps(1)', yoyo: true, repeat: -1, repeatDelay: 0.5, stagger: 0.18 })
  gsap.to('.hero .star', { rotation: 16, svgOrigin: '270 294', duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  gsap.to('.wallpaper', { x: -160, y: -160, duration: 70, ease: 'none', repeat: -1 })

  /* Line boil on a couple of doodles, about 7 frames a second */
  let frame = 0
  const boil = setInterval(() => {
    frame = (frame + 1) % 3
    document.documentElement.dataset.boil = frame
  }, 140)

  /* ---------- Signature 1: the pour (pinned, scrubbed) ---------- */
  const stream = $('.pour__stream')
  const steps = $$('.pour__step')
  gsap.set(stream, { strokeDasharray: '1 1', strokeDashoffset: 1, opacity: 0 })
  gsap.set('.pour__liquid', { y: 500 })
  gsap.set('.pour__steam', { opacity: 0 })
  gsap.set('.pour__sparks path', { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' })
  gsap.set('.pour__progress span', { scaleX: 0 })

  // Entrance start: glass parked fully off screen to the right and leaning
  // into the slide, kettle hidden above, ground line and impact lines folded away.
  //
  // The glass and kettle transforms are built by hand from plain numbers that
  // GSAP tweens. GSAP's svgOrigin mis-resolves pivots in this offset viewBox,
  // so the pivots are written straight into the SVG transform instead:
  // the glass leans and squashes about its base (200, 484), the kettle tilts
  // about its lid (300, 70).
  const glassEl = $('.pour__glass')
  const potEl = $('.pour__pot')
  const G = { x: 0, y: 0, rot: -14, sx: 1, sy: 1 }
  const K = { y: -420, rot: 0, o: 0 }   // o: kettle stays invisible until it drops (on phones its parking spot is on screen)
  const renderRig = () => {
    glassEl.setAttribute('transform',
      `translate(${G.x} ${G.y}) rotate(${G.rot} 200 484) translate(200 484) scale(${G.sx} ${G.sy}) translate(-200 -484)`)
    potEl.setAttribute('transform', `translate(0 ${K.y}) rotate(${K.rot} 300 70)`)
    potEl.style.opacity = K.o
  }
  const pourSvg = $('.pour__art svg')
  const offscreenX = () => {
    const box = pourSvg.getBoundingClientRect()
    const unit = box.width / 520                      // viewBox is 520 wide
    const glassLeft = box.left + (100 + 20) * unit    // leftmost point of the glass (viewBox starts at -20)
    const leanAllowance = 110                         // the lean swings the rim further left
    return (window.innerWidth - glassLeft) / unit + leanAllowance
  }
  gsap.set('.pour__saucer', { scaleX: 0, opacity: 0, transformOrigin: '50% 50%' })
  gsap.set('.pour__speed path', { opacity: 1 })
  gsap.set('.pour__impact path', { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' })

  const pour = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: renderRig,
    scrollTrigger: { trigger: '.pour', start: 'top top', end: '+=300%', pin: true, scrub: 0.8, invalidateOnRefresh: true },
  })
  pour
    /* 1. Skid in fast from fully off screen, overshooting the spot.
          The ground line grows in underneath like a shadow as it arrives. */
    .fromTo(G, { x: offscreenX }, { x: -28, duration: 0.7, ease: 'power2.in', immediateRender: true })
    .to('.pour__saucer', { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }, '-=0.3')
    .to('.pour__speed path', { opacity: 0, duration: 0.15, stagger: 0.03 }, '-=0.12')
    /* 2. Brake: rock back and hop */
    .to(G, { x: 0, y: -46, rot: 10, duration: 0.24, ease: 'power2.out' })
    /* 3. Stomp: drop, squash flat, impact lines, ground jolts */
    .to(G, { y: 0, rot: 0, duration: 0.18, ease: 'power3.in' })
    .to(G, { sy: 0.78, sx: 1.16, duration: 0.07, ease: 'power1.out' })
    .to('.pour__impact path', { opacity: 1, scale: 1, duration: 0.1, stagger: 0.015, ease: 'back.out(3)' }, '<')
    .to('.pour__saucer', { scaleX: 1.16, duration: 0.07 }, '<')
    /* 4. Stretch up, wobble, settle */
    .to(G, { sy: 1.08, sx: 0.94, duration: 0.12, ease: 'power2.out' })
    .to('.pour__saucer', { scaleX: 1, duration: 0.18, ease: 'power2.out' }, '<')
    .to('.pour__impact path', { opacity: 0, scale: 1.3, duration: 0.16 }, '<0.04')
    .to(G, { sy: 0.97, sx: 1.02, rot: -2, duration: 0.1, ease: 'sine.inOut' })
    .to(G, { sy: 1, sx: 1, rot: 0, duration: 0.12, ease: 'sine.inOut' })
    /* 5. Kettle swings down from above with a bounce */
    .to(K, { y: 0, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.08')
    .to(K, { o: 1, duration: 0.08 }, '<')
    .addLabel('pour')
    /* 6. Tilt and pour */
    .to(K, { rot: -30, duration: 0.6, ease: 'power2.inOut' })
    // A zero-length dash still draws a round cap (a dot), so the stream is
    // only visible while it's actually pouring
    .set(stream, { opacity: 1 }, '-=0.2')
    .to(stream, { strokeDashoffset: 0, duration: 0.4 }, '<')
    .to('.pour__liquid', { y: 206, duration: 3 }, '-=0.1')
    .to(stream, { strokeDashoffset: -1, duration: 0.4 })
    .set(stream, { opacity: 0 })
    .to(K, { rot: 0, duration: 0.6, ease: 'power2.inOut' }, '<')
    .to('.pour__steam', { opacity: 1, duration: 0.4 })
    .to('.pour__sparks path', { opacity: 1, scale: 1, duration: 0.3, stagger: 0.03, ease: 'back.out(3)' }, '<')
    .to('.pour__progress span', { scaleX: 1, duration: pour.duration() }, 0)

  // Step text cross-fades at fixed points along the pour (counted from the tilt)
  const P = pour.labels.pour
  const stepAt = [0, P + 1.3, P + 2.4, P + 4.3]
  steps.forEach((step, i) => {
    if (i === 0) return
    // old line is fully gone before the new one starts, so they never overlap
    pour.to(steps[i - 1], { opacity: 0, y: -12, duration: 0.18 }, stepAt[i])
    pour.fromTo(step, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, stepAt[i] + 0.2)
  })
  steps.forEach((s, i) => gsap.set(s, { opacity: i === 0 ? 1 : 0 }))
  renderRig()

  /* ---------- Story: before -> after reveal ----------
     Pinned once the whole frame is on screen, so the wipe is seen from the
     very bottom to the very top. A short hold, so it stays lighter than the pour. */
  const reveal = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.reveal', start: 'center 54%', end: '+=110%', pin: true, scrub: 0.8 },
  })
  reveal
    .set('.reveal__cap--before', { opacity: 1 }, 0)
    .set('.reveal__cap--after', { opacity: 0 }, 0)
    .fromTo('.reveal__after', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
    .fromTo('.reveal__edge', { yPercent: 100 }, { yPercent: 0, duration: 1 }, 0)
    // wavy edge fades in as the wipe starts, so it never sits on the frame's bottom border
    .fromTo('.reveal__edge', { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.01)
    .fromTo('.reveal__before', { scale: 1.08 }, { scale: 1, duration: 1 }, 0)
    .to('.reveal__edge', { opacity: 0, duration: 0.06 }, 0.94)
    .to('.reveal__cap--before', { opacity: 0, duration: 0.15 }, 0.4)
    .to('.reveal__cap--after', { opacity: 1, duration: 0.15 }, 0.55)

  /* ---------- Signature 2: sideways menu (pinned, scrubbed) ---------- */
  const track = $('.menu__track')
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.menu',
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  })

  // Each cup draws itself in as it slides into view
  const cards = $$('.card')
  const drawCard = (card) => {
    if (card.dataset.drawn) return
    card.dataset.drawn = '1'
    gsap.timeline()
      .to($$('.draw', card), { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.07 })
      .to($$('.fill', card), { opacity: 1, duration: 0.5, ease: 'power1.out', stagger: 0.04 }, 0.5)
  }
  // IntersectionObserver sees transformed positions, so it works for the
  // sideways track and for pages restored mid-scroll on reload
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      drawCard(e.target)
      seen.unobserve(e.target)
    })
  }, { rootMargin: '0px -12% -10% 0px', threshold: 0.35 })
  cards.forEach((card) => {
    gsap.set($$('.draw', card), { strokeDasharray: '1 1', strokeDashoffset: 1 })
    gsap.set($$('.fill', card), { opacity: 0 })
    seen.observe(card)
  })

  /* Footer wordmark: signed like a sign-painter's marker as you reach the bottom.
     Each letter becomes its own <text> (placed where the browser put it, so the
     kerning stays) whose outline is drawn on, then flooded with ink. The saffron
     dot is stamped last. Runs once. */
  const signText = $('.footer__sign-text')
  const signLetters = []
  const buildSign = () => {
    const ns = 'http://www.w3.org/2000/svg'
    const y = signText.getAttribute('y')
    for (let i = 0; i < signText.getNumberOfChars(); i++) {
      const ch = signText.textContent[i]
      if (ch === ' ') continue
      const t = document.createElementNS(ns, 'text')
      t.setAttribute('x', signText.getStartPositionOfChar(i).x)
      t.setAttribute('y', y)
      t.setAttribute('font-size', '100')
      t.setAttribute('class', ch === '.' ? 'footer__letter dot' : 'footer__letter')
      t.textContent = ch
      signText.parentNode.appendChild(t)
      signLetters.push(t)
    }
    signText.style.display = 'none'
  }
  document.fonts.ready.then(() => {
    buildSign()
    const ink = signLetters.filter((t) => !t.classList.contains('dot'))
    const dot = signLetters.find((t) => t.classList.contains('dot'))
    const LEN = 700 // longer than any letter's outline, so each draws completely
    gsap.set(ink, { strokeDasharray: LEN, strokeDashoffset: LEN, strokeWidth: 2.4, fillOpacity: 0 })
    gsap.set(dot, { opacity: 0, scale: 2.4, transformOrigin: '50% 80%' })
    const sign = gsap.timeline({
      paused: true,
      onStart: () => $('.footer__sign').classList.add('boil'),           // marker wobble while drawing
      onComplete: () => $('.footer__sign').classList.remove('boil'),     // crisp once signed
    })
    ink.forEach((t, i) => {
      const at = i * 0.13
      sign.to(t, { strokeDashoffset: 0, duration: 0.6, ease: 'power1.inOut' }, at)
          .to(t, { fillOpacity: 1, duration: 0.3, ease: 'power1.out' }, at + 0.42)
          .to(t, { strokeWidth: 0, duration: 0.3 }, at + 0.6)
    })
    sign.to(dot, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)' }, '>-0.1')
        .to(dot, { scaleY: 0.8, scaleX: 1.2, duration: 0.06, yoyo: true, repeat: 1 }, '>-0.05')
    ScrollTrigger.create({ trigger: '.footer', start: 'top 70%', once: true, onEnter: () => sign.play() })
    ScrollTrigger.refresh()
  })

  /* Quiet fade-up for a few headings, once */
  $$('[data-fade]').forEach((el) => {
    gsap.from(el, { y: 28, opacity: 0, duration: 1, ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
  })

  return () => {
    // hand-built transforms aren't reverted by GSAP, so clear them here
    glassEl.removeAttribute('transform')
    potEl.removeAttribute('transform')
    potEl.style.opacity = ''
    seen.disconnect()
    clearInterval(boil)
    title.classList.remove('is-lightbox')
    signLetters.forEach((t) => t.remove())
    signLetters.length = 0
    signText.style.display = ''
    delete document.documentElement.dataset.boil
  }
})

/* Reduced motion: the reveal becomes a tap-to-compare toggle */
const toggle = $('.reveal__toggle')
toggle?.addEventListener('click', () => {
  const on = $('.reveal').classList.toggle('show-before')
  toggle.setAttribute('aria-pressed', String(on))
  toggle.textContent = on ? 'See the after' : 'See the before'
})

// Fonts change line lengths; re-measure pins once they're in
document.fonts?.ready.then(() => ScrollTrigger.refresh())
