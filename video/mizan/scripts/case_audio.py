"""
Sound for the case-study films: a quiet music bed and small sound effects, composed in numpy and scipy, so
there is nothing to license. Reads out/case-cues.json (from scripts/case-cues.mjs) and writes
public/audio/<Film>.wav, one per film, each exactly as long as its film and made to loop.

Music: soft pad, a felt-piano arpeggio and a low pulse; each film in its own key, its tempo fitted so a
whole number of bars fills the film. Effects: a breath of air when a scene arrives, a tick and a pitched
blip on each mark (rising with the mark's number), a whoosh on each wipe, a low swoop on each push-in,
and a soft chime on the end card.

Usage: python3 scripts/case_audio.py [Film ...]
"""
import json, os, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR, FPS = 48000, 30
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUES = json.load(open(os.path.join(ROOT, 'out', 'case-cues.json')))
OUT = os.path.join(ROOT, 'public', 'audio'); os.makedirs(OUT, exist_ok=True)

midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
t_ = lambda d: np.arange(int(d * SR)) / SR
def lp(x, hz): return sosfilt(butter(2, hz, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, hz): return sosfilt(butter(2, hz, 'high', fs=SR, output='sos'), x, axis=0)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)

# each film: a key (MIDI root) and a four-chord loop, as scale degrees of a major key
KEYS = {'Almosafer': 62, 'Wio': 57, 'Sanad': 60, 'PropertyFinder': 64, 'PartyPlatform': 65, 'RoutePass': 59, 'Freelax': 55}
PROGS = {'Almosafer': [1, 6, 4, 5], 'Wio': [6, 4, 1, 5], 'Sanad': [1, 4, 6, 5], 'PropertyFinder': [1, 5, 6, 4],
         'PartyPlatform': [1, 6, 2, 5], 'RoutePass': [4, 1, 5, 6], 'Freelax': [1, 3, 4, 5]}
SCALE = [0, 2, 4, 5, 7, 9, 11]
def chord(root, deg):  # a seventh chord on a scale degree, as MIDI notes
    i = deg - 1
    return [root + SCALE[(i + k) % 7] + 12 * ((i + k) // 7) for k in (0, 2, 4, 6)]

def make(name):
    c = CUES[name]; LEN = c['length'] / FPS; TAIL = 3.0; N = int((LEN + TAIL) * SR)
    rng = np.random.default_rng(len(name))
    music = np.zeros((N, 2)); sfx = np.zeros((N, 2)); send = np.zeros((N, 2))

    def put(buf, at, sig, gain=1.0, pan=0.0, verb=0.0):
        i = int(at * SR)
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l, sig * r], 1) * np.sqrt(2)
        if i < 0: sig, i = sig[-i:], 0
        j = min(N, i + len(sig)); s = sig[: j - i] * gain
        buf[i:j] += s
        if verb: send[i:j] += s * verb

    # ---- instruments ----
    def pad(f, dur):
        t = t_(dur); s = np.zeros_like(t)
        for d in (-7, 0, 6):
            ff = f * 2 ** (d / 1200)
            for k in range(1, int(2400 / ff) + 1): s += np.sin(2 * np.pi * k * ff * t + rng.uniform(0, 6)) / k
        env = np.minimum(1, t / 0.9) * np.minimum(1, (dur - t) / 0.9)
        return hp(lp(s * env / 3, 1100), 120)
    def felt(f, dur=1.6):  # a soft, felt-damped piano tone
        t = t_(dur); s = np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6) + .12 * np.sin(6 * np.pi * f * t) * np.exp(-t * 9)
        return lp(s * np.exp(-t * 2.6) * np.minimum(1, t / .006), 2600)
    def sub(f, dur):
        t = t_(dur); return np.sin(2 * np.pi * f * t) * np.exp(-t * 3) * np.minimum(1, t / .01)
    def noise(dur): return rng.standard_normal(int(dur * SR))
    def whoosh(dur, f0, f1, gain=1.0):
        t = t_(dur); n = noise(dur); out = np.zeros_like(n); seg = 1024
        fs = np.geomspace(f0, f1, len(range(0, len(n), seg)))
        for k, i in enumerate(range(0, len(n), seg)):
            lo, hi = fs[k] * .7, min(fs[k] * 1.4, SR / 2 - 100)
            out[i:i + seg] = bp(n[max(0, i - 2048):i + seg], lo, hi)[-len(n[i:i + seg]):]
        return out * np.sin(np.pi * t / dur) ** 2 * gain
    def tick(f=2400): t = t_(.03); return bp(noise(.03), f * .6, f * 1.6) * np.exp(-t * 160)
    def blip(f, dur=.22): t = t_(dur); return (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 18) * np.minimum(1, t / .003)
    def chime(notes):
        t = t_(2.6); s = sum(np.sin(2 * np.pi * midi(m) * t) * np.exp(-t * (1.6 + i * .3)) + .2 * np.sin(2 * np.pi * midi(m) * 2.76 * t) * np.exp(-t * 5) for i, m in enumerate(notes))
        return s * np.minimum(1, t / .004)

    # ---- music: a whole number of bars fills the film, so the loop lands on the downbeat ----
    root = KEYS.get(name, 62); prog = PROGS.get(name, [1, 5, 6, 4])
    bars = max(4, round(LEN / 2.6)); BAR = LEN / bars; BEAT = BAR / 4
    for b in range(bars):
        t0 = b * BAR; notes = chord(root - 12, prog[b % 4])
        for m in notes: put(music, t0 - .3, pad(midi(m), BAR + .9), .05, pan=(m % 5 - 2) * .18, verb=.4)
        put(music, t0, sub(midi(notes[0] - 12), BAR * .9), .16)
        put(music, t0 + 2 * BEAT, sub(midi(notes[0] - 12), BAR * .4), .07)
        order = [0, 2, 1, 3, 2, 1] if b % 2 else [0, 1, 2, 3, 2, 1]
        for i, k in enumerate(order):  # six notes a bar, a little behind the grid, like a hand
            at = t0 + i * BAR / 6 + rng.uniform(0, .012)
            put(music, at, felt(midi(notes[k] + 12)), .075 if i else .1, pan=-.3 + .12 * i, verb=.45)
    # a high note every other bar, for air
    for b in range(1, bars, 2):
        put(music, b * BAR + BAR * .5, felt(midi(chord(root, prog[b % 4])[3] + 12), 2.2), .035, pan=.4, verb=.7)

    # ---- effects, on the picture's cues ----
    PENTA = [0, 2, 4, 7, 9, 12, 14]
    for e in c['events']:
        at = e['f'] / FPS; k = e['k']
        if k in ('title', 'scene'): put(sfx, at - .15, whoosh(.55, 300, 2200), .05 if k == 'scene' else .06, verb=.3)
        if k == 'mark':
            n = max(1, e.get('n', 0) or 1)
            put(sfx, at, tick(2600), .09, pan=-.2 + .15 * n); put(sfx, at + .01, blip(midi(root + 12 + PENTA[n])), .07, pan=-.2 + .15 * n, verb=.35)
        if k == 'soft': put(sfx, at, tick(1500), .06); put(sfx, at + .01, blip(midi(root + 7)), .04, verb=.4)
        if k == 'wipe': put(sfx, at - .08, whoosh(.6, 500, 5000), .09, pan=-.4, verb=.25)
        if k == 'push': put(sfx, at - .05, whoosh(.7, 1200, 180), .07, verb=.2)
        if k == 'end': put(sfx, at + .1, chime([root + 12, root + 19, root + 24]), .05, verb=.6)

    # ---- reverb, loop, level ----
    ir_t = t_(2.2); ir = np.stack([rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 2.4) for _ in range(2)], 1)
    ir = lp(ir, 5000) * .05
    wet = np.stack([fftconvolve(send[:, i], ir[:, i])[:N] for i in range(2)], 1)
    mix = music + sfx + wet
    L = int(LEN * SR); out = mix[:L].copy(); out[: N - L] += mix[L:]   # the tail wraps onto the start: no seam
    out = np.tanh(out * 1.4) / 1.4
    out *= 10 ** (-3 / 20) / np.max(np.abs(out))
    wavfile.write(os.path.join(OUT, f'{name}.wav'), SR, (out * 32767).astype(np.int16))
    print(f'{name}: {LEN:.1f} s, {bars} bars at {240 / BAR:.0f} BPM')

for name in (sys.argv[1:] or CUES.keys()): make(name)
