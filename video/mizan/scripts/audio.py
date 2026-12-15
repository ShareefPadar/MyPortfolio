#!/usr/bin/env python3
"""
The Mizan film's sound: music and sound effects, all made here from oscillators and noise, so there is
nothing to license. Reads src/cues.json (the same timeline the picture uses) and writes public/audio/mizan.wav.

Music: 120 BPM in F major, 20 bars of 2 s. Fmaj7, Am7, Dm7, C; it ends on F, where it starts, and the
last bars' tails are folded onto the start, so the loop has no seam.
Sound effects sit on the picture's cues: letter ticks, token snaps, the click and keys of the states,
pops for the tiles, a switch click for every setting, ruler ticks, and a chime on the end card.

Usage:  python3 scripts/audio.py            (needs numpy and scipy)
"""
import json, os, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUE = json.load(open(os.path.join(ROOT, 'src', 'cues.json')))
SR, FPS = 48000, CUE['fps']
LEN = CUE['length'] / FPS                      # 40 s
TAIL = 4.0
N = int((LEN + TAIL) * SR)
BEAT = 60 / CUE['bpm']; BAR = 4 * BEAT
rng = np.random.default_rng(7)

music = np.zeros((N, 2)); sfx = np.zeros((N, 2)); verb_send = np.zeros((N, 2))
f2s = lambda fr: fr / FPS
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
t_ = lambda dur: np.arange(int(dur * SR)) / SR

def lp(x, hz, order=2): return sosfilt(butter(order, hz, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, hz, order=2): return sosfilt(butter(order, hz, 'high', fs=SR, output='sos'), x, axis=0)
def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)

def put(buf, at, sig, gain=1.0, pan=0.0, send=0.0):
    """Add a mono or stereo signal at time `at` (s). pan -1..1. send = reverb amount."""
    i = int(at * SR)
    if i >= N or i + len(sig) <= 0: return
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        sig = np.stack([sig * l, sig * r], 1) * np.sqrt(2)
    if i < 0: sig, i = sig[-i:], 0
    j = min(N, i + len(sig)); s = sig[: j - i] * gain
    buf[i:j] += s
    if send: verb_send[i:j] += s * send

# ---------- instruments ----------
def saw(f, dur, harm_max=5000):
    t = t_(dur); out = np.zeros_like(t)
    for k in range(1, max(2, int(harm_max / f))):
        out += np.sin(2 * np.pi * k * f * t) / k
    return out

def pad_note(f, dur):
    s = sum(saw(f * 2 ** (d / 1200), dur, 3000) for d in (-9, 0, 8)) / 3
    t = t_(dur); env = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.5)
    return hp(lp(s * env, 1800), 140)

def pluck(f, dur=0.7, bright=1.0):
    t = t_(dur); out = np.zeros_like(t)
    for k, a in ((1, 1), (2, .5 * bright), (3, .28 * bright), (4, .15 * bright), (5, .08 * bright), (6, .05 * bright)):
        out += a * np.sin(2 * np.pi * k * f * t) * np.exp(-t * (7 + 7 * k))
    return out * np.minimum(1, t / 0.003)

def bass(f, dur=0.22):
    t = t_(dur)
    s = np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .15 * np.sin(6 * np.pi * f * t)   # overtones so phones hear it
    env = np.minimum(1, t / .006) * np.exp(-t * 3) * np.minimum(1, (dur - t) / .03)
    return np.tanh(1.6 * s * env)

def kick():
    t = t_(.5); f = 45 + 110 * np.exp(-t * 32)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    click = hp(rng.standard_normal(len(t)), 2000) * np.exp(-t * 400) * .15
    return body + click

def clap():
    t = t_(.35); n = rng.standard_normal(len(t)); env = np.zeros_like(t)
    for d in (0, .011, .022): env += (t >= d) * np.exp(-np.maximum(0, t - d) * (60 if d < .02 else 16))
    return bp(n, 900, 3800) * env * .8

def hat(open_=False):
    t = t_(.3 if open_ else .07)
    return hp(rng.standard_normal(len(t)), 7500) * np.exp(-t * (13 if open_ else 70))

def noise_sweep(dur, f0, f1, shape='bell'):
    """Band-passed noise whose centre moves f0 → f1: whooshes and risers."""
    n = rng.standard_normal(int(dur * SR)); out = np.zeros_like(n); steps = 48; L = len(n) // steps
    for i in range(steps):
        c = f0 * (f1 / f0) ** (i / (steps - 1)); seg = slice(i * L, len(n) if i == steps - 1 else (i + 1) * L)
        out[seg] = bp(n, c * .7, min(c * 1.4, SR / 2 - 100))[seg]
    x = np.linspace(0, 1, len(out))
    env = np.sin(np.pi * x) ** 2 if shape == 'bell' else x ** 2.2
    return out * env

def tick(f=1900, dur=.035):
    t = t_(dur); return np.sin(2 * np.pi * f * t) * np.exp(-t * 140) + hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 300) * .3

def blip(f, dur=.12):
    t = t_(dur); ff = f * (1 + .6 * np.exp(-t * 90))
    return np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t * 28)

def key(low=False):
    t = t_(.09); n = bp(rng.standard_normal(len(t)), 300 if low else 600, 1600 if low else 3500) * np.exp(-t * 55)
    return n + np.sin(2 * np.pi * (180 if low else 260) * t) * np.exp(-t * 45) * .5

def switch_click():
    return np.concatenate([tick(2600, .02), np.zeros(int(.035 * SR)), tick(1500, .03) * .7])

def thud():
    t = t_(.35); return np.sin(2 * np.pi * np.cumsum(55 + 40 * np.exp(-t * 20)) / SR) * np.exp(-t * 11) + lp(rng.standard_normal(len(t)), 400) * np.exp(-t * 25) * .3

def chime(notes, dur=2.4):
    t = t_(dur); out = np.zeros_like(t)
    for i, m in enumerate(notes):
        f = midi(m); out += np.sin(2 * np.pi * f * t) * np.exp(-t * 1.6) * (1 - i * .15)
        out += .2 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 5)
    return out * np.minimum(1, t / .004)

# ---------- music ----------
CHORDS = {'F': [53, 57, 60, 64], 'Am': [57, 60, 64, 67], 'Dm': [50, 53, 57, 60], 'C': [48, 52, 55, 62], 'Bb': [46, 50, 53, 57]}
PROG = ['F', 'Am', 'Dm', 'C'] * 4 + ['F', 'Am', 'Bb', 'F']
ROOTS = {'F': 41, 'Am': 45, 'Dm': 38, 'C': 36, 'Bb': 34}
BARS = int(LEN / BAR)
# which parts play in each bar (bar = 2 s)
def parts(b):
    if b < 2: return {'pad', 'arp'}
    if b < 4: return {'pad', 'arp', 'kick', 'bass'}
    if b < 9: return {'pad', 'arp', 'kick', 'bass', 'clap', 'hat'}
    if b == 9: return {'pad', 'arp', 'bass', 'hat', 'riser', 'kick_half'}
    if b < 16: return {'pad', 'arp', 'kick', 'bass', 'clap', 'hat', 'ohat', 'lead'}
    if b < 18: return {'pad', 'arp', 'hat'}
    return {'pad', 'arp'}

pump = np.ones(N)                               # sidechain from the kick
ARP = [0, 2, 1, 3, 2, 0, 3, 1]
LEAD = [(0, 3, .5), (1.5, 2, .5), (3, 1, 1)]   # (beat, chord tone, length in beats)
for b in range(BARS):
    t0 = b * BAR; ch = PROG[b]; notes = CHORDS[ch]; p = parts(b)
    if 'pad' in p:
        for m in notes: put(music, t0 - .05, pad_note(midi(m), BAR + .45), .075, pan=(m % 5 - 2) * .15, send=.35)
    if 'arp' in p:
        for i, k in enumerate(ARP):
            m = notes[k] + 12; put(music, t0 + i * BEAT / 2, pluck(midi(m)), .11 if b >= 2 else .09, pan=.35 if i % 2 else -.35, send=.4)
    kicks = [] if 'kick' not in p and 'kick_half' not in p else ([0, 1] if 'kick_half' in p else [0, 1, 2, 3])
    for k in kicks:
        at = t0 + k * BEAT; put(music, at, kick(), .32)
        i = int(at * SR); L = int(.28 * SR); pump[i:i + L] = np.minimum(pump[i:i + L], 1 - .4 * np.exp(-np.arange(L) / SR * 9))
    if 'bass' in p:
        for k in range(4): put(music, t0 + k * BEAT + BEAT / 2, bass(midi(ROOTS[ch])), .17)
    if 'clap' in p:
        for k in (1, 3): put(music, t0 + k * BEAT, clap(), .2, send=.3)
    if 'hat' in p:
        for k in range(4): put(music, t0 + k * BEAT + BEAT / 2, hat(), .1, pan=.25)
    if 'ohat' in p:
        for k in (1, 3): put(music, t0 + k * BEAT + BEAT / 2, hat(True), .07, pan=-.25)
    if 'lead' in p:
        for beat, tone, ln in LEAD: put(music, t0 + beat * BEAT, pluck(midi(notes[tone] + 24), .9, 1.3), .06, pan=.1, send=.55)
    if 'riser' in p:
        put(music, t0, noise_sweep(BAR, 400, 7000, 'rise'), .11, send=.3)
# the drop into the settings montage
put(music, 10 * BAR, noise_sweep(1.6, 5000, 300), .08, send=.6)

# arp echo (dotted eighth, a little to each side)
echo = np.zeros_like(music)
for n_, (dl, dr) in enumerate([(.375, .25)]):
    for rep, g in ((1, .32), (2, .12)):
        il, ir = int(dl * rep * SR), int(dr * rep * SR)
        echo[il:, 0] += music[:-il, 0] * g * .5; echo[ir:, 1] += music[:-ir, 1] * g * .5
music = lp(music + echo * .35, 12000) * pump[:, None] ** np.array([1, 1])

# ---------- sound effects, on the picture's cues ----------
C = CUE
for i, fr in enumerate(C['open']['letters']): put(sfx, f2s(fr), tick(1700 + i * 120), .18, pan=-.4 + i * .2, send=.2)
put(sfx, f2s(C['open']['arabic']), noise_sweep(.45, 3000, 1200), .12, pan=.4, send=.2)
put(sfx, f2s(C['button']['dot']), noise_sweep(.5, 2500, 300), .14, send=.25)
for k in ('tokenColor', 'pill', 'height', 'radius'): put(sfx, f2s(C['button'][k]), tick(1200, .05) + np.pad(blip(700, .05), (0, 0)) * .5, .3, send=.15)
for i in range(12): put(sfx, f2s(C['button']['label']) + i * .042, key()[: int(.04 * SR)], .07, pan=-.2 + i * .03)
S = C['states']
put(sfx, f2s(S['hover']), noise_sweep(.28, 4000, 7000), .07, pan=.2)
put(sfx, f2s(S['press']), tick(2200, .03) + key()[: int(.03 * SR)] * .6, .32)
put(sfx, f2s(S['focus']) - .03, tick(1700, .03) * .8, .22)
put(sfx, f2s(S['focus']), key(True), .3, pan=-.2)
put(sfx, f2s(S['busy']), key(True), .32, pan=.2)
for i in range(1, 9): put(sfx, f2s(S['busy']) + i * BEAT / 3, tick(2400, .02), .05)
scale = [65, 67, 69, 70, 72, 74, 76, 77, 79]
for i, fr in enumerate(C['multiply']['tiles']): put(sfx, f2s(fr), blip(midi(scale[i])), .14, pan=-.5 + (i % 3) * .5, send=.25)
put(sfx, f2s(C['screen']['window']) - .2, noise_sweep(.6, 600, 3000), .12, send=.2)
for fr in C['screen']['sections']: put(sfx, f2s(fr), thud(), .16)
F = C['flex']
for k in ('graphite', 'coral', 'dark', 'arabic', 'compact', 'stress'): put(sfx, f2s(F[k]) - .06, switch_click(), .3, send=.1)
put(sfx, f2s(F['graphite']), noise_sweep(.5, 1500, 4500), .08, pan=-.3)
put(sfx, f2s(F['coral']), noise_sweep(.5, 4500, 1500), .08, pan=.3)
put(sfx, f2s(F['dark']), noise_sweep(.8, 1800, 160), .15, send=.3)
put(sfx, f2s(F['arabic']), noise_sweep(.6, 900, 3200)[::-1].copy(), .12, pan=.5, send=.2)
put(sfx, f2s(F['compact']), blip(midi(76), .1) + blip(midi(71), .1) * .7, .16)
for i in range(7): put(sfx, f2s(F['stress']) + i * .045, tick(900 + 300 * (i % 3), .03), .12, pan=-.6 + i * .2)
put(sfx, f2s(F['stress']) + .05, thud(), .2)
for i, fr in enumerate(C['measured']['bands']):
    for j in range(4): put(sfx, f2s(fr) + j * .05, tick(2600 - j * 150, .02), .09 - j * .015, pan=-.3 + i * .2)
E = C['end']
put(sfx, f2s(E['circle']) - .1, noise_sweep(.7, 300, 2400), .13, send=.3)
put(sfx, f2s(E['title']), chime([77, 84, 81]), .09, send=.5)

# ---------- reverb, mix, loop ----------
ir_t = np.arange(int(2.2 * SR)) / SR
ir = np.stack([lp(rng.standard_normal(len(ir_t)), 6000) * np.exp(-ir_t / .45) for _ in range(2)], 1) * .02
wet = np.stack([fftconvolve(verb_send[:, c], ir[:, c])[:N] for c in range(2)], 1)
mix = music + sfx * 1.1 + wet
mix = mix + hp(mix, 5000) * .7 + bp(mix, 2000, 5000) * .35   # air and presence
L = int(LEN * SR)
out = mix[:L].copy(); out[: N - L] += mix[L:]   # fold the last tails onto the start: a seamless loop
out = np.tanh(out / np.max(np.abs(out)) * 1.3) * .9
os.makedirs(os.path.join(ROOT, 'public', 'audio'), exist_ok=True)
path = os.path.join(ROOT, 'public', 'audio', 'mizan.wav')
with wave.open(path, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
print(f'{path}  {LEN:.0f} s')
