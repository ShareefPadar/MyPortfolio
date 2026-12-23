# The Mizan film

A 35-second loop about how Mizan is made, in its Coral theme, with its own music and sound effects, made with [Remotion](https://www.remotion.dev). It plays on the home page's Mizan plate and at the top of the Mizan case study, in every era (`components/FilmVideo.tsx`; the other eras draw their own frame around `filmJS` in `era-system/eras/_shared/client.mjs`). It starts muted, because browsers only play muted video on their own; each era's sound button turns sound on.

A word lands on the beat, and its coral full stop is the shape: "Check." and the dot grows into the checkbox. Between the words, the craft: one corner, the 4px grid, three sizes, the states.

The controls are drawn, not captured, from what Mizan's CSS computes to: heights 32, 36 and 40, corners 8, 6 and 4, paddings, icon, type and every state's colour. If one of those changes in Mizan, change it in `src/fusion/craft.tsx`.

Its own project, apart from the Next.js site: its own `package.json`, and `video` is excluded from the root `tsconfig.json`.

- `src/fusion/Film.tsx`: the film. `WORDS`, `CAPS` and `shape()` hold what lands when, in beats; `MAP` says which moment of the craft scenes plays at which beat.
- `src/fusion/craft.tsx`: the craft scenes and the camera, in Mizan's CSS pixels.
- `scripts/fusion-audio.mjs`: the sound, on the same beats. If a beat moves in one file, move it in the other.

60 fps, 128.6 BPM, so a beat is 28 frames. Nothing flashes more than twice in a second; keep it under three, because the film autoplays for everyone.

| Beats | Scene |
|---|---|
| 0-8 | "It's just a button." The full stop fills the frame. "Look closer." |
| 8-21 | One 6px corner, the 4px grid, three sizes |
| 21-30 | "Hover." "Press." on the button's own state colours, then focus, loading, disabled |
| 30-46 | Check, Choose, Switch, Pick, Type: each full stop becomes the control |
| 46-55 | Four controls laid on one corner, then card 8, control 6, inside 4 |
| 55-66 | The form: its own controls turn it to Arabic, then to dark |
| 66-76 | "Every detail. One system.", the end card, and back to the first frame |

## Make it again

Needs Node 20, ffmpeg and Google Chrome.

```bash
npm install
npm run render                           # sound, picture, then ../../public/assets/work/mizan-video.{mp4,webm} + mizan-video-poster.jpg
ENTRY=src/fusion/index.tsx COMP=Fusion node scripts/stills.mjs 436 900   # optional: chosen frames as PNGs in out/stills
```

`npm run render -- --encode-only` re-encodes from `out/mizan-fusion-master.mp4` without rendering again. `CRF_MP4` (default 20) and `CRF_WEBM` (default 37) trade size for sharpness; keep each file under about 5 MB. The site files are TV-range BT.709, which Safari and iOS need.

## The first film (15 to 23 Dec 2026)

A 40-second tour, no longer on the site. Its source is still here (`src/Mizan.tsx`, `src/cues.json`, `scripts/audio.py`), and `src/index.ts` still needs its captures. Every frame is Mizan itself: the button, its states and the component tiles are Mizan's real markup with its real CSS, and the screens are captures of Mizan's own built pages, driven through its View menu settings (`?theme=`, `?mode=`, `?lang=`, `?density=`, `?stress=`). Nothing is redrawn.

### One timeline

`src/cues.json` holds every cue, in frames at 30 fps. The music is 120 BPM, so a beat is 15 frames and a bar is 60. The picture (`src/*.tsx`) and the sound (`scripts/audio.py`) both read it, so moving a cue moves its sound with it.

| Frames | Scene | What happens |
|---|---|---|
| 0–90 | Open | "Mizan" builds letter by letter on coral, then "ميزان" |
| 90–240 | Button | The coral closes to a dot; the dot takes the button's tokens one at a time: colour, padding, height, corner, label |
| 240–390 | States | Hover, Pressed, Focus by Tab, Busy by Enter, each state's name huge behind the button |
| 390–510 | Multiply | The button moves into a grid of Mizan's components, one per tile |
| 510–600 | Screen | The partner home builds, section by section |
| 600–960 | Flex | The same screen through every setting, each switched by Mizan's own segmented control: Coral to Graphite and back, light to dark, English to Arabic, comfortable to compact, stress mode on |
| 960–1080 | Measured | Show the craft draws its guides over the Add product form |
| 1080–1200 | End | Coral opens from the middle: name, line, address. It ends on plain coral, which is frame 0, so the loop has no seam |

Inside the UI, motion uses Mizan's own tokens: 120, 180 and 240 ms, `cubic-bezier(0.2, 0, 0, 1)`. Between scenes, a quicker, springier curve.

### Sound

`scripts/audio.py` composes it in numpy and scipy: nothing to license. 120 BPM in F major, 20 bars: pad and arpeggio, then kick and bass, a riser into a drop at 20 s, a breakdown, and an ending on the chord it starts on. Sound effects sit on the picture's cues: letter ticks, token snaps, the click and keys of the states, pops for the tiles, a switch for every setting, ruler ticks, a chime on the end card. It writes `public/audio/mizan.wav` (git-ignored). The render brings it to -16 LUFS.

### Make it again

Needs Node 20, Python 3 with numpy and scipy, ffmpeg, Google Chrome, and a built Mizan (`python3 build.py` in the Mizan repo makes `site/`).

```bash
npm install
MIZAN_DIR=~/path/to/Mizan npm run sync   # copies Mizan's built site/ into public/mizan (git-ignored)
npm run capture                          # drives those pages in Chrome → public/caps/*.png + meta.json (git-ignored)
npm run studio                           # optional: scrub it in the browser (run python3 scripts/audio.py first for sound)
npx remotion render src/index.ts Mizan out/mizan-master.mp4
node scripts/stills.mjs 300 480 900      # optional: chosen frames as PNGs in out/stills, to check without a full render
```

When Mizan's screens change, run sync, capture and render again. If a capture's layout moved, the rectangles in `public/caps/meta.json` move with it; check the zooms in the Flex scene.

## The case-study films

Seven shorter films, 14 to 21 seconds each, sit at the top of the other case studies: Almosafer, Wio, Sanad, Property Finder, The PartyPlatform, Route Pass and Freelax. Each one walks the study's own screens: what was there before (only Almosafer has real "before" screens; the others open on the problem as a line of type), what changed, marked in the site's blue, and an end card that says plainly what the project is (concept, audit, live beta). They use the portfolio's own look: Geist, paper `#F0EFF4`, ink `#14140F`, blue `#1E45FB`.

- `src/cases/Almosafer.tsx`: the first one, made by hand.
- `src/cases/Film.tsx`: the template the others use. A film is a list of scenes: a title, shots (a screen, its caption, numbered marks, an optional push-in or wipe) and an end card.
- `src/cases/films.ts`: each film's scenes. Mark boxes are in the screen's own pixels.
- `public/work` links to the site's `public/assets/work`, so the films read the same screenshots the studies show.

Sound: `scripts/case-cues.mjs` reads every film's scenes into `out/case-cues.json`, and `scripts/case_audio.py` composes each film's music (soft pad, felt piano and a low pulse, each film in its own key, a whole number of bars so the loop is seamless) and small effects on those cues: air when a screen arrives, a tick and a note on each mark, a whoosh on a wipe, a chime on the end card. The render brings it to -18 LUFS, quieter than the Mizan film.

```bash
node scripts/render-cases.mjs              # all seven → ../../public/assets/work/<slug>-film.{mp4,webm} + <slug>-film-poster.jpg
node scripts/render-cases.mjs Sanad Wio    # just these
COMP=Sanad node scripts/stills.mjs 60 200  # chosen frames as PNGs in out/stills
```
