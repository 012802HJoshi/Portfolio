// PSX Doom fire, drawn with text characters. A grid holds heat values from 0 to 36.
// The bottom row burns at 36. Every other cell copies the cell below it, loses a
// little heat and drifts sideways.
const PALETTE = [
  '#070707', '#1F0707', '#2F0F07', '#470F07', '#571707', '#671F07', '#771F07', '#8F2707',
  '#9F2F07', '#AF3F07', '#BF4707', '#C74707', '#DF4F07', '#DF5707', '#DF5707', '#D75F07',
  '#D75F07', '#D7670F', '#CF6F0F', '#CF770F', '#CF7F0F', '#CF8717', '#C78717', '#C78F17',
  '#C7971F', '#BF9F1F', '#BF9F1F', '#BFA727', '#BFA727', '#BFAF2F', '#B7AF2F', '#B7B72F',
  '#B7B737', '#CFCF6F', '#DFDF9F', '#EFEFC7', '#FFFFFF',
]
const RAMP = " ..'`,:;-~=+i!lcvxzoaesUJCLQ0ZO8%&W#@"
const CELL_W = 6
const CELL_H = 9
// Sharp on high-resolution screens, without wasting work on normal ones.
const SCALE = typeof window !== 'undefined' && window.devicePixelRatio > 1 ? 2 : 1
const FRAME_MS = 48
const THUMB_W = 408
const THUMB_H = 244

export class Fire {
  // level: flame height, 1 is full. scroll animations change it.
  level = 1
  time = 0
  last = 0
  running = false

  // lit: start with a full fire. Without it the strip starts black and the flames climb.
  constructor(canvas, thumb, lit = true) {
    this.canvas = canvas
    this.thumb = thumb
    this.sizer = new ResizeObserver(() => this.fit())
    this.fit(lit)
    this.sizer.observe(canvas)
    document.fonts?.load('500 10px "JetBrains Mono"').then(() => {
      if (!this.canvas) return
      this.makeGlyphs()
      this.draw()
    })
  }

  destroy() {
    this.stop()
    this.sizer.disconnect()
    this.canvas = null
  }

  start() {
    if (this.running) return
    this.running = true
    this.frame = requestAnimationFrame(this.tick)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.frame)
  }

  // Jump to a fully burning picture.
  ignite() {
    for (let i = 0; i < this.rows * 3; i++) this.burn()
    this.draw()
  }

  tick = (now) => {
    if (!this.running) return
    this.frame = requestAnimationFrame(this.tick)
    if (now - this.last < FRAME_MS) return
    this.last = now
    this.burn()
    this.draw()
  }

  fit(lit = true) {
    const { canvas } = this
    if (!canvas?.clientWidth) return
    const cols = Math.ceil(canvas.clientWidth / CELL_W)
    const rows = Math.ceil(canvas.clientHeight / CELL_H)
    if (cols === this.cols && rows === this.rows) return
    this.cols = cols
    this.rows = rows
    canvas.width = Math.round(canvas.clientWidth * SCALE)
    canvas.height = Math.round(canvas.clientHeight * SCALE)
    // Whole cells, so this can be a little larger than the canvas.
    this.image = new ImageData(cols * CELL_W * SCALE, rows * CELL_H * SCALE)
    this.pixels = new Uint32Array(this.image.data.buffer)
    this.heat = new Uint8Array(cols * (rows + 1)).fill(36, cols * rows)
    this.drawn = new Uint8Array(cols * rows).fill(255)
    this.makeGlyphs()
    if (lit) this.ignite()
    else this.draw()
  }

  makeGlyphs() {
    const w = CELL_W * SCALE
    const h = CELL_H * SCALE
    const sheet = document.createElement('canvas')
    sheet.width = w * 37
    sheet.height = h
    const g = sheet.getContext('2d')
    g.font = `500 ${9.5 * SCALE}px "JetBrains Mono", Menlo, Consolas, monospace`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = PALETTE[0]
    g.fillRect(0, 0, sheet.width, h)
    for (let i = 1; i < 37; i++) {
      // Each character sits on a cooler color from the palette, so the flames look solid.
      g.fillStyle = PALETTE[Math.round(i * 0.36)]
      g.fillRect(w * i, 0, w, h)
      g.fillStyle = PALETTE[i]
      g.fillText(RAMP[i], w * i + w / 2, h / 2 + SCALE * 0.5)
    }
    // Plain pixels are much faster to copy than thousands of small drawImage calls per frame.
    this.glyphs = new Uint32Array(g.getImageData(0, 0, sheet.width, h).data.buffer)
    this.drawn.fill(255)
  }

  burn() {
    const { heat, cols, rows } = this
    const cool = 37 / (rows * 0.78 * Math.max(this.level, 0.1))
    const t = (this.time += 0.05)
    // Slow waves along the base make some flames tall and others short.
    const wave = Array.from(
      { length: cols },
      (_, x) =>
        cool *
        (1 +
          0.34 * Math.sin(x * 0.061 + t * 0.7) +
          0.26 * Math.sin(x * 0.143 - t) +
          0.16 * Math.sin(x * 0.31 + t * 1.7)),
    )
    for (let y = 1; y <= rows; y++) {
      for (let x = 0; x < cols; x++) {
        const drift = (Math.random() * 3) | 0
        const to = (y - 1) * cols + ((x - drift + 1 + cols) % cols)
        const loss = Math.random() * wave[x] * 2
        const extra = Math.random() < loss % 1 ? 1 : 0
        heat[to] = Math.max(0, heat[y * cols + x] - (loss | 0) - extra)
      }
    }
  }

  draw() {
    const { canvas, thumb, cols, rows } = this
    if (!canvas || !this.heat) return
    const g = canvas.getContext('2d')
    const w = CELL_W * SCALE
    const h = CELL_H * SCALE
    const { pixels, glyphs } = this
    const stride = cols * w
    const sheet = w * 37
    for (let i = 0; i < cols * rows; i++) {
      const v = this.heat[i]
      if (v === this.drawn[i]) continue
      this.drawn[i] = v
      let from = v * w
      let to = ((i / cols) | 0) * h * stride + (i % cols) * w
      for (let y = 0; y < h; y++, from += sheet, to += stride) {
        for (let x = 0; x < w; x++) pixels[to + x] = glyphs[from + x]
      }
    }
    g.putImageData(this.image, 0, 0)
    if (!thumb) return
    if (thumb.width !== THUMB_W) {
      thumb.width = THUMB_W
      thumb.height = THUMB_H
    }
    const sw = Math.min(canvas.width, (canvas.height * THUMB_W) / THUMB_H)
    thumb
      .getContext('2d')
      .drawImage(canvas, (canvas.width - sw) / 2, 0, sw, canvas.height, 0, 0, THUMB_W, THUMB_H)
  }
}
