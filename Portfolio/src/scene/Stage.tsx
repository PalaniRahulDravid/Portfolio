import { useEffect, useRef, useState } from 'react'
import { Scene, OrthographicCamera, WebGLRenderer, Mesh, MathUtils } from 'three'
import { makeRobot } from './robot'

const { lerp, smoothstep } = MathUtils
const HEAD_FOLLOW_SPEED = 1.1

export default function Stage({ reduced }: { reduced: MediaQueryList }) {
  const stage = useRef<HTMLDivElement>(null)
  const [failed, fail] = useState(false)
  useEffect(() => {
    if (failed) return
    const host = stage.current!
    const canvas = host.querySelector('canvas')!
    const about = document.getElementById('about')!
    const services = document.getElementById('services')!
    const compact = matchMedia('(max-width: 900px)')
    const fine = matchMedia('(pointer:fine)')
    const scene = new Scene()
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.01, 100)
    camera.position.z = 30
    let renderer: WebGLRenderer
    try {
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
      if (!context) throw new Error('WebGL unavailable')
      renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    } catch {
      fail(true)
      return
    }
    const { model, body, head, desk, hands, eyes } = makeRobot(scene)
    let width = 1,
      height = 1,
      frame = 0,
      visible = false,
      prev = 0
    let layoutDirty = true,
      opacity = 1,
      deskProgress = 0,
      turn = 0
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0
    function pointer(event: PointerEvent) {
      if (!fine.matches || reduced.matches || event.pointerType !== 'mouse') return
      tx = (event.clientX / width) * 2 - 1
      ty = (event.clientY / height) * 2 - 1
    }
    function reset() {
      tx = ty = 0
    }
    // Section measurements and the camera only change when the page moves.
    function updateLayout() {
      layoutDirty = false
      const still = reduced.matches
      const mobile = compact.matches
      const aboutProgress =
        mobile || still ? 0 : 1 - smoothstep(about.getBoundingClientRect().top / height, 0, 1)
      const servicesTop = mobile || still ? 1 : services.getBoundingClientRect().top / height
      deskProgress = 1 - smoothstep(servicesTop, 0, 1)
      turn = 0.16 * aboutProgress - 0.27 * deskProgress
      opacity = smoothstep(servicesTop, -0.65, 0)
      host.style.opacity = String(opacity)
      // Frame the head in the hero, then widen the camera to include the desktop.
      const scale = mobile
        ? Math.min(width * 0.166, height * 0.077)
        : lerp(
            Math.min(width * 0.084, height * 0.142),
            Math.min(width * 0.048, height * 0.081),
            deskProgress,
          )
      const cx = lerp(lerp(0.5, 0.274, aboutProgress), 0.478, deskProgress)
      const cy = mobile ? 0.465 : lerp(0.425, 0.326, deskProgress)
      const halfW = width / (2 * scale),
        halfH = height / (2 * scale)
      camera.left = -halfW
      camera.right = halfW
      camera.bottom = -halfH
      camera.top = halfH
      camera.updateProjectionMatrix()
      model.position.set((2 * cx - 1) * halfW, (1 - 2 * cy) * halfH, 0)
      model.rotation.set(0.22 * deskProgress, 0.5 * aboutProgress - 1.04 * deskProgress, 0)
      desk.visible = deskProgress > 0.02
      desk.position.y = (1 - deskProgress) * -6
      host.style.setProperty('--fade', cy * height + scale * lerp(2.48, 6.02, deskProgress) + 'px')
      host.style.setProperty('--end', cy * height + scale * lerp(3.84, 7.42, deskProgress) + 'px')
    }
    function draw(now: number) {
      frame = 0
      if (!visible || document.hidden) return
      if (layoutDirty) updateLayout()
      if (!opacity) return
      const still = reduced.matches
      const t = still ? 0 : now / 1000
      const elapsedMs = Math.min(100, now - prev)
      const damp = 1 - Math.exp((-elapsedMs * HEAD_FOLLOW_SPEED) / 125)
      x = still ? 0 : lerp(x, tx, damp)
      y = still ? 0 : lerp(y, ty, damp)
      prev = now
      body.position.y = still ? 0 : Math.sin(t * 1.75) * 0.036
      head.rotation.set(0.125 * y + 0.23 * deskProgress, 0.265 * x + turn, -0.052 * x)
      const blink = still ? 1 : 0.055 + 0.945 * smoothstep(Math.abs((t % 4.7) - 3.2), 0.015, 0.115)
      eyes.forEach((eye) => (eye.scale.y = blink))
      if (desk.visible)
        hands.forEach(
          (hand, i) => (hand.position.y = -3.11 + Math.sin(t * 9 + i * Math.PI) * 0.077),
        )
      renderer.render(scene, camera)
      if (!still) schedule()
    }
    function schedule() {
      if (visible && !frame && !document.hidden) frame = requestAnimationFrame(draw)
    }
    function invalidate() {
      layoutDirty = true
      schedule()
    }
    function scroll() {
      if (!compact.matches && !reduced.matches) invalidate()
    }
    function size() {
      if (!host.clientWidth || !host.clientHeight) return
      width = host.clientWidth
      height = host.clientHeight
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65))
      renderer.setSize(width, height, false)
      invalidate()
    }
    function lost() {
      fail(true)
    }
    const resize = new ResizeObserver(size)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      invalidate()
    })
    size()
    resize.observe(host)
    observer.observe(host)
    canvas.addEventListener('webglcontextlost', lost)
    reduced.addEventListener('change', invalidate)
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('visibilitychange', schedule)
    document.addEventListener('pointermove', pointer)
    document.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      canvas.removeEventListener('webglcontextlost', lost)
      reduced.removeEventListener('change', invalidate)
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('visibilitychange', schedule)
      document.removeEventListener('pointermove', pointer)
      document.removeEventListener('pointerleave', reset)
      scene.traverse((obj) => {
        if (obj instanceof Mesh) {
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [failed, reduced])
  return (
    <div className={'stage-anchor' + (failed ? ' fallback' : '')} aria-hidden="true">
      <div className="stage" ref={stage}>
        {failed ? <strong>PRD</strong> : <canvas />}
      </div>
    </div>
  )
}
