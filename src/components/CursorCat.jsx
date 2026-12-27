import { useEffect, useRef } from 'react'

const NAP_AFTER = 4000
const TREAT_TIME = { eat: 2400, love: 1800 }

// My cat: runs after the cursor, sits next to it and watches, then falls asleep.
// Clicking it gives it a fish, clicking again pets it.
// Frames are only requested while it runs, and it stays away on touch screens
// or when the visitor prefers reduced motion.
function CursorCat() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const look = el.querySelector('.look')
    const poses = el.querySelectorAll('.sit, .run, .nap')
    const allowed = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    const mouse = { x: 0, y: 0 }
    const cat = { x: 0, y: 0, facing: 1, running: false, placed: false }
    let frame = 0
    let last = 0
    let napTimer = 0
    let treatTimer = 0
    let nextTreat = 'eat'

    const setPose = (pose) => {
      if (el.dataset.pose !== pose) el.dataset.pose = pose
    }

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      // Sit beside the cursor, on the side the cat comes from
      const side = mouse.x > cat.x ? -1 : 1
      const dx = Math.min(window.innerWidth - 36, Math.max(36, mouse.x + side * 46)) - cat.x
      const dy = Math.min(window.innerHeight - 6, Math.max(60, mouse.y + 30)) - cat.y
      const distance = Math.hypot(dx, dy)

      // A sitting cat only gets up when the cursor leaves, so you can reach over and click it
      cat.running = cat.running
        ? distance > 4
        : !el.dataset.treat && Math.hypot(mouse.x - cat.x, mouse.y - (cat.y - 26)) > 95
      if (cat.running) {
        const step = Math.min(distance, Math.max(150, distance * 3.2) * dt)
        cat.x += (dx / distance) * step
        cat.y += (dy / distance) * step
        const facing = Math.abs(dx) > 8 ? Math.sign(dx) : cat.facing
        if (facing !== cat.facing) {
          cat.facing = facing
          poses.forEach((svg) => {
            svg.style.scale = `${facing} 1`
          })
        }
        setPose('run')
        el.style.transform = `translate3d(${cat.x}px, ${cat.y}px, 0)`
        frame = requestAnimationFrame(tick)
        return
      }

      frame = 0
      setPose('sit')
      const ex = mouse.x - cat.x
      const ey = mouse.y - (cat.y - 32)
      const reach = Math.hypot(ex, ey) || 1
      look.style.transform = `translate(${(ex / reach) * 1.6 * cat.facing}px, ${(ey / reach) * 1.4}px)`
      clearTimeout(napTimer)
      napTimer = setTimeout(() => setPose('nap'), NAP_AFTER)
    }

    // The cat lets clicks through, so links and buttons under it always win
    const isOnCat = (e) =>
      cat.placed &&
      !cat.running &&
      Math.abs(e.clientX - cat.x) < 30 &&
      e.clientY > cat.y - 54 &&
      e.clientY < cat.y + 4 &&
      !e.target.closest?.('a, button')

    const wake = () => {
      clearTimeout(napTimer)
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const onDown = (e) => {
      if (allowed.matches && isOnCat(e)) e.preventDefault() // no text selection behind the cat
    }

    const onClick = (e) => {
      if (!allowed.matches || el.dataset.treat || !isOnCat(e)) return
      const treat = nextTreat
      nextTreat = treat === 'eat' ? 'love' : 'eat'
      el.dataset.treat = treat
      treatTimer = setTimeout(() => {
        delete el.dataset.treat
        wake()
      }, TREAT_TIME[treat])
      wake()
    }

    const onMove = (e) => {
      if (!allowed.matches || e.pointerType !== 'mouse') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!cat.placed) {
        cat.placed = true
        cat.x = Math.max(36, mouse.x - 160)
        cat.y = mouse.y + 30
      }
      document.documentElement.classList.toggle('on-cat', isOnCat(e))
      wake()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(napTimer)
      clearTimeout(treatTimer)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div className="cat" ref={ref} aria-hidden="true">
      <svg className="sit" viewBox="0 0 66 56" width="62" height="53">
        <g className="tail">
          <path d="M41 49c10 1 15-4 12-11s1-10 5-9" fill="none" stroke="#111" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M41 49c10 1 15-4 12-11s1-10 5-9" fill="none" stroke="#9b9fa8" strokeWidth="4.8" strokeLinecap="round" />
        </g>
        <path d="M19 53C16 38 22 29 32 29s16 9 13 24z" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M26 53c-2-10 1-17 6-17s8 7 6 17z" fill="#f6f1e4" />
        <path d="M21.5 41h4M21 45.5h4M42.5 41h-4M43 45.5h-4" stroke="#6c7079" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M32 53v-6" stroke="#111" strokeWidth="1.5" />
        <ellipse cx="26.5" cy="52" rx="5" ry="3" fill="#f6f1e4" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <ellipse cx="37.5" cy="52" rx="5" ry="3" fill="#f6f1e4" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M22.5 33Q32 39 41.5 33" fill="none" stroke="#111" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M22.5 33Q32 39 41.5 33" fill="none" stroke="#e0202b" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="32" cy="38.5" r="2.6" fill="#ffd23f" stroke="#111" strokeWidth="1.4" />
        <g transform="translate(32 21)">
          <path d="M-14.5-3-13-17-4.5-11.5h9L13-17l1.5 14z" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M-11.3-9.5l-.4-4.3 3.4 2.3zM11.3-9.5l.4-4.3-3.4 2.3z" fill="#e9b1ad" />
          <ellipse rx="16" ry="12.5" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M0-11.5v4M-4.5-11v2.8M4.5-11v2.8" stroke="#6c7079" strokeWidth="2" strokeLinecap="round" />
          <path d="M-15 1.5h4M-14.5 5l3.6-.8M15 1.5h-4M14.5 5l-3.6-.8" stroke="#6c7079" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cy="6" rx="6.5" ry="4.6" fill="#f6f1e4" />
          <g className="look">
            <g className="eyes">
              <ellipse cx="-6.5" cy="-1" rx="2.7" ry="3.4" fill="#111" />
              <ellipse cx="6.5" cy="-1" rx="2.7" ry="3.4" fill="#111" />
              <circle cx="-5.6" cy="-2.3" r="1" fill="#fff" />
              <circle cx="7.4" cy="-2.3" r="1" fill="#fff" />
            </g>
          </g>
          <path className="happy" d="M-9.5 0q3-4 6 0M3.5 0q3-4 6 0" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M-1.6 3h3.2L0 4.9z" fill="#111" />
          <path d="M0 5c0 2.4-3.4 2.4-3.6.4M0 5c0 2.4 3.4 2.4 3.6.4" fill="none" stroke="#111" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
      <svg className="run" viewBox="0 0 66 56" width="62" height="53">
        <g className="tail">
          <path d="M14 34C6 33 4 26 8 19" fill="none" stroke="#111" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M14 34C6 33 4 26 8 19" fill="none" stroke="#9b9fa8" strokeWidth="4.8" strokeLinecap="round" />
        </g>
        <g className="leg b" style={{ transformOrigin: '19px 38px' }}>
          <path d="M19 38v11" stroke="#111" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M19 38v11" stroke="#9b9fa8" strokeWidth="3.8" strokeLinecap="round" />
        </g>
        <g className="leg a" style={{ transformOrigin: '40px 38px' }}>
          <path d="M40 38v11" stroke="#111" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M40 38v11" stroke="#9b9fa8" strokeWidth="3.8" strokeLinecap="round" />
        </g>
        <rect x="10" y="26" width="38" height="17" rx="8.5" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M20 27v5M26 27v6M32 27v5" stroke="#6c7079" strokeWidth="2" strokeLinecap="round" />
        <g className="leg a" style={{ transformOrigin: '16px 39px' }}>
          <path d="M16 39v11" stroke="#111" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M16 39v11" stroke="#9b9fa8" strokeWidth="3.8" strokeLinecap="round" />
        </g>
        <g className="leg b" style={{ transformOrigin: '38px 40px' }}>
          <path d="M38 40v11" stroke="#111" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M38 40v11" stroke="#9b9fa8" strokeWidth="3.8" strokeLinecap="round" />
        </g>
        <path d="M37 29Q40 36.5 49 36" fill="none" stroke="#111" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M37 29Q40 36.5 49 36" fill="none" stroke="#e0202b" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="42.5" cy="37.5" r="2.6" fill="#ffd23f" stroke="#111" strokeWidth="1.4" />
        <g transform="translate(48 22) scale(.86)">
          <path d="M-14.5-3-13-17-4.5-11.5h9L13-17l1.5 14z" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M-11.3-9.5l-.4-4.3 3.4 2.3zM11.3-9.5l.4-4.3-3.4 2.3z" fill="#e9b1ad" />
          <ellipse rx="16" ry="12.5" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M0-11.5v4M-4.5-11v2.8M4.5-11v2.8" stroke="#6c7079" strokeWidth="2" strokeLinecap="round" />
          <path d="M-15 1.5h4M-14.5 5l3.6-.8M15 1.5h-4M14.5 5l-3.6-.8" stroke="#6c7079" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cy="6" rx="6.5" ry="4.6" fill="#f6f1e4" />
          <g className="eyes">
            <ellipse cx="-6.5" cy="-1" rx="2.7" ry="3.4" fill="#111" />
            <ellipse cx="6.5" cy="-1" rx="2.7" ry="3.4" fill="#111" />
            <circle cx="-5.6" cy="-2.3" r="1" fill="#fff" />
            <circle cx="7.4" cy="-2.3" r="1" fill="#fff" />
          </g>
          <path d="M-1.6 3h3.2L0 4.9z" fill="#111" />
          <path d="M0 5c0 2.4-3.4 2.4-3.6.4M0 5c0 2.4 3.4 2.4 3.6.4" fill="none" stroke="#111" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
      <svg className="nap" viewBox="0 0 66 56" width="62" height="53">
        <path d="M10 53C5 40 16 32 30 32s26 7 23 21z" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M24 34v5M30 33v6M36 34v5" stroke="#6c7079" strokeWidth="2" strokeLinecap="round" />
        <g className="">
          <path d="M13 50c8 4 18 3 24 0" fill="none" stroke="#111" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M13 50c8 4 18 3 24 0" fill="none" stroke="#9b9fa8" strokeWidth="4.8" strokeLinecap="round" />
        </g>
        <path d="M34 34.5Q29.5 42 34 49" fill="none" stroke="#111" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M34 34.5Q29.5 42 34 49" fill="none" stroke="#e0202b" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="31" cy="45" r="2.6" fill="#ffd23f" stroke="#111" strokeWidth="1.4" />
        <g transform="translate(45 41) rotate(6) scale(.86)">
          <path d="M-14.5-3-13-17-4.5-11.5h9L13-17l1.5 14z" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M-11.3-9.5l-.4-4.3 3.4 2.3zM11.3-9.5l.4-4.3-3.4 2.3z" fill="#e9b1ad" />
          <ellipse rx="16" ry="12.5" fill="#9b9fa8" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M0-11.5v4M-4.5-11v2.8M4.5-11v2.8" stroke="#6c7079" strokeWidth="2" strokeLinecap="round" />
          <path d="M-15 1.5h4M-14.5 5l3.6-.8M15 1.5h-4M14.5 5l-3.6-.8" stroke="#6c7079" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cy="6" rx="6.5" ry="4.6" fill="#f6f1e4" />
          <path d="M-9.5-.5q3 2.8 6 0M3.5-.5q3 2.8 6 0" fill="none" stroke="#111" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M-1.6 3h3.2L0 4.9z" fill="#111" />
          <path d="M0 5c0 2.4-3.4 2.4-3.6.4M0 5c0 2.4 3.4 2.4 3.6.4" fill="none" stroke="#111" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
      <span>z</span>
      <span>z</span>
      <svg className="fish" viewBox="0 0 40 18" width="38" height="17">
        <path d="M8 9h24M14 5v8M19 4v10M24 5v8M8 9 3 4M8 9l-5 5" fill="none" stroke="#111" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M8 9h24M14 5v8M19 4v10M24 5v8M8 9 3 4M8 9l-5 5" fill="none" stroke="#f6f1e4" strokeWidth="2" strokeLinecap="round" />
        <g className="meat">
          <path d="M9 9 2 2.5v13zM8 9c6-9 23-10 30 0-7 10-24 9-30 0z" fill="#4aa3df" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 6q3 3 0 6M21 5.5q3 3.5 0 7" fill="none" stroke="#1f6fa8" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <circle cx="32" cy="7.5" r="1.5" fill="#111" />
      </svg>
      {[0, 1, 2].map((i) => (
        <svg className="heart" key={i} viewBox="0 0 16 14" width="15" height="13">
          <path d="M8 13C-3 6 2-1 8 3.5 14-1 19 6 8 13z" fill="#e0202b" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  )
}

export default CursorCat
