import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }
type Basin = { x: number; y: number; depth: number; spreadX: number; spreadY: number }

export default function GradientField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const basins: Basin[] = [
      { x: 0.28, y: 0.58, depth: 0.24, spreadX: 0.13, spreadY: 0.20 },
      { x: 0.56, y: 0.42, depth: 0.33, spreadX: 0.12, spreadY: 0.17 },
      { x: 0.80, y: 0.64, depth: 0.58, spreadX: 0.20, spreadY: 0.23 },
    ]

    const surface = (u: number, v: number) => {
      let value = 0.70 + 0.07 * Math.sin(u * 15 + v * 7) + 0.045 * Math.cos(v * 18 - u * 5)
      for (const basin of basins) {
        const dx = (u - basin.x) / basin.spreadX
        const dy = (v - basin.y) / basin.spreadY
        value -= basin.depth * Math.exp(-0.5 * (dx * dx + dy * dy))
      }
      return value
    }

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, rect.width)
      const height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const background = ctx.createLinearGradient(0, 0, width, height)
      background.addColorStop(0, '#050706')
      background.addColorStop(0.58, '#090d09')
      background.addColorStop(1, '#020302')
      ctx.fillStyle = background
      ctx.fillRect(0, 0, width, height)

      const glow = ctx.createRadialGradient(width * 0.78, height * 0.38, 0, width * 0.78, height * 0.38, width * 0.58)
      glow.addColorStop(0, 'rgba(142, 180, 76, 0.18)')
      glow.addColorStop(0.55, 'rgba(106, 135, 59, 0.07)')
      glow.addColorStop(1, 'rgba(106, 135, 59, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(194, 232, 107, 0.055)'
      ctx.lineWidth = 1
      const grid = width < 640 ? 28 : 44
      for (let i = 0; i <= grid; i++) {
        const x = (i / grid) * width
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let i = 0; i <= 12; i++) {
        const y = (i / 12) * height
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      const project = (u: number, v: number, z: number): Point => ({
        x: width * (0.08 + u * 0.84),
        y: height * (0.66 + v * 0.16 - z * 0.31),
      })

      const columns = width < 640 ? 30 : 42
      const rows = width < 640 ? 14 : 18
      const vertices: Point[][] = []
      for (let j = 0; j <= rows; j++) {
        const row: Point[] = []
        const v = j / rows
        for (let i = 0; i <= columns; i++) {
          row.push(project(i / columns, v, surface(i / columns, v)))
        }
        vertices.push(row)
      }

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < columns; i++) {
          const a = vertices[j][i]
          const b = vertices[j][i + 1]
          const c = vertices[j + 1][i]
          const d = vertices[j + 1][i + 1]
          const u = (i + 0.5) / columns
          const v = (j + 0.5) / rows
          const z = surface(u, v)
          const basinLight = Math.max(...basins.map((basin) =>
            Math.exp(-(((u - basin.x) / basin.spreadX) ** 2 + ((v - basin.y) / basin.spreadY) ** 2)),
          ))
          ctx.fillStyle = `rgba(137, 171, 77, ${(0.012 + basinLight * 0.024 + (1 - z) * 0.010).toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.lineTo(d.x, d.y)
          ctx.closePath()
          ctx.fill()
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(d.x, d.y)
          ctx.lineTo(c.x, c.y)
          ctx.closePath()
          ctx.fill()
        }
      }

      ctx.lineWidth = 0.8
      for (let j = 0; j <= rows; j++) {
        ctx.strokeStyle = `rgba(194, 232, 107, ${j % 3 === 0 ? 0.17 : 0.075})`
        ctx.beginPath()
        vertices[j].forEach((point, i) => i === 0 ? ctx.moveTo(point.x, point.y) : ctx.lineTo(point.x, point.y))
        ctx.stroke()
      }
      for (let i = 0; i <= columns; i += 2) {
        ctx.strokeStyle = `rgba(194, 232, 107, ${i % 6 === 0 ? 0.14 : 0.055})`
        ctx.beginPath()
        for (let j = 0; j <= rows; j++) {
          const point = vertices[j][i]
          if (j === 0) ctx.moveTo(point.x, point.y)
          else ctx.lineTo(point.x, point.y)
        }
        ctx.stroke()
      }

      basins.forEach((basin, basinIndex) => {
        for (let ring = 1; ring <= 4; ring++) {
          const radius = 0.035 + ring * 0.026
          ctx.beginPath()
          for (let p = 0; p <= 90; p++) {
            const angle = (p / 90) * Math.PI * 2
            const u = Math.max(0.01, Math.min(0.99, basin.x + Math.cos(angle) * radius * 1.15))
            const v = Math.max(0.01, Math.min(0.99, basin.y + Math.sin(angle) * radius * 0.72))
            const point = project(u, v, surface(u, v) + 0.004)
            if (p === 0) ctx.moveTo(point.x, point.y)
            else ctx.lineTo(point.x, point.y)
          }
          ctx.strokeStyle = `rgba(206, 234, 149, ${(0.12 - ring * 0.020 + (basinIndex === 2 ? 0.025 : 0)).toFixed(3)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }

        const point = project(basin.x, basin.y, surface(basin.x, basin.y) + 0.018)
        const haloRadius = basinIndex === 2 ? 20 : 13
        const halo = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, haloRadius)
        halo.addColorStop(0, basinIndex === 2 ? 'rgba(216, 245, 138, 0.30)' : 'rgba(194, 232, 107, 0.18)')
        halo.addColorStop(1, 'rgba(194, 232, 107, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(point.x, point.y, haloRadius, 0, Math.PI * 2)
        ctx.fill()
      })

    }

    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
