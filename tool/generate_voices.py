"""Records the spoken lines of the 3D world with the Kokoro voice model, on this computer.

    python tool/generate_voices.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin> [part/parts]
    python tool/generate_voices.py --list

Needs `pip install kokoro-onnx`, node and ffmpeg. The lines come from `tool/world3d/lines.mjs`. Each is recorded once and named
after its own words, so after a line is changed only that one is made again. `--list` then writes `tool/world3d/spoken.js`, which
tells the game what there is, and takes away recordings nobody says any more.

Kokoro has British and American voices and no Australian one. The accent is ours: each voice is a blend, so it is nobody else's,
and `aussie` moves the vowels to where Australians say them before the model speaks.
"""
import json
import os
import random
import re
import subprocess
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
WORLD, OUT = os.path.join(ROOT, 'tool/world3d'), os.path.join(ROOT, 'web/voice')
RATE = 24000

# who: (blend of voices, pace, semitones up or down). The first voice in each is one that a speech recogniser understood best.
# Keep the semitones small: from two up, words stop being clear.
CAST = {
    'Quill': ({'bf_emma': .6, 'af_heart': .4}, .91, 0),
    'Luna': ({'af_nova': .6, 'bf_emma': .4}, .90, .75),
    'Digit': ({'af_sarah': .7, 'bf_emma': .3}, .92, .6),
    'Pip': ({'af_heart': .6, 'af_nova': .4}, .93, 1),
    'Spark': ({'bm_fable': .8, 'bm_daniel': .2}, .92, .9),
    'Doodle': ({'af_heart': .7, 'af_sarah': .3}, .90, -.45),
    'Rocky': ({'am_fenrir': .5, 'bm_fable': .5}, .89, -.9),
    'Bolt': ({'am_fenrir': .6, 'am_puck': .4}, .94, .225),
    'The Muddler': ({'bm_fable': .5, 'bm_daniel': .5}, .89, -.6),
    'Count Calamity': ({'bm_fable': .7, 'am_puck': .3}, .89, .3),
    'Baron Takeaway': ({'bm_fable': .5, 'bm_daniel': .5}, .87, -1),
    'The Page Nabber': ({'af_sarah': .5, 'af_heart': .5}, .91, 1),
    'Professor Fizzle': ({'bm_fable': .6, 'am_puck': .4}, .93, 1),
    'Blot': ({'af_nova': .5, 'af_heart': .5}, .87, 1),
    'The Tangler': ({'bf_emma': .5, 'af_sarah': .5}, .89, .225),
    'Shadow Champion': ({'am_fenrir': .8, 'bm_daniel': .2}, .87, -1),
    'Smudge': ({'af_nova': .7, 'af_bella': .3}, .89, 1),
    'Dusty': ({'am_fenrir': .5, 'am_puck': .5}, .92, 1),
    'Drift': ({'bf_emma': .8, 'bf_isabella': .2}, .87, .45),
    'Twine': ({'af_bella': .5, 'bf_emma': .5}, .9, .75),
}

LONG_A = re.compile(r'(?<!\w)([ɐ-ʯa-zˌˈ]*?[ˈˌ](?:[lfphkvmb]|ɡɹ|ɡl|kl|bɹ)?)a(?=s[ktp ]|s$|s[.,!?;:]|θ|ft|fˈ|stə|nsə)')
VOWELS = {
    'eɪ': 'ɛɪ',  # day. 'æɪ' is broader, but then 'rain' is heard as 'Ryan'
    'aɪ': 'ɑɪ',  # night
    'aʊ': 'æɔ',  # out
    'əʊl': 'ɒʊl',  # cold
    'əʊ': 'ʌʊ',  # home
    'ɑː': 'aː',  # park the car
    'aː': 'aː',
    'eə': 'eː',  # there
    'iə': 'ɪə',  # here
    'ʌ': 'a',  # mum
    'a': 'æ',  # hat
}
VOWEL = re.compile('|'.join(sorted(VOWELS, key=len, reverse=True)))


def aussie(sounds):
    """British sounds in, Australian sounds out."""
    sounds = LONG_A.sub(r'\1aː', sounds)  # last, path, after
    sounds = VOWEL.sub(lambda m: VOWELS[m[0]], sounds)
    sounds = re.sub(r'(?<=[aeiouæɐɑɒɔəɛɜɪʊː])t(?=(?:əl?|i|ɪ)(?!\w))', 'ɾ', sounds)  # water, little, pretty
    return re.sub(r'ə(?=[.,!?])', 'ɐ', sounds)  # better!


def phonemes(model, text, accent=aussie):
    sounds = model.tokenizer.phonemize(text.replace("G'day", 'Gidday'), 'en-gb')
    sounds = re.sub(r'(?<!\w)and(?!\w)', 'ənd', sounds)
    sounds = re.sub(r'ɡ[ˈˌ]?ɪd[ˈˌ]?ɛɪ', 'ɡədˈæɪ', accent(sounds))
    return re.sub(r'(?<!\w)m([ˈˌ]?)ɛɪt(?!\w)', r'm\1æɪt', sounds)  # these two are always broad


def record(model, who, text, path, accent=aussie):
    import numpy as np
    blend, pace, tone = CAST[who]
    style = sum(model.get_voice_style(voice) * share for voice, share in blend.items())
    pick, pieces = random.Random(text), []
    for sentence in re.findall(r'[^.!?]+(?:[.!?]+["\']*|$)', text):
        if not re.search(r'\w', sentence):
            continue
        sound, _ = model.create(phonemes(model, sentence.strip().replace('"', ''), accent), voice=style, speed=pace * pick.uniform(.98, 1.03), is_phonemes=True)
        loud = np.where(np.abs(sound) > .008)[0]
        sound = sound[max(0, loud[0] - 480):loud[-1] + 1900].copy()
        sound[:240] *= np.linspace(0, 1, 240)
        sound[-240:] *= np.linspace(1, 0, 240)
        pieces += [sound, np.zeros(int(RATE * pick.uniform(.26, .36)))]
    raw = np.concatenate(pieces[:-1]).astype('<f4').tobytes()
    # Tone moves pitch and size of voice together. Then consonants a little forward, so that words are clear on a phone.
    shift = 2 ** (tone / 12)
    chain = (f'asetrate={RATE * shift:.0f},aresample=44100,atempo={1 / shift:.4f},highpass=f=90,equalizer=f=280:t=q:w=1:g=-1.5,'
             'equalizer=f=3200:t=q:w=1:g=3,equalizer=f=7000:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140,'
             'loudnorm=I=-16:TP=-1.5:LRA=7')
    part = path + '.part'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-af', chain, '-ar', '24000',
                    '-c:a', 'libmp3lame', '-b:a', '48k', '-write_xing', '1', '-f', 'mp3', part], input=raw, check=True)
    os.replace(part, path)  # so that stopping halfway leaves no half a line


def main():
    lines = json.loads(subprocess.run(['node', 'lines.mjs'], cwd=WORLD, capture_output=True, check=True, encoding='utf8').stdout)
    os.makedirs(OUT, exist_ok=True)
    where = lambda key: os.path.join(OUT, key + '.mp3')
    if '--list' in sys.argv:
        for name in set(os.listdir(OUT)) - {line['key'] + '.mp3' for line in lines}:
            os.remove(os.path.join(OUT, name))
        there = sorted(line['key'] for line in lines if os.path.exists(where(line['key'])))
        with open(os.path.join(WORLD, 'spoken.js'), 'w', encoding='utf8', newline='\n') as out:
            out.write(f"// Made by tool/generate_voices.py: the name of each recording, six letters each.\nexport const SPOKEN = '{''.join(there)}';\n")
        print(f'{len(there)} of {len(lines)} lines')
        return
    from kokoro_onnx import Kokoro
    model = Kokoro(os.path.join(sys.argv[1], 'kokoro-v1.0.onnx'), os.path.join(sys.argv[1], 'voices-v1.0.bin'))
    part, parts = map(int, (sys.argv[2] if len(sys.argv) > 2 else '0/1').split('/'))
    for line in lines[part::parts]:
        if not os.path.exists(where(line['key'])):
            record(model, line['who'], line['text'], where(line['key']))


if __name__ == '__main__':
    main()
