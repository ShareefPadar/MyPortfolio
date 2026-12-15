# The Mizan film

A 38-second silent loop of Mizan, made with [Remotion](https://www.remotion.dev). It plays on the home page's Mizan plate and at the top of the Mizan case study, in every era (`components/MizanVideo.tsx`; the other eras draw their own frame around `filmJS` in `era-system/eras/_shared/client.mjs`).

Every frame is Mizan itself: the button in beats 1 and 2 is Mizan's real `m-btn` with its real CSS, and the screens are captures of Mizan's own built pages, driven through its View menu. Nothing is redrawn.

Its own project, apart from the Next.js site: its own `package.json`, and `video` is excluded from the root `tsconfig.json`.

## Beats

| Frames (30 fps) | Chapter | What happens |
|---|---|---|
| 0–180 | Tokens | Five tokens build the primary button, with measured guides |
| 180–360 | States | Hover, press, focus by Tab, busy by Enter |
| 360–510 | Screens | The partner home assembles, section by section |
| 510–690 | Measured | The View menu turns on Show the craft |
| 690–1020 | Dark, Arabic | The View menu switches to dark, then Arabic; a closer look at the numbers |
| 1020–1140 | | End card, then a crossfade to frame 0, so the loop has no seam |

Timing uses Mizan's own motion tokens: 120, 180 and 240 ms, `cubic-bezier(0.2, 0, 0, 1)`.

## Make it again

Needs Node 20, ffmpeg, Google Chrome, and a built Mizan (`python3 build.py` in the Mizan repo makes `site/`).

```bash
npm install
MIZAN_DIR=~/path/to/Mizan npm run sync   # copies Mizan's built site/ into public/mizan (git-ignored)
npm run capture                          # drives those pages in Chrome → public/caps/*.png + meta.json (git-ignored)
npm run studio                           # optional: scrub it in the browser
npm run render                           # → ../../public/assets/work/mizan-video.{mp4,webm} + mizan-video-poster.jpg
```

`npm run render -- --encode-only` re-encodes from `out/mizan-master.mp4` without rendering again. `CRF_MP4` (default 20) and `CRF_WEBM` (default 31) trade size for sharpness; keep each file under about 5 MB. The site files are TV-range BT.709, which Safari and iOS need.

When Mizan's screens change, run sync, capture and render again. If a capture's layout moved, the rectangles in `public/caps/meta.json` move with it; check the zoom in the Dark and Arabic beat.
