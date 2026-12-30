export const songs = [
  ['药圃清晨', '拨弦 · 木笛', 'herb'],
  ['星塔夜读', '琴键 · 低音弦乐', 'night'],
]
const audioCache = new Map()
let ctx,
  chain,
  source,
  wanted,
  waiting,
  failed = false,
  revision = 0

function filter(type, frequency) {
  const f = ctx.createBiquadFilter()
  f.type = type
  f.frequency.value = frequency
  return f
}
function init() {
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  const input = ctx.createGain(),
    bass = filter('lowshelf', 175),
    mid = filter('peaking', 1050),
    treble = filter('highshelf', 4700),
    tone = filter('lowpass', 18000)
  const pan = ctx.createStereoPanner(),
    space = ctx.createGain(),
    room = ctx.createConvolver(),
    delay = ctx.createDelay(1),
    echo = ctx.createGain(),
    fb = ctx.createGain(),
    volume = ctx.createGain()
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.4), ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const samples = impulse.getChannelData(ch)
    for (let j = 0; j < samples.length; j++)
      samples[j] = (2 * Math.random() - 1) * Math.pow(1 - j / samples.length, 3)
  }
  room.buffer = impulse
  fb.gain.value = 0.28
  volume.gain.value = 0
  input.connect(bass).connect(mid).connect(treble).connect(tone).connect(pan)
  tone.connect(room).connect(space).connect(pan)
  tone.connect(delay).connect(echo).connect(pan)
  delay.connect(fb).connect(delay)
  const guard = ctx.createDynamicsCompressor()
  guard.threshold.value = -5
  guard.knee.value = 5
  guard.ratio.value = 16
  pan.connect(volume).connect(guard).connect(ctx.destination)
  chain = { input, bass, mid, treble, tone, pan, space, delay, echo, volume }
}
function set(param, v) {
  param.setTargetAtTime(v, ctx.currentTime, 0.035)
}
async function clip(id) {
  const res = await fetch('./music/' + songs[id][2] + '.mp3')
  if (!res.ok) throw Error('audio unavailable')
  const raw = await ctx.decodeAudioData(await res.arrayBuffer())
  const blend = Math.floor(raw.sampleRate * 0.9),
    end = raw.length - blend
  // Overlap the last beat with the first and continue at the next unblended sample.
  const out = ctx.createBuffer(raw.numberOfChannels, end, raw.sampleRate)
  for (let ch = 0; ch < raw.numberOfChannels; ch++) {
    const a = raw.getChannelData(ch),
      b = out.getChannelData(ch)
    b.set(a.subarray(blend, end))
    for (let j = 0; j < blend; j++) {
      const x = (Math.PI * 0.5 * j) / blend
      b[end - blend + j] = a[end + j] * Math.cos(x) + a[j] * Math.sin(x)
    }
  }
  return out
}
function stop(s, t) {
  if (!s) return
  const f = s.level.gain
  f.cancelScheduledValues(ctx.currentTime)
  f.setValueAtTime(f.value, ctx.currentTime)
  f.linearRampToValueAtTime(0, ctx.currentTime + t)
  s.player.stop(ctx.currentTime + t + 0.05)
  s.player.onended = () => {
    s.player.disconnect()
    s.level.disconnect()
  }
}
export function seek(seconds = 0) {
  const m = wanted
  if (!source || !ctx || !m) return
  const old = source,
    buffer = old.player.buffer
  stop(old, 0.06)
  start(buffer, old.id, seconds, 0.06)
}
function start(buffer, id, offset, fade) {
  const player = ctx.createBufferSource(),
    level = ctx.createGain()
  player.buffer = buffer
  player.loop = true
  player.playbackRate.value = wanted.rate
  level.gain.value = 0
  level.gain.setValueAtTime(0, ctx.currentTime)
  level.gain.linearRampToValueAtTime(1, ctx.currentTime + fade)
  player.connect(level).connect(chain.input)
  source = { id, player, level, offset, time: ctx.currentTime, rate: wanted.rate }
  player.start(0, offset)
}
export function position() {
  if (!source) return 0
  return (source.offset + (ctx.currentTime - source.time) * source.rate) % source.player.buffer.duration
}
export function audioStatus() {
  return !wanted?.on
    ? '已静音'
    : failed
      ? '音乐加载失败，点击重试'
      : !ctx
        ? '点击后播放'
        : waiting != null
          ? '加载中…'
          : ctx.state !== 'running'
            ? '已暂停'
            : source
              ? '循环播放'
              : '准备中'
}
export async function music(m, gesture = false) {
  wanted = m
  try {
    if (!ctx && gesture && m.on) init()
    if (!ctx) return
    if (gesture && m.on && ctx.state !== 'running') await ctx.resume()
    if (wanted !== m) return
    const p = chain
    set(p.volume.gain, m.on ? m.volume * 0.01 : 0)
    set(p.pan.pan, m.pan / 100)
    set(p.bass.gain, m.bass)
    set(p.mid.gain, m.mid)
    set(p.treble.gain, m.treble)
    set(p.tone.frequency, Math.min(ctx.sampleRate * 0.49, m.tone))
    set(p.space.gain, m.space * 0.01)
    set(p.delay.delayTime, m.time / 1000)
    set(p.echo.gain, m.delay * 0.01)
    if (source && m.rate !== source.rate) {
      source.offset = position()
      source.time = ctx.currentTime
      source.rate = m.rate
      set(source.player.playbackRate, m.rate)
    }
    if (!m.on || source?.id === m.track) {
      waiting = null
      revision++
      return
    }
    if (waiting === m.track) return
    const id = m.track,
      key = ++revision
    waiting = id
    failed = false
    if (!audioCache.has(id)) audioCache.set(id, clip(id))
    const data = await audioCache.get(id)
    if (key !== revision || !wanted.on || wanted.track !== id) return
    waiting = null
    stop(source, wanted.fade)
    start(data, id, 0, source ? wanted.fade : 0.35)
  } catch (err) {
    if (waiting != null) audioCache.delete(waiting)
    waiting = null
    failed = true
    console.warn('音频暂不可用', err.message)
  }
}
export function resumeMusic(m) {
  if (!m.on) return
  if (!ctx || failed || ctx.state !== 'running') music(m, true)
}
document.addEventListener('visibilitychange', () => {
  if (!ctx) return
  if (document.hidden) ctx.suspend().catch(() => {})
  else if (wanted?.on) ctx.resume().catch(() => {})
})
