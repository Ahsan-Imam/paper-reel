"""Speak lines with Kokoro, the free voice model that runs on this Mac. Writes <id>.mp3 and <id>.mp3.words.json.
Usage: ~/.local/share/kokoro/bin/python kokoro-voice.py <voice_dir> <voice, e.g. am_adam> <speed> < lines.json   ([{id, text}, ...])
Install: uv venv --python 3.12 ~/.local/share/kokoro && uv pip install --python ~/.local/share/kokoro/bin/python kokoro soundfile pip
"""
import json, subprocess, sys, warnings

import numpy as np
warnings.filterwarnings("ignore")
from kokoro import KPipeline

folder, voice, speed = sys.argv[1], sys.argv[2], float(sys.argv[3])
speak = KPipeline(lang_code=voice[0], repo_id="hexgrad/Kokoro-82M")
for line in json.load(sys.stdin):
    audio, words, t, open_ = [], [], 0.0, False
    # ALL-CAPS words are for the captions; kokoro spells some out ("S-A-V-E-D"), so it hears them in lower case
    heard = " ".join(w.lower() if w.isupper() and sum(c.isalpha() for c in w) > 1 else w for w in line["text"].split())
    for r in speak(heard, voice=voice, speed=speed):   # raising the pitch afterwards speeds it up again
        for k in r.tokens:
            if not open_:
                words.append([None, None])
            if k.start_ts is not None and any(c.isalnum() for c in k.text):
                words[-1] = [t + k.start_ts if words[-1][0] is None else words[-1][0], t + (k.end_ts or k.start_ts + 0.1)]
            open_ = not k.whitespace
        open_ = False
        audio.append(r.audio.numpy())
        t += len(audio[-1]) / 24000
    said = line["text"].split()
    if len(said) != len(words) or any(w[0] is None for w in words):
        sys.exit(f"{line['id']}: {len(said)} words in the text, {len(words)} timed: {words}")
    out = f"{folder}/{line['id']}.mp3"
    subprocess.run(["/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "-", "-b:a", "192k", out], input=np.concatenate(audio).astype("<f4").tobytes(), check=True)
    json.dump([{"w": w, "s": round(a, 3), "e": round(b, 3)} for w, (a, b) in zip(said, words)], open(out + ".words.json", "w"))
