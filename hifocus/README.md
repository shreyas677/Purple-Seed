# Hi-Focus reel: "Spotted"

A 34-second Instagram Reel for the 2MP Vandal Bullet camera, built with [HyperFrames](https://github.com/heygen-com/hyperframes).

- `script/`: script, claims check and brand rules (v2 is the approved version)
- `storyboard/`: storyboard PDFs for review (v3 is current)
- `STORYBOARD.md`, `boards/`: the plan and the stills behind the PDF
- `index.html`, `compositions/frames/`: the reel, one file per scene
- `assets/`: original logo, camera renders, footage, voice, music, fonts and sound effects
- `script/sound-brief.md`: voice timings and the music brief
- `samples/`: narrator samples and yard stills (voice A and the yard are approved)
- `REVIEW.md`: what was checked in the approved reel, and what is needed before publishing
- `.claude/skills/`: HyperFrames skills for Claude Code

Needs Node.js 22.19 or later and FFmpeg.

```bash
npm install
```

```bash
npm run fonts
```

```bash
npm run dev
```

`npm run fonts` downloads General Sans, which is free to use but may not be stored here. Three sound effects are also left out; `assets/sfx/CREDITS.md` says how to get them. `npm run check` tests the reel, `npm run board` rebuilds the storyboard PDF, and `npm run render` exports the video.
