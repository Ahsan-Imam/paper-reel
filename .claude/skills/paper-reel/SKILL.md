---
name: paper-reel
description: Use when the user asks for a 2D paper cut-out reel, a retro or vintage collage-style animated short, a "how X really started" true-story reel in that look, new ideas or topics for such a reel, or a remake of someone's 2D explainer reel. Makes a vertical 1080x1920 MP4.
---

# paper-reel

A 30 to 45 second true story told with flat paper puppets, striped backgrounds and word captions. Everything is drawn in code on a canvas in headless Chrome: no image files, no AI pictures, no installs per reel. A 38 second reel renders in about a minute.

Worked example: `production/papercut/shopping-cart.json` (the lines) and `shopping-cart.js` (the shots). Read both before writing a new one, and [kit.md](kit.md) for every name, option and measure in the kit.

| File in `production/papercut/` | What it is |
|---|---|
| `paper.js` | the kit: puppets, props, sets, camera, captions, transitions. Shared by every reel |
| `render.mjs` | voice, stills, video, sound mix |
| `ideas.md` | stories already made, offered or dropped |
| `<name>.json`, `<name>.js` | one reel. `<name>` is lower-case letters, digits and dashes |

## Where the story comes from

- **The user has a topic** ("make one about umbrellas"): find the surprise inside it with the test below, then go to step 2.
- **The user has no topic** ("make a new reel", "give me ideas"): find new ideas, below.
- **The user gives a video to remake:** start at step 1.

### Finding a new idea

1. Read `production/papercut/ideas.md` and skip every story marked made or dropped. One that was only offered may be offered again after a month, if it is still the best. Then start from things every viewer touches: kitchen, bathroom, street, school, office, phone, clothes, food. Take ten, from different places.
2. For each, ask what the viewer would never guess: what was it first sold as? Who laughed at it or refused it? Who was paid, tricked or shamed into using it? What went wrong the day it was made? Who gained from the habit we think is natural?
3. Search the five most promising on the web, one search each, and drop the ones that fail **the test**. Then search the survivors deeper and open the pages: a search summary is not a source. Take the other five only if fewer than three survive.
   - The surprise fits in one sentence of about 12 words, and a child gets it.
   - Someone (a person or a company) wants something, meets a no (laughed at, ignored, unsold, forbidden), and does something bold, sneaky or silly about it.
   - It can be shown with puppets and objects, without charts or long explaining.
   - It ends on something the viewer still does or owns today.
   - Two sources state the surprise itself, and neither rests on the other or on the same single historian. An old document quoted in a later book counts as one. If a site blocks you, try archive.org, gutenberg.org, museums and patent offices. **One source, or a "probably", means it is out,** however good the story is: it is never the pick with a warning beside it. Doubt about a side detail (a year, an axe or a knife) is fine: leave that detail out. Famous stories are often legends: in the deeper round search "<story> myth" too, and drop it if historians doubt the main point.
4. Give each survivor **one picture idea** that can run through the whole reel and turn on the viewer in the last shot. The shopping cart had puppet strings. Never use the strings again: each story gets its own.
5. Show the user the best three, each with: the opening sentence (the surprise itself), the picture idea with the last shot, the two sources, and any side detail in doubt. If only one or two passed, show those and say so. Say which one you would make and why, then wait for their choice. If they asked for a finished reel and not for ideas, make that one without waiting.
6. Add a line to `ideas.md` for every story you searched: offered, made or dropped, with the reason.

## Steps

1. **Only for a remake: watch the video first.** Make a frame sheet, a transcript and the cut times:
   `ffmpeg -i in.mp4 -vf "fps=2/3,scale=270:-2,tile=8x3" -frames:v 1 sheet.png` and `whisper-cli -m ~/.cache/whisper/ggml-base.en.bin -f in.wav -np` (`in.wav` comes from `ffmpeg -i in.mp4 -ac 1 -ar 16000 in.wav`).
   Ask two things if they are not clear: which look, and how close to stay. If someone else made it, keep the true story but write new lines, a new main idea and new shots. Never trace theirs.
2. **Check the facts on the web, two sources or more.** Look for a true detail the well-known version leaves out: it becomes the new angle. Keep a list of what is sourced, what is someone's own retelling and what is not confirmed. Never put an invented number, quote or date on screen.
3. **Look at real references** before drawing: a photo of the person, a patent drawing or museum photo of the object. Look only: never paste someone's picture into the reel.
4. **Write `<name>.json`**: `[{"id": "01", "text": "..."}]`, about 100 to 125 words.
   - Line 1 is the surprise itself, understood with no context.
   - Present tense, short spoken lines. Every "it" must be clear by ear. Say the year when the story jumps.
   - One picture idea runs through the reel, and the last shot turns it on the viewer.
   - Have a separate agent check the grammar before voicing it.
5. **`node production/papercut/render.mjs <name> voice`** speaks the lines (local Kokoro voice, free). Do it again after any change to the text.
6. **Write `<name>.js`** (see below), then **`render.mjs <name> sheet`** draws one still per shot into `output/papercut/<name>/sheet.png`. Look at it, fix, repeat. `sheet 1.6,8.3,20.4` draws chosen seconds: also check the middle of slides and the exact moment of each hit. It prints when every word is said and when every shot starts. Each run replaces `sheet.png`.
7. **`render.mjs <name> video`** writes `output/final/<name>.mp4`. `mix` redoes only the sound, in a few seconds.
8. **Check the finished file before saying it is done** (next to last section), then give the user the path. Never post it.

## Writing the shots

```js
const SH = {
	hook(l, t) {                              // l: seconds into this shot, t: seconds into the reel
		cam(1.04 + l * 0.02, 540, 900);       // zoom, centre x, centre y, tilt
		store(t * 300);                       // or rays(a, b, x, y, turn), fill(colour), floorTiles(y, a, b), curtain(open)
		pusher("rose", 235, 1425, 0.98, { walk: t * 6.4, eye: [0.9, 0.1], blink: blink(t) });
	},
};
const REEL = {
	music: "assets/music/scheming-weasel-faster.mp3", musicVolume: 0.07,   // both optional
	slip: "pay nobody lie",                   // caption words shown on a gold paper slip, lower case, no punctuation
	captionOnly: { "06": 4 },                 // optional: caption only the first 4 words of line 06 (the rest is in a speech bubble)
	shots: (a) => [[0, "hook"], [a("02"), "street", "left"], [a("02", "heavy"), "drop", "cut"]],   // "left" and "up" slide in with a whoosh, "cut" cuts
	sounds: (S, a) => [S(T("02", "heavy") + 0.1, "soft-thud", 0.9)],                               // second, file in assets/sounds, volume
};
```

- `T("02", "heavy")` is the second that word is spoken, `a(...)` the same a moment earlier, for cuts. Cue every hit to a word. Never type a time by hand: it breaks when the voice changes. `T` finds the first match in the line, with case and punctuation removed ("I've" is `ive`).
- People: `person(look, x, y, size, pose)`. (x, y) is between the feet, and a person is about 1000 tall at size 1. Pose: `mood` (happy proud sad angry sly shocked bored worried), `eye`, `talk` 0 to 1, `blink`, `walk` (a growing number), `lean`, `head`, `dir: -1` to face left, `h1` and `h2` (near and far hand, reach about 265 from the shoulder), `b1` and `b2` (elbow side, 1 or -1), `bust: 1` for no legs. New people: `LOOKS.name = {...}` at the top of `<name>.js`, see `kit.md`.
- Motion: `pop(t, start)` to appear, `bounce(seg(t, a, b))` to fall, `out(...)` to slide, `shake(t, at)` on a hit. Something must always be moving.
- New props and people go in `<name>.js`, built from `piece` and `line`. Move one to `paper.js` only when a second reel needs it and the user is there: every reel shares that file, so redraw the example's sheet afterwards and look at it.
- A new shot every 2 to 3 seconds, with a clear change of colour between neighbours.

## Mistakes already made once

- Text wider than its paper: Superclarendon is a wide font. Measure with `tw(text, size)`.
- A hand, basket or person covering the face or sign that matters. A wide held object (a basket, a stack) needs about 270 between its centre and the face; a stick or a rope does not.
- The surprise of the last shot peeking in at the top before its moment: check a still just before the reveal.
- Captions sit at y 1530. Keep faces and key props above 1420, and leave the bottom 300 empty for Instagram's buttons.
- The first line drowned by the music. Every picture check passed; only a transcript of the finished file showed it.

## Checking the finished file

1. `ffprobe`: 1080x1920, 30 fps, h264 and aac, the expected length.
2. View one frame per second of the MP4: `-vf "fps=1,scale=200:-2,tile=10x4"`.
3. Transcribe the MP4: `ffmpeg -i out.mp4 -ac 1 -ar 16000 out.wav`, then `whisper-cli` as in step 1. **Every line must come back, the first one above all.** If not, lower `musicVolume` in `<name>.js` and run `mix`.
4. Loudness, `ffmpeg -i out.mp4 -af ebur128=peak=true:framelog=quiet -f null -`: about -14 LUFS, peak under -1.
5. Say plainly that you cannot listen: ask the user to judge music and effects by ear.
6. Tell the user which facts are sourced, with links, and which are not.

## What it needs

- macOS (the font is Superclarendon), Node 22 or newer, and `ffmpeg-full` from Homebrew. Installing anything needs the user's yes.
- `whisper-cpp` from Homebrew and its model `~/.cache/whisper/ggml-base.en.bin`, for the transcripts.
- Chrome: Playwright's headless shell if it is there, otherwise Google Chrome.
- The Kokoro voice in `~/.local/share/kokoro` (how to install it is at the top of `production/scripts/kokoro-voice.py`).
- Sounds and music are not in git. A missing file is left out with a warning, and the reel still renders. The Kevin MacLeod tracks need `Music: Kevin MacLeod (incompetech.com), CC BY 4.0` in the caption.
