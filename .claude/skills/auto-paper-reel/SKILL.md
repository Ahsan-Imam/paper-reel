---
name: auto-paper-reel
description: Use when the user wants paper cut-out reels made automatically or from start to finish without questions, asks to set up, schedule, change, pause or check that automation, or asks what all the steps are from an empty computer to a finished reel. For one reel made together with the user, use paper-reel.
---

# auto-paper-reel

Everything from an empty computer to a reel waiting for approval, by hand or on a schedule. Nothing here posts a reel: a person watches it first.

| The user wants | Go to |
|---|---|
| to start on a new computer | part 1 |
| a whole reel now, no questions | part 2 |
| reels on fixed days | part 3 |
| to know what happens to a finished reel | part 4 |
| to fix a run that failed | part 5 |

## 1. Set up once

Check each, and ask before installing anything:

1. macOS, Node 22 or newer (`node -v`).
2. `brew install ffmpeg-full whisper-cpp`
3. Google Chrome.
4. The Kokoro voice: the command is at the top of `production/scripts/kokoro-voice.py`.
5. The speech model for the final check, saved as `~/.cache/whisper/ggml-base.en.bin` (142 MB, from huggingface.co/ggerganov/whisper.cpp).
6. Claude Code, logged in: `claude --version`.
7. Optional: `.wav` files in `assets/sounds`, `.mp3` files in `assets/music`. Without them a reel has the voice only.
8. Test: `node production/scripts/auto-reel.mjs test`, then `node production/papercut/render.mjs shopping-cart voice` and `... shopping-cart sheet`. Look at `output/papercut/shopping-cart/sheet.png`.

## 2. Make one reel, start to finish

Decide everything yourself. **REQUIRED:** read the `paper-reel` skill first: it says how to do each of these steps well.

1. **Idea.** "Finding a new idea" in `paper-reel`. Take the best one, do not ask, and write it in `ideas.md`. If no idea passes the test after ten, stop and say so: no reel is better than a false one. If the user named a topic, stay in it.
2. **Facts.** Two independent sources for the surprise, one or more for every other claim. A claim without a source is cut, not softened.
3. **References.** Read descriptions of the real person and object, and view a picture where you can.
4. **Script.** `production/papercut/<slug>.json`, 100 to 125 words. A separate agent checks the grammar.
5. **Voice.** `node production/papercut/render.mjs <slug> voice`
6. **Shots.** `production/papercut/<slug>.js`. First list `assets/sounds` and `assets/music` and use only files that are there. If they are empty, the reel has the voice only: say so in the report. New props and people go in this file, never in `paper.js`: an unattended run must not change what other reels share.
7. **Stills.** `render.mjs <slug> sheet`, look, fix. At least two rounds, the second with the moments of the hits and the second before the last reveal.
8. **Video.** `render.mjs <slug> video`
9. **Check the finished file:** all of "Checking the finished file" in `paper-reel`. Fix and render again if anything is wrong. Still wrong after two repairs: stop, put nothing in review, and say what is wrong.
10. **Put it up for approval.** `mkdir -p output/review`, `cp -n output/final/<slug>.mp4 output/review/<date>-paper-<slug>.mp4`, and only then write the same name `.json`:

```json
{
  "title": "...",
  "caption": "The surprise in one line.\n\nOne question a viewer can answer about themselves.\n\nMusic: Kevin MacLeod (incompetech.com), CC BY 4.0",
  "hashtags": ["three", "to", "five", "topic", "words"],
  "firstComment": "One short question about the story",
  "story": "the full script",
  "facts": [{ "claim": "...", "sources": ["https://..."], "doubt": "only if there is any" }],
  "status": "pending-approval"
}
```

Leave the music line out when the reel has no such track. Never use another `status`, and never put "morning" or "evening" in the file name: some posting tools read those as permission to schedule.

11. **Report** in a few lines: the story, the length, what was doubtful, what you could not check (you cannot hear it). Name every person or place the transcript spelled differently: the voice may say it wrong, and the user should listen for it.

## 3. Make it automatic

A timer on the Mac starts part 2 by itself. **Only turn it on when the user asks for it**: each run uses their Claude plan. Settle the days and the hour with them first. It starts Claude unattended with a fixed list of allowed tools, so the user runs `run` and `install` **in their own Terminal**, not Claude from inside a session: give them the lines to paste.

```
node production/scripts/auto-reel.mjs run                       # one unattended run now. Do this first, and watch the reel with the user
node production/scripts/auto-reel.mjs install tue,thu,sat 16    # then: these days, from 16:00
node production/scripts/auto-reel.mjs status                    # on or off, last run, reels made
node production/scripts/auto-reel.mjs uninstall                 # off. Finished reels stay
```

- One run takes about 10 minutes and makes one reel of about 60 MB.
- To change the days or the hour, run `install` again.
- An approval page that reads `<id>.mp4` with `<id>.json` from a folder can get the reels too: give that folder as the last word of `install`.
- The Mac must be on and logged in. If it was off at that hour, the reel is made once it is on, the same day. A failed run is tried once more.
- The run may only search the web, write files in this folder and use the render tools. It cannot delete, install, commit or post.
- Before a reel goes to approval the runner itself checks its size, sound, length and that every fact has a source.

## 4. After it is made

1. The Mac shows a notification. The reel is in `output/review/`.
2. The user watches it **with sound** and looks at `facts` in the `.json`.
3. They post it themselves, or approve it on their own page. Never post it for them unless they ask for that reel.
4. If they keep it, offer to commit `<slug>.json`, `<slug>.js` and `ideas.md`: the next run sees which stories are used.
5. If it was only a test, or they do not want it, delete it **when they say so**: `<slug>.json` and `<slug>.js` in `production/papercut`, `production/voices/<slug>`, `output/papercut/<slug>`, `output/final/<slug>.mp4`, both files in `output/review`, and that run's `.log`. In `ideas.md` remove the lines of a test; for a reel they disliked, change `made` to `dropped` with the reason.

## 5. When a run fails

Read the newest `.log` in `output/auto/`.

| What it says | Do |
|---|---|
| `no reel was made` | the end of the log has the reason: not logged in, plan limit reached, or no idea passed the test |
| `a fact has no source`, `length is ...`, `size is ...` | the reel is in `output/review/` but was not passed on: fix it with part 2 from the step named |
| `a run is already going` | wait. A lock older than two hours is ignored by itself |
| nothing at all happened | `status`, then `output/auto/launchd.err` |
