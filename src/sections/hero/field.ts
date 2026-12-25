import { AmbientLight, BoxGeometry, Color, DirectionalLight, Group, InstancedMesh, MeshLambertMaterial, Object3D, PerspectiveCamera, Scene, Vector2, WebGLRenderer } from 'three'

/** La N de Nhdev en una cuadrícula de 7 × 7. */
const LETTER = ['11...11', '111..11', '1111.11', '11.1.11', '11.1111', '11..111', '11...11']
const FOV = 32
const HEADER = 64
const OVERFLOW = 320 // píxeles extra a cada lado para cubrir los bordes al inclinar la escena

const low = new Color('#060906')
const high = new Color('#4b7d30')
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number) => Math.min(1, Math.max(0, v))
/** Tono propio y estable de cada bloque, para que la superficie no sea uniforme. */
const shade = (column: number, row: number) => 0.78 + 0.22 * Math.abs(Math.sin(column * 12.9 + row * 78.2))

/** Relieve de bloques: una N que sobresale de un campo en movimiento lento y cede al paso del puntero. */
export function createField(canvas: HTMLCanvasElement, still: boolean) {
  const area = canvas.parentElement!
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200)
  const group = new Group()
  const key = new DirectionalLight('#f3ffe6', 2.6)
  key.position.set(5, 9, 5)
  const side = new DirectionalLight('#b9e08a', 0.7)
  side.position.set(-10, 1, 3)
  scene.add(group, key, side, new AmbientLight('#ffffff', 0.5))

  const geometry = new BoxGeometry(0.965, 0.965, 4)
  const material = new MeshLambertMaterial() // mate: sin reflejos, el fondo se mantiene negro
  const dummy = new Object3D()
  const color = new Color()
  const pointer = new Vector2(-100, -100)
  const tilt = new Vector2()

  let mesh: InstancedMesh | null = null
  let columns = 0, rows = 0, cell = 60, margin = 0
  let letterColumn = 0, letterRow = 0
  let heights = new Float32Array()
  let frame = 0, visible = true, started = performance.now()

  function layout() {
    const { clientWidth: width, clientHeight: height } = area
    const wide = width >= 1024
    // La letra va en el hueco más alto que quede bajo la cabecera: sobre el código o sobre el texto
    const above = (selector: string) => height - HEADER - (area.querySelector<HTMLElement>(selector)?.offsetHeight ?? 340) - 72
    const overCode = above('[data-panel]'), overText = above('[data-intro]')
    const useText = wide && overCode < 300 && overText > overCode
    const free = !wide ? Math.min(width * 0.82, 416, innerHeight * 0.6) : useText ? overText : overCode
    cell = Math.min(76, Math.max(24, free / 8.4))
    margin = Math.ceil(OVERFLOW / cell)
    columns = Math.ceil(width / cell) + margin * 2
    rows = Math.ceil(height / cell) + margin * 2
    // Centro de la N: a la derecha en pantallas anchas, arriba y centrada en celular
    const centerX = !wide || useText ? width * 0.5 : width * 0.7
    const centerY = HEADER + free / 2
    letterColumn = Math.round(centerX / cell - 3.5) + margin
    letterRow = Math.round(centerY / cell - 3.5) + margin

    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.z = height / cell / 2 / Math.tan((FOV * Math.PI) / 360)
    camera.updateProjectionMatrix()

    if (mesh) { group.remove(mesh); mesh.dispose() }
    mesh = new InstancedMesh(geometry, material, columns * rows)
    heights = new Float32Array(columns * rows)
    group.add(mesh)
  }

  function draw(now: number) {
    if (!mesh) return
    const time = still ? 0 : (now - started) / 1000
    const scale = cell / 54 // la onda mide lo mismo en todas las pantallas
    const intro = still ? 1 : clamp(time / 1.8)
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const i = row * columns + column
        const inLetter = LETTER[row - letterRow]?.[column - letterColumn] === '1'
        const x = column * scale, y = row * scale
        const wave = Math.sin(x * 0.27 + y * 0.44 - time * 0.4) * 0.75 + Math.sin(x * 0.13 - y * 0.21 + time * 0.23) * 0.45
        const distance = Math.hypot(column - margin + 0.5 - pointer.x, row - margin + 0.5 - pointer.y)
        const press = Math.exp(-(distance * distance) / 5)
        const target = (inLetter ? 1.1 + wave * 0.3 : wave * 0.26) * intro + press * (inLetter ? -0.75 : 0.45)
        heights[i] = still ? target : mix(heights[i], target, 0.07)

        dummy.position.set(column - columns / 2 + 0.5, rows / 2 - row - 0.5, heights[i] - 2)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
        mesh.setColorAt(i, color.copy(low).lerp(high, clamp((heights[i] - 0.04) / 1.15) * shade(column, row)))
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    group.rotation.x = mix(group.rotation.x, -0.2 + tilt.y * 0.05, still ? 1 : 0.05)
    group.rotation.y = mix(group.rotation.y, 0.16 + Math.sin(time * 0.22) * 0.04 + tilt.x * 0.07, still ? 1 : 0.05)
    renderer.render(scene, camera)
  }

  function loop(now: number) {
    draw(now)
    frame = requestAnimationFrame(loop)
  }
  function run() {
    cancelAnimationFrame(frame)
    if (still) draw(0)
    else if (visible) frame = requestAnimationFrame(loop)
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const box = area.getBoundingClientRect()
    pointer.set((e.clientX - box.left) / cell, (e.clientY - box.top) / cell)
    tilt.set(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1)
  }
  const onLeave = () => { pointer.set(-100, -100); tilt.set(0, 0) }

  const resizer = new ResizeObserver(() => { layout(); run() })
  const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() })
  resizer.observe(area)
  watcher.observe(area)
  if (!still) {
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
  }

  return () => {
    cancelAnimationFrame(frame)
    resizer.disconnect()
    watcher.disconnect()
    area.removeEventListener('pointermove', onMove)
    area.removeEventListener('pointerleave', onLeave)
    mesh?.dispose()
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
}
