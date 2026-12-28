# Hi-Focus reel: "Spotted"

A 29-second Instagram Reel for the 2MP Vandal Bullet camera, built with [HyperFrames](https://github.com/heygen-com/hyperframes).

- `script/`: script, claims check and brand rules (v1 approved, v2 awaiting approval)
- `storyboard/`: storyboard PDFs for review (v2 is current)
- `STORYBOARD.md`, `boards/`: the plan and the stills behind the PDF
- `index.html`, `compositions/frames/`: the reel, one file per scene
- `assets/`: original logo, camera renders and fonts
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

`npm run fonts` downloads General Sans, which is free to use but may not be stored here. `npm run check` tests the reel, `npm run board` rebuilds the storyboard PDF, and `npm run render` exports the video.
