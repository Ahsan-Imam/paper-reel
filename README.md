# paper-reel

A Claude Code skill that makes vertical 2D paper cut-out reels (1080x1920 MP4) from a true story, whether it is your topic, a new idea it finds, or a remake of an existing video: script, voice, puppets, captions and sound. Everything is drawn in code, with no image files.

## Use it with Claude Code

```
git clone https://github.com/Ahsan-Imam/paper-reel.git
cd paper-reel
claude
```

Then ask for any of these:

- `/paper-reel give me new ideas`: it looks for surprising true stories, checks them and suggests three
- `/paper-reel make a reel about umbrellas`: it finds the surprise in your topic
- `/paper-reel remake this video.mp4`: same true story, new script and shots

Claude follows [SKILL.md](.claude/skills/paper-reel/SKILL.md).

## Let it work by itself

`/auto-paper-reel` has every step: setting up the computer, making a whole reel without questions, and a timer that makes one on the days you choose. See [SKILL.md](.claude/skills/auto-paper-reel/SKILL.md). It never posts: finished reels wait in `output/review/`. A full unattended run has been tested (about 10 minutes for one reel). The timer that starts it has not yet: check `status` after its first day.

## Render the example yourself

```
node production/papercut/render.mjs shopping-cart voice   # speak the lines
node production/papercut/render.mjs shopping-cart sheet   # one still per shot
node production/papercut/render.mjs shopping-cart video   # output/final/shopping-cart.mp4
```

## Needs

- macOS (it uses the Superclarendon font that comes with it) and Node 22 or newer
- `brew install ffmpeg-full`
- Google Chrome, or Playwright's headless shell
- The free Kokoro voice, run locally: the install command is at the top of [kokoro-voice.py](production/scripts/kokoro-voice.py)

Sounds (`assets/sounds/*.wav`) and music (`assets/music/*.mp3`) are not included. Without them the reel still renders, with the voice only. The example's track is "Scheming Weasel (faster)" by Kevin MacLeod (incompetech.com), CC BY 4.0.

## License

[MIT](LICENSE)
