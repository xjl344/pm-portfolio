import { useEffect, useRef, useState } from 'react'

export interface HeroCardConfig {
  id: string
  image: string
  overlay?: string
  label: string
  sub: string
  accent: string
  isFrosted?: boolean
}

interface WavingCardCanvasProps {
  card: HeroCardConfig
  phaseOffset: number
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>
}

const VERT_SRC = `
  attribute vec2 a_pos;
  attribute vec2 a_uv;
  uniform float u_time;
  uniform float u_phase;
  uniform vec2 u_pointer;
  uniform float u_hover;
  varying vec2 v_uv;
  varying float v_shade;

  void main() {
    v_uv = a_uv;
    vec2 p = a_pos;

    // 柔和的斜向微风波浪（像 slsh.studio 飘动的软玻璃/织物）
    float w1 = sin(p.x * 3.1 + u_time * 1.55 + u_phase) * 0.036;
    float w2 = cos(p.y * 2.5 - u_time * 1.25 + u_phase * 1.3) * 0.028;
    float w3 = sin((p.x + p.y) * 2.2 + u_time * 0.95 + u_phase) * 0.018;
    float wave = w1 + w2 + w3;

    // 鼠标划过时的局部轻轻拨动
    float dist = length(p - u_pointer);
    float push = exp(-dist * dist * 3.8) * u_hover * 0.065 * sin(u_time * 3.2 - dist * 5.0 + 1.2);

    float z = wave + push;

    // 边缘微微随风摆动（让四条边真的呈现柔美曲线）
    p.x += z * 0.22 * (0.4 + 0.6 * p.y);
    p.y += z * 0.14 * (0.4 + 0.6 * p.x);

    // 简易透视投影 + 缩放留出波浪呼吸边距避免裁切
    float perspective = 1.0 / (1.0 - z * 0.65);
    vec2 projected = p * 0.84 * perspective;

    // 柔和明暗高光（让波浪有真实立体起伏感）
    v_shade = clamp(0.96 + z * 1.55, 0.82, 1.12);

    gl_Position = vec4(projected, z * 0.2, 1.0);
  }
`

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_tex;
  varying vec2 v_uv;
  varying float v_shade;

  void main() {
    vec4 color = texture2D(u_tex, v_uv);
    if (color.a < 0.01) discard;
    gl_FragColor = vec4(color.rgb * v_shade, color.a);
  }
`

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const ir = img.width / img.height
  const cr = w / h
  let dw = w
  let dh = h
  let dx = x
  let dy = y
  if (ir > cr) {
    dw = h * ir
    dx = x - (dw - w) / 2
  } else {
    dh = w / ir
    dy = y - (dh - h) / 2
  }
  ctx.drawImage(img, dx, dy, dw, dh)
}

async function buildCardTextureCanvas(card: HeroCardConfig): Promise<HTMLCanvasElement> {
  const W = 640
  const H = 800
  const R = 36
  const off = document.createElement('canvas')
  off.width = W
  off.height = H
  const ctx = off.getContext('2d')!

  ctx.clearRect(0, 0, W, H)

  // 圆角裁剪
  ctx.save()
  drawRoundedRect(ctx, 2, 2, W - 4, H - 4, R)
  ctx.clip()

  const bg = await loadImg(card.image)
  drawCover(ctx, bg, 0, 0, W, H)

  if (card.overlay) {
    const ov = await loadImg(card.overlay)
    const padX = 42
    const ow = W - padX * 2
    const oh = (ov.height / ov.width) * ow
    const oy = (H - oh) / 2 - 12

    ctx.save()
    ctx.shadowColor = 'rgba(10, 18, 40, 0.28)'
    ctx.shadowBlur = 32
    ctx.shadowOffsetY = 16
    drawRoundedRect(ctx, padX, oy, ow, oh, 18)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.restore()

    ctx.save()
    drawRoundedRect(ctx, padX, oy, ow, oh, 18)
    ctx.clip()
    ctx.drawImage(ov, padX, oy, ow, oh)
    ctx.restore()
  }

  if (card.isFrosted) {
    // 极轻的毛玻璃柔白叠层，让文字清晰利落
    const grad = ctx.createLinearGradient(0, 0, W, H)
    grad.addColorStop(0, 'rgba(255,255,255,0.22)')
    grad.addColorStop(1, 'rgba(255,255,255,0.08)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, W, H)

    // 顶部微标
    ctx.fillStyle = 'rgba(10,10,10,0.52)'
    ctx.font = '500 22px "JetBrains Mono", monospace'
    ctx.fillText(card.label, 48, 74)
    ctx.fillText('+', W - 64, 74)

    // 左下角细线与标语
    ctx.fillStyle = 'rgba(10,10,10,0.3)'
    ctx.fillRect(48, H - 238, 76, 3)

    ctx.fillStyle = '#0a0a0a'
    ctx.font = '600 44px "Inter", "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillText('谢俊磊', 48, H - 166)
    ctx.fillText('2026 作品集', 48, H - 110)

    ctx.fillStyle = 'rgba(10,10,10,0.48)'
    ctx.font = '500 19px "JetBrains Mono", monospace'
    ctx.fillText('AI PRODUCT PORTFOLIO · 2026', 48, H - 62)
  } else {
    const grad = ctx.createLinearGradient(0, H * 0.62, 0, H)
    grad.addColorStop(0, 'rgba(0,0,0,0)')
    grad.addColorStop(1, 'rgba(0,0,0,0.62)')
    ctx.fillStyle = grad
    ctx.fillRect(0, H * 0.62, W, H * 0.38)

    ctx.fillStyle = 'rgba(255,255,255,0.82)'
    ctx.font = '500 20px "JetBrains Mono", monospace'
    ctx.fillText(card.label, 44, H - 92)

    ctx.fillStyle = '#ffffff'
    ctx.font = '600 30px "Inter", "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillText(card.sub, 44, H - 48)
  }

  ctx.restore()

  // 精致 2px 玻璃描边
  drawRoundedRect(ctx, 2, 2, W - 4, H - 4, R)
  ctx.lineWidth = 2.5
  ctx.strokeStyle = card.isFrosted ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.42)'
  ctx.stroke()

  return off
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, source)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

export function WavingCardCanvas({ card, phaseOffset, pointerRef }: WavingCardCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setFallback(true)
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    })
    if (!gl) {
      setFallback(true)
      return
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) {
      setFallback(true)
      return
    }

    const prog = gl.createProgram()
    if (!prog) {
      setFallback(true)
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true)
      return
    }
    gl.useProgram(prog)

    // 构建 26×32 细分网格，让波浪边缘丝滑无锯齿
    const segX = 26
    const segY = 32
    const verts: number[] = []
    const indices: number[] = []
    for (let iy = 0; iy <= segY; iy++) {
      const v = iy / segY
      const py = 1 - v * 2
      for (let ix = 0; ix <= segX; ix++) {
        const u = ix / segX
        const px = u * 2 - 1
        verts.push(px, py, u, v)
      }
    }
    for (let iy = 0; iy < segY; iy++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = iy * (segX + 1) + ix
        const b = a + 1
        const c = a + (segX + 1)
        const d = c + 1
        indices.push(a, c, b, b, c, d)
      }
    }

    const vbo = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)

    const ibo = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    const aUv = gl.getAttribLocation(prog, 'a_uv')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0)
    gl.enableVertexAttribArray(aUv)
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8)

    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uPhase = gl.getUniformLocation(prog, 'u_phase')
    const uPointer = gl.getUniformLocation(prog, 'u_pointer')
    const uHover = gl.getUniformLocation(prog, 'u_hover')

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    let disposed = false
    let rafId = 0
    let ready = false
    let smoothHover = 0
    let smoothPx = 0
    let smoothPy = 0
    const start = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const tw = Math.max(2, Math.round(rect.width * dpr))
      const th = Math.max(2, Math.round(rect.height * dpr))
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw
        canvas.height = th
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    buildCardTextureCanvas(card)
      .then((texCanvas) => {
        if (disposed) return
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas)
        ready = true
        resize()
      })
      .catch(() => {
        if (!disposed) setFallback(true)
      })

    const render = (now: number) => {
      if (disposed) return
      rafId = requestAnimationFrame(render)
      if (!ready) return

      resize()
      const t = (now - start) / 1000
      const targetHover = pointerRef.current.active ? 1 : 0
      smoothHover += (targetHover - smoothHover) * 0.08
      smoothPx += (pointerRef.current.x * 2 - smoothPx) * 0.1
      smoothPy += (-pointerRef.current.y * 2 - smoothPy) * 0.1

      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uTime, t)
      gl.uniform1f(uPhase, phaseOffset)
      gl.uniform2f(uPointer, smoothPx, smoothPy)
      gl.uniform1f(uHover, smoothHover)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
    }

    rafId = requestAnimationFrame(render)
    window.addEventListener('resize', resize)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      gl.deleteTexture(tex)
      gl.deleteBuffer(vbo)
      gl.deleteBuffer(ibo)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [card, phaseOffset, pointerRef])

  if (fallback) {
    return (
      <div
        className={`mood-grain relative aspect-[4/5] w-full overflow-hidden rounded-2xl border shadow-[0_24px_60px_rgba(10,15,28,0.16)] ${
          card.isFrosted ? 'border-white/90 bg-white/80' : 'border-black/10 bg-[#f2f2f0]'
        }`}
      >
        <img src={card.image} alt={card.sub} className="h-full w-full object-cover" />
        {card.overlay && (
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-white/80 bg-white shadow-xl">
            <img src={card.overlay} alt="真实界面" className="block w-full object-cover" />
          </div>
        )}
        {card.isFrosted ? (
          <div className="absolute inset-0 flex flex-col justify-between p-5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-black/55">
              <span>{card.label}</span>
              <span>+</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-px w-10 bg-black/30" />
              <p className="text-[18px] leading-snug font-semibold tracking-tight text-ink">
                谢俊磊
                <br />
                2026 作品集
              </p>
              <p className="font-mono text-[9.5px] tracking-[0.12em] text-black/50 uppercase">
                AI PRODUCT PORTFOLIO · 2026
              </p>
            </div>
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 text-white">
            <p className="font-mono text-[10px] tracking-[0.12em] text-white/80">{card.label}</p>
            <p className="mt-0.5 text-[13px] font-medium">{card.sub}</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="relative aspect-[4/5] w-full">
      {/* 柔和底部投影 */}
      <div className="pointer-events-none absolute inset-4 rounded-3xl bg-black/10 blur-2xl" />
      {/* 稍微外扩画布给波浪边缘留足摆动空间，绝不裁切 */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute -inset-[10%] h-[120%] w-[120%] block"
        aria-label={card.sub}
      />
    </div>
  )
}
