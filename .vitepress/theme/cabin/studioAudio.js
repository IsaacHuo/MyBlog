import { ref } from 'vue'

const key = 'cabin.studio.v1'
const muted = ref(true)
const volume = ref(42)
const music = ref(true)
const rain = ref(false)
const station = ref(0)
const error = ref('')

// Sparse pentatonic phrases in MIDI pitches; 0 leaves the previous note ringing.
const stations = [
  {
    name: '松间琴', dial: 88.2, beat: 0.62,
    roots: [38, 45, 50, 45, 43, 38, 45, 38],
    notes: [57, 0, 62, 64, 66, 0, 0, 64, 62, 0, 57, 54, 57, 0, 0, 0,
      59, 62, 0, 66, 69, 0, 66, 0, 64, 62, 57, 0, 50, 0, 0, 0]
  },
  {
    name: '竹影疏', dial: 97.6, beat: 0.48,
    roots: [45, 50, 45, 40, 45, 50, 40, 45],
    notes: [69, 0, 0, 64, 66, 69, 0, 0, 71, 0, 74, 0, 69, 0, 0, 0,
      64, 66, 0, 69, 62, 0, 59, 0, 64, 0, 62, 59, 57, 0, 0, 0]
  },
  {
    name: '檐下听', dial: 105.4, beat: 0.72,
    roots: [40, 45, 38, 40, 38, 45, 47, 40],
    notes: [52, 0, 0, 59, 62, 0, 59, 0, 57, 54, 0, 0, 52, 0, 0, 0,
      62, 0, 64, 66, 69, 0, 0, 64, 59, 54, 0, 0, 52, 0, 0, 0]
  }
]

let context, master, melody, shower, timer
let index = 0
let next = 0
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const prefs = JSON.parse(localStorage.getItem(key))
    if (!prefs) return
    if (Number.isInteger(prefs.station) && stations[prefs.station]) station.value = prefs.station
    if (Number.isFinite(prefs.volume)) volume.value = Math.max(0, Math.min(100, prefs.volume))
    if (typeof prefs.music === 'boolean') music.value = prefs.music
    rain.value = prefs.rain === true
  } catch { /* Storage can be disabled. */ }
}

function save() {
  try {
    localStorage.setItem(key, JSON.stringify({
      station: station.value, volume: volume.value, music: music.value, rain: rain.value
    }))
  } catch { /* Keep session preferences in memory. */ }
}

function bus(destination) {
  const gain = context.createGain()
  gain.gain.value = 0
  gain.connect(destination)
  return gain
}

function tone(destination, note, time, length, level) {
  const wave = context.createOscillator()
  const envelope = bus(destination)
  wave.frequency.value = 440 * 2 ** ((note - 69) / 12)
  envelope.gain.setValueAtTime(0, time)
  envelope.gain.linearRampToValueAtTime(level, time + 0.025)
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + length)
  wave.connect(envelope)
  wave.start(time)
  wave.stop(time + length)
}

// Schedule just ahead of playback, not against wall time, to avoid bursts on resume.
function sequence() {
  const { beat, roots, notes } = stations[station.value]
  const now = context.currentTime
  if (next < now) next = now + 0.02
  while (next < now + 0.25) {
    const note = notes[index]
    if (note) {
      // Short hollow bamboo taps contrast with the longer plucked-string harmonics.
      const bamboo = station.value === 1
      tone(melody, note, next, bamboo ? 0.7 : 3.2, 0.105)
      tone(melody, note + 12, next, bamboo ? 0.18 : 1.15, 0.032)
      tone(melody, note + 19, next, bamboo ? 0.11 : 0.48, 0.018)
      tone(melody, note, next + 0.22, 1.9, 0.012)
    }
    if (index % 4 === 0) {
      const bass = roots[Math.floor(index / 4)]
      tone(melody, bass, next, 4, 0.078)
      tone(melody, bass + 12, next, 1.6, 0.034)
    }
    index = (index + 1) % notes.length
    next += beat
  }
}

function startRain() {
  const noise = context.createBufferSource()
  noise.buffer = context.createBuffer(1, context.sampleRate * 5, context.sampleRate)
  const samples = noise.buffer.getChannelData(0)
  let drop = 0
  for (let i = 0; i < samples.length; i++) {
    drop = Math.random() < 0.00045 ? Math.random() * 0.6 : drop * 0.998
    samples[i] = (Math.random() * 2 - 1) * (0.18 + drop)
  }
  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1450
  shower = bus(master)
  noise.connect(filter).connect(shower)
  noise.loop = true
  noise.start()
}

function unavailable() {
  muted.value = true
  error.value = '声音未能开启，请检查浏览器的音频权限。'
  dispose()
}

function sync() {
  clearInterval(timer)
  if (muted.value || document.hidden) {
    context?.suspend().catch(() => {})
    return
  }
  try {
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext
      context = new Audio()
      master = bus(context.destination)
      melody = bus(master)
      document.addEventListener('visibilitychange', sync)
    }
    error.value = ''
    const current = context
    context.resume().catch(() => { if (current === context) unavailable() })
    const now = context.currentTime
    master.gain.setTargetAtTime(volume.value / 100, now, 0.025)
    melody.gain.setTargetAtTime(music.value ? 1 : 0, now, 0.05)
    if (rain.value && !shower) startRain()
    shower?.gain.setTargetAtTime(rain.value ? 0.6 : 0, now, 0.08)
    if (music.value) {
      sequence()
      timer = setInterval(sequence, 120)
    }
  } catch {
    unavailable()
  }
}

function toggleMute() {
  muted.value = !muted.value
  sync()
}

function setVolume(value) {
  volume.value = value
  save()
  if (master) master.gain.setTargetAtTime(value / 100, context.currentTime, 0.025)
}

function tune(channel) {
  station.value = channel
  music.value = true
  index = next = 0
  muted.value = false
  save()
  sync()
}

function toggleLayer(layer) {
  const target = layer === 'music' ? music : rain
  target.value = !target.value
  if (target.value) muted.value = false
  save()
  sync()
}

function chime() {
  if (!context || muted.value || document.hidden) return
  tone(master, 74, context.currentTime, 0.55, 0.052)
  tone(master, 81, context.currentTime + 0.014, 0.34, 0.022)
}

function dispose() {
  clearInterval(timer)
  if (context) document.removeEventListener('visibilitychange', sync)
  context?.close().catch(() => {})
  context = master = melody = shower = undefined
  index = next = 0
  muted.value = true
}

const audio = {
  muted, toggleMute, dispose, chime, error, music, rain, volume, station, stations,
  setVolume, tune, toggleLayer
}

export function useAudio() {
  load()
  return audio
}
