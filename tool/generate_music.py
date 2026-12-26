"""Composes and plays every piece of BrightBound's music.

The tunes were written for this game and the instruments are modelled here,
so there are no recordings and no outside licence to track.

Every note, echo and bit of reverb wraps from the end of a piece to its start,
so each one loops without a join.

Needs numpy and ffmpeg. Run: python tool/generate_music.py [name ...]
"""
import os
import subprocess
import sys

import numpy as np

SR = 32000
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'sounds', 'music')
MODES = {
    'major': [0, 2, 4, 5, 7, 9, 11],
    'lydian': [0, 2, 4, 6, 7, 9, 11],
    'mixolydian': [0, 2, 4, 5, 7, 9, 10],
    'dorian': [0, 2, 3, 5, 7, 9, 10],
    'minor': [0, 2, 3, 5, 7, 8, 10],
}


# ---- instruments: each takes a frequency and a length in seconds -----------

def _t(seconds):
    return np.arange(int(SR * seconds)) / SR


def _ends(x, attack, release):
    a, r = max(1, int(SR * attack)), max(1, int(SR * release))
    x[:a] *= np.linspace(0, 1, a)[:len(x)]
    x[-r:] *= np.linspace(1, 0, r)[-len(x):]
    return x


def pluck(f, d, rng):
    """A nylon string: harmonics that fade faster the higher they are."""
    t = _t(max(d, .5) + 1.2)
    x = sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + 2e-4 * k * k) * t + rng.random())
            * np.exp(-t * (1.6 + .9 * k)) / k ** 1.35
            for k in range(1, 11) if f * k < SR * .45)
    return _ends(x, .003, .2)


def marimba(f, d, rng):
    t = _t(.9)
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t * 6)
         + .28 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 16)
         + .08 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 40))
    return _ends(x, .002, .1)


def kalimba(f, d, rng):
    t = _t(1.8)
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2)
         + .22 * np.sin(2 * np.pi * f * 2.02 * t) * np.exp(-t * 6)
         + .1 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 26))
    return _ends(x, .002, .3)


def bell(f, d, rng):
    t = _t(2.4)
    x = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * q)
            for r, a, q in [(1, 1, 2.2), (2.76, .3, 4), (5.4, .12, 8)] if f * r < SR * .45)
    return _ends(x, .002, .4)


def flute(f, d, rng):
    t = _t(d + .12)
    wobble = .0035 * np.sin(2 * np.pi * 5.1 * t) * np.clip(t * 3 - .4, 0, 1)
    turn = 2 * np.pi * f * (t + np.cumsum(wobble) / SR)
    breath = np.convolve(rng.standard_normal(len(t)), np.ones(9) / 9, 'same')
    x = np.sin(turn) + .26 * np.sin(2 * turn) + .09 * np.sin(3 * turn) + .025 * breath
    return _ends(x, .06, .12)


def horn(f, d, rng):
    t = _t(d + .1)
    open_ = np.clip(t * 9, 0, 1)
    x = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 * open_ ** (k * .4)
            for k in range(1, 9) if f * k < SR * .45)
    return _ends(x, .035, .1)


def pad(f, d, rng):
    t = _t(d + .9)
    x = sum(np.sin(2 * np.pi * f * k * (1 + c) * t + rng.random() * 6) / k ** 2
            for k in range(1, 6) for c in (-.0022, 0, .0025))
    return _ends(x * (1 + .12 * np.sin(2 * np.pi * .4 * t)), .5, .9) / 2


def bass(f, d, rng):
    t = _t(d + .1)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .1 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 1.3)
    return _ends(x, .008, .1)


def _hit(d, q, low, high, rng):
    n = int(SR * d)
    wave = np.fft.rfft(rng.standard_normal(n))
    hz = np.fft.rfftfreq(n, 1 / SR)
    wave[(hz < low) | (hz > high)] = 0
    x = np.fft.irfft(wave, n)
    return _ends(x / np.abs(x).max() * np.exp(-_t(d) * q), .002, .02)[:n]


DRUMS = {
    'x': lambda rng: _hit(.09, 45, 5000, 12000, rng) * .5,  # shaker
    'b': lambda rng: _ends(np.sin(2 * np.pi * np.cumsum(48 + 70 * np.exp(-_t(.32) * 34)) / SR) * np.exp(-_t(.32) * 11), .002, .05) * 1.5,
    's': lambda rng: _hit(.16, 24, 900, 7000, rng) * .6,  # soft brush
    'w': lambda rng: marimba(1180, .1, rng)[:SR // 8] * .7,  # wood block
}


# ---- the player ------------------------------------------------------------

def perform(p):
    """Plays a piece and returns it as stereo."""
    rng = np.random.default_rng(p.get('seed', 7))
    beat = 60 / p['bpm']
    bars, per = p['chords'].split(), p.get('beats', 4)
    n = int(SR * beat * per * len(bars))
    dry, wet = np.zeros((2, n)), np.zeros((2, n))
    steps, root = MODES[p['mode']], p['key']

    def hz(degree, octave):
        o, k = divmod(degree - 1, 7)
        return 440 * 2 ** ((root + steps[k] + 12 * (o + octave) - 69) / 12)

    def put(x, at, gain, side, room):
        # A person never lands exactly on the beat, or plays every note alike.
        at = int((at * beat + rng.uniform(-.006, .006)) * SR) % n
        x = x * gain * rng.uniform(.88, 1.06)
        where = (np.arange(len(x)) + at) % n
        for ch, g in enumerate((np.cos, np.sin)):
            y = x * g((side + 1) * np.pi / 4)
            np.add.at(dry[ch], where, y)
            np.add.at(wet[ch], where, y * room)

    swing = p.get('swing', 0)
    late = lambda at: at + swing if abs(at % 1 - .5) < .01 else at

    # Chords are scale degrees: 1 is the home chord, 4 the fourth, and so on.
    for i, name in enumerate(bars):
        c, start = int(name), i * per
        for voice, octave, gain, side, room, pattern in p['comp']:
            if pattern == 'hold':
                for k in (0, 2, 4):
                    put(voice(hz(c + k, octave), beat * per, rng), start, gain, (k - 2) * .3, room)
            else:
                for j, k in enumerate(pattern):
                    if k != '.':
                        at = j * per / len(pattern)
                        put(voice(hz(c + int(k) - 1, octave), beat * per / len(pattern), rng), start + late(at), gain, side, room)
        for j, k in enumerate(p.get('bass', '')):
            if k != '.':
                put(bass(hz(c + int(k) - 1, -2), beat * per / len(p['bass']) * 1.6, rng), start + late(j * per / len(p['bass'])), .34, 0, .05)
        for gain, side, pattern in p.get('drums', []):
            for j, k in enumerate(pattern):
                if k != '.':
                    put(DRUMS[k](rng), start + late(j * per / len(pattern)), gain, side, .12)

    # Tunes: degree/beats. 8 is the octave, 0 and below go under it, r rests.
    for voice, octave, gain, side, room, tune in p['tunes']:
        at = 0
        for token in tune.split():
            degree, _, length = token.partition('/')
            length = float(length or 1)
            if degree != 'r':
                put(voice(hz(int(degree), octave), length * beat, rng), late(at), gain, side, room)
            at += length
        assert abs(at - per * len(bars)) < 1e-6, f'a tune is {at} beats, not {per * len(bars)}'

    # One shared room. Working on the whole loop at once wraps the tail round.
    size = p.get('room', 1.6)
    t = np.arange(n) / SR
    for ch in range(2):
        echo = rng.standard_normal(n) * np.exp(-t * 6.9 / size)
        echo = np.fft.rfft(echo)
        f = np.fft.rfftfreq(n, 1 / SR)
        echo *= 1 / (1 + (f / 3200) ** 2) * (f > 180)
        tail = np.fft.irfft(np.fft.rfft(wet[ch]) * echo, n)
        dry[ch] += tail * .5 * np.sqrt(np.mean(wet[ch] ** 2)) / (np.sqrt(np.mean(tail ** 2)) + 1e-9)
    mix = np.tanh(dry / np.abs(dry).max() * 1.3)
    # The same loudness for every piece, with room to spare at the top.
    mix *= 10 ** (-19 / 20) / np.sqrt(np.mean(mix ** 2))
    return mix * min(1, .89 / np.abs(mix).max())


# ---- the pieces ------------------------------------------------------------
# The game's own tune opens the menu piece. Word Woods, home and the campfire
# each play it again in their own way.

THEME = '5 3/.5 5/.5 8 7/.5 6/.5  5 3 2/2  4 2/.5 4/.5 6 5/.5 4/.5  3/3 r'
PIECES = {
    'menu': dict(key=67, mode='major', bpm=100, chords='1 5 4 1 1 5 4 5 6 4 1 5 4 5 1 1',
                 comp=[(pluck, -1, .2, -.35, .3, '13531353'), (pad, -1, .05, 0, .5, 'hold')], bass='1...5.1.',
                 drums=[(.16, .4, 'x.xxx.xx'), (.3, 0, 'b...b...')],
                 tunes=[(flute, 0, .2, .15, .5, f'{THEME} 5 3/.5 5/.5 8 9/.5 8/.5 7 5 2/2 4 6/.5 5/.5 4 3/.5 2/.5 5/3 r'
                         ' 8 7/.5 6/.5 8 6 6 5/.5 4/.5 6/2 5 3/.5 5/.5 8 5 7/3 r 6 5/.5 4/.5 6 8 7 5 9 7 8/4 r/4'),
                        (bell, 1, .05, .5, .7, 'r/32 3/4 1/4 3/4 2/4 1/4 2/4 3/4 r/4')]),
    'splash': dict(key=67, mode='major', bpm=76, chords='1 5 4 1 6 4 5 1', room=2.6,
                   comp=[(pad, -1, .1, 0, .6, 'hold'), (kalimba, 0, .14, -.3, .5, '1.3.5.3.')],
                   tunes=[(bell, 0, .13, .2, .7, f'{THEME} 8 6/.5 8/.5 6 5/.5 4/.5 6/3 r 5 4/.5 3/.5 2 5 1/4')]),
    'word_woods': dict(key=62, mode='major', bpm=92, chords='1 5 6 4 1 5 4 5 1 5 6 4 4 5 1 1', seed=11,
                       comp=[(pluck, 0, .19, -.4, .35, '1.5353.5'), (pad, -1, .04, .2, .6, 'hold')], bass='1...1.5.',
                       drums=[(.12, .5, 'x...x.x.')],
                       tunes=[(flute, 1, .17, .25, .6, '3 5/2 6/.5 5/.5 2/3 r 1 3/2 5/.5 3/.5 4/2 r/2 3 5/2 8/.5 7/.5 5/2 2 3 4 3/.5 2/.5 4 6 5/3 r'
                               ' 3 5/2 6/.5 5/.5 2/2 5 7 8 6/2 5/.5 3/.5 4/3 r 6 5/.5 4/.5 6 8 7 5/.5 4/.5 2 r 3/.5 2/.5 1/3 r/4'),
                              (kalimba, 1, .08, -.6, .6, 'r/32 r 5 r 3 r 2 r 5 r 3 r 6 r 4 r 6 r 4 r 6 r 2 r 5 r 1 r 3 r/4')]),
    'number_nebula': dict(key=62, mode='lydian', bpm=80, chords='1 1 2 2 6 6 2 5 1 1 2 2 4 2 1 1', room=3.4, seed=12,
                          comp=[(pad, -1, .13, 0, .7, 'hold'), (bell, 0, .06, -.5, .8, '1351.351'), (bell, 1, .03, .6, .9, '5..3..1.')], bass='1.......',
                          tunes=[(flute, 0, .15, .1, .8, '5/3 4 3/2 r/2 6/3 4 2/4 8/2 7 6 3/4 4/2 6 4 5/3 r'
                                  ' 5/3 8 7/2 5/2 9/3 8 6/4 8/2 6 4 6/2 4 2 5/4 r/4')]),
    'math_facts': dict(key=60, mode='major', bpm=112, chords='1 1 4 4 5 5 1 5 1 1 4 4 5 5 1 1', room=1, seed=13,
                       comp=[(marimba, 0, .2, -.35, .25, '1535.535'), (marimba, 1, .08, .45, .3, '..5...3.')], bass='1..5..1.',
                       drums=[(.16, .5, 'w..w..w.'), (.12, -.4, '.x.x.x.x'), (.32, 0, 'b.....b.')],
                       tunes=[(marimba, 1, .22, .2, .35, '1/.5 3/.5 5 3/.5 5/.5 8 5/.5 3/.5 5 r/2 4/.5 6/.5 8 6/.5 4/.5 6 5/.5 4/.5 6 r/2'
                               ' 5/.5 7/.5 9 7/.5 5/.5 7 6/.5 5/.5 4 2 r 3/.5 4/.5 5 3 1 2/.5 3/.5 4/.5 3/.5 2 r'
                               ' 1/.5 3/.5 5 3/.5 5/.5 8 9/.5 8/.5 5 r/2 4/.5 6/.5 8 6/.5 8/.5 9 8/.5 6/.5 4 r/2'
                               ' 5/.5 7/.5 9 8/.5 7/.5 5 4/.5 5/.5 4/.5 3/.5 2 r 1/.5 3/.5 5/.5 3/.5 8/2 r/4')]),
    'story_springs': dict(key=65, mode='major', bpm=104, beats=3, chords='1 1 6 6 4 4 5 5 1 1 3 3 4 5 1 1', room=2.4, seed=14,
                          comp=[(pluck, -1, .2, -.4, .45, '135353'), (pad, -1, .06, .1, .6, 'hold')], bass='1..5..',
                          tunes=[(bell, 0, .15, .25, .6, '5/2 6/.5 5/.5 3/3 3/2 5/.5 3/.5 1/3 4/2 6 8/2 6 5/3 2/2 r'
                                  ' 5/2 8/.5 7/.5 5/2 3 7/2 5 3/2 5 6 5 4 2 3 4 3/3 r/3'),
                                 (flute, 0, .09, -.2, .7, 'r/24 3/3 5/3 5/3 7/3 6/3 7/3 5/3 r/3')]),
    'science_explorers': dict(key=57, mode='mixolydian', bpm=106, chords='1 7 4 1 1 7 4 5 1 7 4 1 4 7 1 1', room=1.4, seed=15,
                              comp=[(pluck, 0, .17, -.45, .25, '1.3.5.3.'), (pluck, 1, .07, .5, .4, '.5.3.1.3')], bass='1.1..5..',
                              drums=[(.13, .4, 'x.x.x.xx'), (.3, 0, 'b...b.b.'), (.13, -.2, '..s...s.')],
                              tunes=[(kalimba, 1, .2, .15, .5, '1/.5 1/.5 5 4/.5 3/.5 1 7/.5 7/.5 9 7 5 6/.5 6/.5 8 6/.5 5/.5 4 3/2 r/2'
                                      ' 1/.5 1/.5 5 4/.5 3/.5 5 7/.5 9/.5 7 5 4 6 4/.5 6/.5 8 6 9/2 r/2'
                                      ' 8/.5 8/.5 5 4/.5 3/.5 1 7/.5 7/.5 9 7 5 6/.5 6/.5 8 6/.5 5/.5 4 3/2 r/2'
                                      ' 4 6/.5 4/.5 8 6 7 5/.5 4/.5 2 4 1/3 r r/4')]),
    'creative_corner': dict(key=58, mode='major', bpm=108, swing=.14, chords='1 6 2 5 1 6 2 5 4 4 1 6 2 5 1 5', room=1.3, seed=16,
                            comp=[(pluck, 0, .15, -.4, .25, '..3...3.'), (pluck, 0, .13, -.3, .25, '..5...5.'), (pad, -1, .035, 0, .4, 'hold')], bass='1.3.5.3.',
                            drums=[(.13, .45, 'x.xxx.xx'), (.32, 0, 'b...b...'), (.16, -.1, '..s...s.')],
                            tunes=[(kalimba, 1, .21, .2, .45, '3/.5 5/1.5 3/.5 2/.5 1 r 3/.5 1/1.5 r 2/.5 4/1.5 6/.5 4/.5 2 5/3 r'
                                    ' 3/.5 5/1.5 8/.5 7/.5 5 r 6/.5 5/.5 3 r 4/.5 2/1.5 4/.5 6/.5 9 7/2 r/2'
                                    ' 6/.5 8/1.5 6/.5 5/.5 4 6/2 r/2 5/.5 8/1.5 5/.5 3/.5 1 3/2 r/2'
                                    ' 2/.5 4/1.5 6/.5 4/.5 2 5/.5 7/.5 9 7 5 8/3 r r/4')]),
    'puzzle_peaks': dict(key=64, mode='dorian', bpm=84, chords='1 1 4 4 7 7 1 1 3 3 4 4 7 5 1 1', room=3, seed=17,
                         comp=[(kalimba, 0, .14, -.4, .6, '1..5..3.'), (pad, -1, .09, 0, .7, 'hold')], bass='1.....5.',
                         drums=[(.08, .5, '..w.....')],
                         tunes=[(pluck, 0, .22, .2, .6, '5/2 4 3 1/3 r 6/2 5 4 1/3 r 7/2 8 9 7/2 4/2 5/2 3 2 1/3 r'
                                 ' 5/2 7 5 3/3 r 6/2 8 6 4/3 r 9/2 7/2 7 5 4 2 1/4 r/4'),
                                (flute, 0, .07, -.3, .9, 'r/32 3/4 5/4 4/4 6/4 7/4 5/4 5/4 r/4')]),
    'adventure_arena': dict(key=62, mode='major', bpm=116, chords='1 1 4 1 5 5 4 5 1 1 4 1 4 5 1 1', room=1.5, seed=18,
                            comp=[(pluck, -1, .18, -.4, .25, '1.531.53'), (horn, -1, .035, .3, .4, 'hold')], bass='1.1.5.5.',
                            drums=[(.4, 0, 'b...b.b.'), (.2, .1, '..s...ss'), (.1, .5, 'xxxxxxxx')],
                            tunes=[(horn, 0, .15, .1, .45, '1 1/.5 3/.5 5/2 3/.5 4/.5 5 8/2 6 6/.5 5/.5 4 6 5/3 r'
                                    ' 7 7/.5 5/.5 9/2 7/.5 8/.5 9 5/2 8 6/.5 5/.5 4 6 5/3 r'
                                    ' 1 1/.5 3/.5 5/2 8/.5 7/.5 8 10/2 6 8/.5 6/.5 8 6 5/3 r'
                                    ' 6 6/.5 7/.5 8/2 7 7/.5 8/.5 9/2 8/4 r/4')]),
    'battle': dict(key=57, mode='minor', bpm=132, chords='1 1 6 7 1 1 6 5 4 4 1 1 6 7 1 1', room=1.1, seed=21,
                   comp=[(pluck, -1, .2, -.4, .2, '11511151'), (marimba, 0, .11, .4, .25, '1.3.5.3.')], bass='11.11.11',
                   drums=[(.42, 0, 'b..b..b.'), (.24, .1, '..s...s.'), (.12, .5, 'x.xxx.xx')],
                   tunes=[(horn, 0, .12, .1, .35, '1/1.5 3/1.5 5 4/.5 3/.5 2 1/2 6/1.5 5/1.5 3 4/1.5 5/1.5 7'
                           ' 8/1.5 7/1.5 5 4/.5 5/.5 4 3/2 6/1.5 8/1.5 6 5/3 r'
                           ' 4/1.5 6/1.5 8 7/.5 6/.5 4 6/2 5/1.5 3/1.5 1 3/.5 4/.5 5/3'
                           ' 6/1.5 8/1.5 6 7/1.5 9/1.5 7 8/4 r/4')]),
    'home': dict(key=65, mode='major', bpm=88, chords='1 5 4 1 6 4 5 1 4 1 4 5 1 4 5 1', room=1.8, seed=22,
                 comp=[(pluck, 0, .18, -.35, .35, '1.3.5.3.'), (pad, -1, .045, 0, .5, 'hold')], bass='1.......',
                 tunes=[(kalimba, 0, .22, .2, .5, f'{THEME} 8/2 6 5 4 6/.5 5/.5 4/2 2 5/.5 4/.5 2 7 1/3 r'
                         ' 6 5/.5 4/.5 6/2 5 3/2 r 4 6/.5 8/.5 6/2 5/3 r 3 5/.5 3/.5 1/2 4 6/.5 5/.5 4/2 5 4/.5 2/.5 2/2 1/3 r')]),
    'reef': dict(key=61, mode='lydian', bpm=72, chords='1 1 5 5 6 6 4 4 1 1 5 5 4 2 1 1', room=3.6, seed=24,
                 comp=[(pad, -1, .12, 0, .7, 'hold'), (kalimba, 0, .11, -.5, .8, '1.5.3.5.'), (kalimba, 1, .04, .6, .9, '..3...1.')], bass='1.......',
                 tunes=[(bell, 0, .12, .2, .8, '5/3 6 5/2 3/2 7/3 5 2/4 8/2 6 8 6/3 r 6/2 4/2 5/4'
                         ' 3/2 5 8 9/3 8 7/2 5 7 5/4 6/2 8 6 4/2 6/2 5/4 r/4'),
                        (flute, 0, .07, -.3, .9, 'r/32 5/4 3/4 2/4 7/4 6/4 4/4 3/4 r/4')]),
    'outback': dict(key=55, mode='mixolydian', bpm=78, chords='1 1 7 4 1 1 5 5 4 4 1 1 7 4 1 1', room=3, seed=25,
                    comp=[(pluck, -1, .2, -.35, .5, '1..5.3..'), (pad, -1, .08, 0, .7, 'hold'), (kalimba, 1, .035, .55, .8, '..5...3.')], bass='1.......',
                    drums=[(.07, .5, 'w...w...')],
                    tunes=[(pluck, 1, .2, .2, .7, '1/2 3 5 8/3 7 7/2 6 5 4/3 r 3/2 5 6 5/3 3 2/2 5 4 2/3 r'
                            ' 4/2 6 8 9/2 8 6 5/2 6/.5 5/.5 3 1/3 r 7/2 9 7 6/2 4 2 3/2 2 1 1/3 r'),
                           (flute, 0, .07, -.25, .9, 'r/32 4/4 6/4 5/4 3/4 7/4 6/4 1/4 r/4')]),
    'snow': dict(key=62, mode='major', bpm=88, chords='1 5 6 4 1 5 4 5 6 4 1 5 4 5 1 1', room=3, seed=26,
                 comp=[(bell, 0, .045, -.4, .8, '1.3.5.3.'), (pad, -1, .07, 0, .7, 'hold')], bass='1...5...',
                 drums=[(.05, .3, 'x.x.x.xx')],
                 tunes=[(kalimba, 1, .13, .2, .7, '5/2 3 1 5/3 r 6/2 5 3 2/3 r 3/2 4 5 6/3 5 4/2 3 1 2/4'
                         ' 6/2 5 3 8/3 r 7/2 6 5 3/3 r 4/2 5 6 5/3 3 2/2 3 2 1/4'),
                        (flute, 0, .06, -.25, .9, 'r/32 3/4 5/4 6/4 5/4 4/4 3/4 2/4 r/4')]),
    'rainforest': dict(key=57, mode='dorian', bpm=92, chords='1 4 1 7 3 4 1 5 1 4 3 7 6 4 5 1', room=2.4, seed=31,
                       comp=[(marimba, 0, .11, -.35, .5, '1.5.3.5.'), (pad, -1, .06, 0, .7, 'hold')], bass='1..5..1.',
                       drums=[(.05, .3, 'x.xxx.xx')],
                       tunes=[(kalimba, 1, .12, .2, .6, '1/1.5 3/.5 5/2 4/1 3 2/2 1/1.5 3/.5 5 7 5/4 r/1 6 5 3 4/2 2 3 1/2 r/2 5/4'
                               ' 8/2 7 5 6/2 5 3 5/2 4 3 2/4 6/2 5 4 3/2 2 1 2/2 3 5 1/4'),
                              (flute, 0, .065, -.25, .9, 'r/32 5/4 3/4 4/4 2/4 3/4 6/4 5/4 r/4')]),
    'campfire': dict(key=60, mode='major', bpm=66, chords='1 5 4 1 6 4 5 1', room=2.6, seed=23,
                     comp=[(pluck, -1, .22, -.3, .4, '1.5.3.5.'), (pad, -1, .07, 0, .6, 'hold')],
                     tunes=[(flute, 0, .12, .2, .7, f'{THEME} 8/2 6/2 6 5 4/2 5/2 2/2 1/4')]),
}
ISLANDS = {'word_woods', 'number_nebula', 'math_facts', 'story_springs', 'science_explorers', 'creative_corner', 'puzzle_peaks', 'adventure_arena'}


def main(names):
    for name in names or PIECES:
        x = perform(PIECES[name])
        n = x.shape[1]
        rms = 20 * np.log10(np.sqrt(np.mean(x ** 2)))
        step = np.abs(x[:, 0] - x[:, -1]).max() / np.abs(np.diff(x)).max()
        assert np.isfinite(x).all() and np.abs(x).max() < .9 and step <= 1, name
        path = os.path.join(OUT, 'zones' if name in ISLANDS else '', f'{name}.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
                        '-b:a', '80k', path], input=x.T.astype('<f4').tobytes(), check=True)
        print(f'{name}: {n / SR:.1f} s, {rms:.1f} dB, peak {np.abs(x).max():.2f}, {os.path.getsize(path) // 1024} KB')


if __name__ == '__main__':
    main(sys.argv[1:])
