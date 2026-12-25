/**
 * node engine/mix.mjs <reel>  -> out/<reel>/mix.wav
 * Voice always leads: music drops under speech and comes up in the gaps and at the end.
 */
import { existsSync, mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { ROOT, cueTime, cues, load } from './timing.mjs'

const tl = load(process.argv[2])
const { reel, dir, total } = tl
const out = join(ROOT, 'out', tl.out)
mkdirSync(out, { recursive: true })

const inputs = [], filters = []
const add = (file) => inputs.push('-i', file) / 2 - 1

// Voice: split at every hold and push the rest back.
const v = add(join(dir, 'voice.mp3'))
const edges = [0, ...tl.cuts.map((c) => c.at), tl.rawDuration + 0.1]
const parts = edges.slice(0, -1).map((from, i) => {
  const at = tl.lead + from + tl.cuts.slice(0, i).reduce((s, c) => s + c.add, 0)
  filters.push(`[${v}:a]atrim=${from}:${edges[i + 1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(at * 1000)}:all=1[v${i}]`)
  return `[v${i}]`
})
// The spliced take of a version runs through the same voice chain as the rest.
for (const c of tl.cuts.filter((x) => x.take)) {
  filters.push(`[${add(join(dir, `${c.take}.mp3`))}:a]atrim=0:${tl.takeDuration},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(c.start * 1000)}:all=1[vt]`)
  parts.push('[vt]')
}
filters.push(`${parts.join('')}amix=inputs=${parts.length}:normalize=0,highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=4200:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=2.5:attack=6:release=120:makeup=2,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,apad=whole_dur=${total},asplit=2[voice][key]`)

const buses = ['[voice]']
const music = join(dir, 'music.mp3')
if (existsSync(music)) {
  const m = add(music)
  // A mute is a hard stop: silence is the cheapest punchline.
  const mutes = (reel.mutes ?? []).map((x) => `volume=0:enable='between(t,${cueTime(tl, x.from).toFixed(3)},${cueTime(tl, x.to).toFixed(3)})'`)
  filters.push(`[${m}:a]atrim=${reel.musicStart ?? 0},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-19:TP=-3:LRA=9,aresample=48000,volume=${reel.musicGain ?? 1}${mutes.length ? ',' + mutes.join(',') : ''},afade=t=out:st=${(total - 1.1).toFixed(2)}:d=1.1,apad=whole_dur=${total}[mraw]`)
  filters.push('[mraw][key]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=380:makeup=1[music]')
  buses.push('[music]')
} else filters.push('[key]anullsink')

;cues(tl).forEach((cue, i) => {
  const s = add(join(ROOT, 'audio/sfx', `${cue.file}.mp3`))
  filters.push(`[${s}:a]aresample=48000,asetrate=${Math.round(48000 * (cue.rate ?? 1))},aresample=48000,aformat=channel_layouts=stereo,volume=${cue.gain ?? 0}dB,adelay=${Math.max(0, Math.round(cue.time * 1000))}:all=1[s${i}]`)
  buses.push(`[s${i}]`)
})
filters.push(`${buses.join('')}amix=inputs=${buses.length}:normalize=0,atrim=0:${total},alimiter=limit=0.89[mix]`)

const pre = join(out, 'pre.wav')
const run = (args) => { const r = spawnSync('ffmpeg', ['-y', '-hide_banner', ...args], { encoding: 'utf8' }); if (r.status) { console.error(r.stderr.slice(-2500)); process.exit(1) } return r.stderr }
run([...inputs, '-filter_complex', filters.join(';'), '-map', '[mix]', '-ar', '48000', pre])
// Two-pass loudness for Instagram (-14 LUFS): measured first so the gain stays linear.
const m = JSON.parse(run(['-i', pre, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']).match(/\{[^{}]+\}/)[0])
run(['-i', pre, '-af', `loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`, '-ar', '48000', join(out, 'mix.wav')])
console.log(`${tl.out}: ${total.toFixed(2)}s, pre-master ${m.input_i} LUFS -> -14`)
