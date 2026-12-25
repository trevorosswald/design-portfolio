type InterfaceSound = 'open' | 'close'

let audio: AudioContext | undefined
export function prepareAudio() {
  try { audio ??= new AudioContext({ latencyHint: 'interactive' }); void audio.resume().catch(() => {}) } catch { /* Optional audio. */ }
}
// Recent's open/close cues: opposite sine sweeps with short exponential decays.
export function playInterfaceSound(kind: InterfaceSound) {
  try {
    audio ??= new AudioContext({ latencyHint: 'interactive' })
    const context = audio
    if (context.state === 'running') playTone(context, kind)
    else void context.resume().then(() => playTone(context, kind)).catch(() => {})
  } catch { /* Audio is optional. */ }
}

function playTone(audio: AudioContext, kind: InterfaceSound) {
  const opening = kind === 'open'
  const decay = opening ? .09 : .08
  const duration = .002 + decay + (opening ? .03 : .025)
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  const now = audio.currentTime + .015
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(opening ? 420 : 720, now)
  oscillator.frequency.exponentialRampToValueAtTime(opening ? 760 : 360, now + duration)
  gain.gain.setValueAtTime(.0001, now)
  gain.gain.linearRampToValueAtTime(opening ? .392 : .408, now + .002)
  gain.gain.setTargetAtTime(.0001, now + .002, decay / 3)
  oscillator.connect(gain); gain.connect(audio.destination)
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect() }
  oscillator.start(now); oscillator.stop(now + duration + .1)
}
