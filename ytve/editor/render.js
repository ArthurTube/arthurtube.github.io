import { Muxer, ArrayBufferTarget } from './muxer.mjs'

const RATE = 48000
const speeds = [.125, .25, .5, 1, 2, 4, 8]
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const num = (value, fallback) => Number.isFinite(value) ? value : fallback
const timecode = (index, rate) => Math.round(index * 1e6 / rate)

export function schedule(project, fps = 30) {
  let end = 0
  const video = project.videos.map((clip, i) => {
    const speed = Number.isFinite(clip.speed) && clip.speed >= .125 && clip.speed <= 8 ? clip.speed : 1
    const length = (clip.end_ms - clip.start_ms) / 1000 / speed
    if (!(length > 0)) throw Error('Invalid clip duration: ' + clip.title)
    const next = project.videos[i+1]
    const nextLength = next ? (next.end_ms - next.start_ms) / 1000 / (next.speed || 1) : 0
    const overlap = next && FeatureRender.transitions.includes(clip.transition)
      ? clamp(num(clip.overlap, .5), 0, Math.min(length, nextLength) / 2) : 0
    const entry = { clip, speed, length, start: end, end: end + length, overlap }
    end = entry.end - overlap
    return entry
  })
  if (!video.length) throw Error('Add at least one video or photo')
  return { video, frames: Math.max(1, Math.ceil(end * fps - 1e-8)) }
}

function waitFor(target, event, signal) {
  signal.throwIfAborted()
  return new Promise((resolve, reject) => {
    const listeners = new AbortController()
    const options = { once: true, signal: listeners.signal }
    function finish(error) {
      listeners.abort()
      clearTimeout(timer)
      if (error) reject(error)
      else resolve()
    }
    const timer = setTimeout(() => finish(Error('Media operation timed out: ' + event)), 15000)
    target.addEventListener(event, () => finish(), options)
    target.addEventListener('error', () => finish(Error('Unable to decode ' + target.src)), options)
    signal.addEventListener('abort', () => finish(signal.reason), options)
  })
}

function localURL(path) {
  const url = new URL(path, location.href)
  if (url.protocol !== 'blob:' || url.origin !== location.origin) throw Error('Local media only')
  return url.href
}

async function mix(project, timeline, fps, signal) {
  const length = timeline.frames * RATE / fps
  const context = new OfflineAudioContext(2, length, RATE)
  const sources = timeline.video.map((entry, index) => ({ ...entry,
    fadeIn: timeline.video[index-1]?.overlap || 0, fadeOut: entry.overlap }))
  for (const clip of project.audios) {
    const start = clamp(num(clip.offset, 0), 0, length / RATE)
    sources.push({ clip, start, speed: 1, length: (clip.end_ms-clip.start_ms)/1000 })
  }
  const buffers = new Map()
  for (const part of sources) {
    const { clip } = part
    if (clip.type === 'image' || part.start >= length / RATE) continue
    const url = localURL(clip.url)
    if (!buffers.has(url)) {
      const response = await fetch(url, { signal })
      if (!response.ok) throw Error('Cannot read audio from ' + clip.title)
      const data = await response.arrayBuffer()
      try {
        buffers.set(url, await context.decodeAudioData(data))
      } catch (error) {
        if (clip.type === 'audio') throw Error('Cannot decode audio file ' + clip.title, { cause: error })
        const probe = document.createElement('video')
        const loaded = waitFor(probe, 'loadeddata', signal)
        probe.src = url
        await loaded
        if (probe.webkitAudioDecodedByteCount > 0 || probe.audioTracks?.length) {
          throw Error('Cannot mix the audio track in ' + clip.title, { cause: error })
        }
        buffers.set(url, null)
      }
    }
    const buffer = buffers.get(url)
    if (!buffer) continue
    const source = context.createBufferSource()
    const gain = context.createGain()
    const bass = context.createBiquadFilter()
    const treble = context.createBiquadFilter()
    const pan = context.createStereoPanner()
    source.buffer = buffer
    source.playbackRate.value = part.speed
    bass.type = 'lowshelf'
    bass.frequency.value = 250
    bass.gain.value = clamp(num(clip.bass, 0), -24, 24)
    treble.type = 'highshelf'
    treble.frequency.value = 3500
    treble.gain.value = clamp(num(clip.treble, 0), -24, 24)
    pan.pan.value = clamp(num(clip.pan, 0), -1, 1)
    const volume = clip.muted ? 0 : clamp(num(clip.volume, clip.type === 'audio' ? .3 : 1), 0, 1)
    const duration = Math.min(part.length, length / RATE - part.start)
    const incoming = clamp(Math.max(num(clip.fadeIn, 0), part.fadeIn || 0), 0, duration / 2)
    const outgoing = clamp(Math.max(num(clip.fadeOut, 0), part.fadeOut || 0), 0, duration / 2)
    gain.gain.setValueAtTime(incoming ? 0 : volume, part.start)
    if (incoming) gain.gain.linearRampToValueAtTime(volume, part.start + incoming)
    gain.gain.setValueAtTime(volume, part.start + duration - outgoing)
    if (outgoing) gain.gain.linearRampToValueAtTime(0, part.start + duration)
    source.connect(bass).connect(treble).connect(pan).connect(gain).connect(context.destination)
    source.start(part.start, clip.start_ms / 1000, duration * part.speed)
  }
  const audio = await context.startRendering()
  signal.throwIfAborted()
  return audio
}

function canvas(width, height) {
  return Object.assign(document.createElement('canvas'), { width, height })
}

async function compositor(timeline, width, height, signal) {
  const output = canvas(width, height).getContext('2d', { willReadFrequently: true })
  const slots = []
  try {
    for (const { clip } of timeline.video) {
      const image = clip.type === 'image'
      const media = document.createElement(image ? 'img' : 'video')
      const loaded = waitFor(media, image ? 'load' : 'loadeddata', signal)
      slots.push({ media, ctx: canvas(width, height).getContext('2d', { willReadFrequently: true }) })
      media.src = localURL(clip.url)
      await loaded
    }
  } catch (error) {
    for (const { media } of slots) media.removeAttribute('src')
    throw error
  }
  async function paint(entry, index, time) {
    const { clip } = entry
    const { media, ctx } = slots[index]
    const local = time - entry.start
    if (clip.type === 'video') {
      const position = clamp(clip.start_ms / 1000 + local * entry.speed, 0, media.duration - .001)
      if (Math.abs(media.currentTime - position) > .0001) {
        const seeked = waitFor(media, 'seeked', signal)
        media.currentTime = position
        await seeked
      }
    }
    const sourceWidth = media.videoWidth || media.naturalWidth
    const sourceHeight = media.videoHeight || media.naturalHeight
    const p = clamp(local / entry.length, 0, 1)
    const zoom = clip.kenBurns && clip.type === 'image' ? 1 + p * .25 : 1
    const angle = num(clip.rotation, 0) * Math.PI/180
    const rotatedW = Math.abs(sourceWidth*Math.cos(angle)) + Math.abs(sourceHeight*Math.sin(angle))
    const rotatedH = Math.abs(sourceWidth*Math.sin(angle)) + Math.abs(sourceHeight*Math.cos(angle))
    const scale = Math.min(width / rotatedW, height / rotatedH) * zoom
    const crop = clamp(num(clip.crop,0),0,80)/200
    const w = sourceWidth * scale
    const h = sourceHeight * scale
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, width, height)
    ctx.save()
    ctx.translate(width/2,height/2)
    ctx.rotate(angle)
    ctx.filter = `brightness(${clamp(num(clip.brightness,100),0,200)}%) contrast(${clamp(num(clip.contrast,100),0,200)}%) saturate(${clamp(num(clip.saturation,100),0,300)}%)`
    ctx.drawImage(media, sourceWidth*crop, sourceHeight*crop,
      sourceWidth*(1-2*crop), sourceHeight*(1-2*crop), -w/2, -h/2, w, h)
    ctx.restore()
    const temperature = clamp(num(clip.temperature,0),-100,100)
    const fill = clamp(num(clip.fillLight,0),0,100)/100
    if (temperature || fill) {
      const frame = ctx.getImageData(0,0,width,height)
      for (let i=0; i<frame.data.length; i+=4) {
        const luma = (frame.data[i]*.299 + frame.data[i+1]*.587 + frame.data[i+2]*.114)/255
        const lift = 70*fill*luma*(1-luma)
        frame.data[i] += lift + temperature*.25*luma
        frame.data[i+1] += lift
        frame.data[i+2] += lift - temperature*.25*luma
      }
      ctx.putImageData(frame,0,0)
    }
    const effects = (clip.effects || []).filter(name => name !== 'None' && OfflineEffects.names.includes(name))
    if (effects.length) {
      const frame = ctx.getImageData(0, 0, width, height)
      const intensity = clamp(num(clip.intensity, 1), 0, 1)
      const before = intensity < 1 ? frame.data.slice() : null
      for (const effect of effects) OfflineEffects.apply(frame, effect, width, height)
      if (before) for (let i = 0; i < before.length; i++) frame.data[i] = before[i] * (1-intensity) + frame.data[i] * intensity
      ctx.putImageData(frame, 0, 0)
    }
    FeatureRender.title(ctx, { ...clip, fontSize: num(clip.fontSize, 32) * height / 360 }, width, height, p)
    return ctx
  }
  return {
    close() { for (const { media } of slots) { media.removeAttribute('src'); media.load?.() } },
    async draw(time) {
      const index = timeline.video.findIndex(entry => time < entry.end)
      const left = timeline.video[index]
      const right = timeline.video[index+1]
      const first = await paint(left, index, time)
      if (!right || time < right.start) {
        output.drawImage(first.canvas, 0, 0)
      } else {
        const p = clamp((time - right.start) / left.overlap, 0, 1)
        const second = await paint(right, index+1, time)
        if (left.clip.transition === 'Crossblur') {
          output.save()
          output.filter = 'blur(' + 6 * Math.sin(Math.PI * p) + 'px)'
          output.drawImage(first.canvas, 0, 0)
          output.globalAlpha = p
          output.drawImage(second.canvas, 0, 0)
          output.restore()
        } else if (left.clip.transition === 'Slide') {
          output.drawImage(first.canvas, -p * width, 0)
          output.drawImage(second.canvas, (1-p) * width, 0)
        } else {
          const a = first.getImageData(0, 0, width, height)
          const b = second.getImageData(0, 0, width, height)
          a.data.set(FeatureRender.blend(a.data, b.data, width, height, left.clip.transition, p))
          output.putImageData(a, 0, 0)
        }
      }
      return output.canvas
    }
  }
}

export async function render(project, { width, height, bitrate, fps = 30, signal, progress }) {
  const timeline = schedule(project,fps)
  const target = new ArrayBufferTarget()
  const video = { codec: fps > 30 && width*height >= 1920*1080 ? 'avc1.42002a' : 'avc1.420028', width, height, bitrate, framerate: fps, avc: {format:'avc'} }
  const audio = { codec: 'mp4a.40.2', sampleRate: RATE, numberOfChannels: 2, bitrate: 128000 }
  const supports = async (encoder, config) => {
    try { return (await encoder.isConfigSupported(config)).supported } catch { return false }
  }
  if (!await supports(globalThis.VideoEncoder, video)) throw Error('H.264 encoding is unavailable at this resolution')
  if (!await supports(globalThis.AudioEncoder, audio)) audio.codec = 'opus'
  if (!await supports(globalThis.AudioEncoder, audio)) throw Error('AAC and Opus encoding are unavailable')
  const muxer = new Muxer({ target, fastStart: 'in-memory', video: { codec: 'avc', width, height },
    audio: { codec: audio.codec === 'opus' ? 'opus' : 'aac', sampleRate: RATE, numberOfChannels: 2 } })
  let failure
  const error = reason => { failure = reason }
  const ve = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error })
  const ae = new AudioEncoder({ output: (chunk, meta) => muxer.addAudioChunk(chunk, meta), error })
  const abort = () => { if (ve.state !== 'closed') ve.close(); if (ae.state !== 'closed') ae.close() }
  signal.addEventListener('abort', abort, { once: true })
  let painter
  try {
    signal.throwIfAborted()
    ve.configure(video)
    ae.configure(audio)
    const sound = await mix(project, timeline, fps, signal)
    painter = await compositor(timeline, width, height, signal)
    for (let i = 0; i < timeline.frames; i++) {
      signal.throwIfAborted()
      if (failure) throw failure
      const surface = await painter.draw(i / fps)
      const timestamp = timecode(i, fps)
      const frame = new VideoFrame(surface, { timestamp, duration: timecode(i+1,fps)-timestamp })
      try { ve.encode(frame, { keyFrame: i % fps === 0 }) } finally { frame.close() }
      if (ve.encodeQueueSize > 8) await ve.flush()
      progress(.9 * (i+1) / timeline.frames)
    }
    const block = 960
    for (let i = 0; i < sound.length; i += block) {
      signal.throwIfAborted()
      if (failure) throw failure
      const count = Math.min(block, sound.length-i)
      const samples = new Float32Array(2*count)
      for (let ch = 0; ch < 2; ch++) samples.set(sound.getChannelData(ch).subarray(i,i+count),ch*count)
      const data = new AudioData({ format:'f32-planar', sampleRate:RATE, numberOfFrames:count,
        numberOfChannels:2, timestamp:timecode(i,RATE), data:samples })
      try { ae.encode(data) } finally { data.close() }
      if (ae.encodeQueueSize > 8) await ae.flush()
      progress(.9 + .099 * (i+count) / sound.length)
    }
    await Promise.all([ve.flush(), ae.flush()])
    signal.throwIfAborted()
    if (failure) throw failure
    muxer.finalize()
    progress(1)
    return { blob: new Blob([target.buffer], {type:'video/mp4'}), codec: audio.codec }
  } finally {
    signal.removeEventListener('abort',abort)
    abort()
    painter?.close()
  }
}
