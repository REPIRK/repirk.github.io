# First Light | Arkadiy Vuta

[Visit the live portfolio](https://repirk.github.io/).

Open the exported dist/Portfolio.html directly in a recent browser with WebGL 2 and H.264 support. It uses local Bodoni Moda and Manrope fonts and includes procedural art, video and the downloadable PDF. External project links require a connection.

## Development

Run npm ci and npm run dev with Node 22. Run npm run build for the type check, a static multi-file Vite build in dist, and the self-contained dist/Portfolio.html. The separate file is large because it carries all five videos. Serve dist/index.html over HTTP for normal web use. No credentials or back end required. Run `npm run pages` to rebuild the generated docs directory for GitHub Pages. The web build loads the recordings as individual files.

- atlas.ts and atlas.css lay out four featured projects and six custom constellations. The background follows the project positions. The canvas repaints only when the index opens with a new layout. The links work without WebGL.
- watershed.ts and watershed.css handle the day and night preview, the chapter player and the separate barrel experiment.
- main.ts controls the creature, waves, interaction, scene changes, local preferences and memory study.
- passage.ts projects the flight path, steers the creature and samples the typeface. silk.ts morphs the point field, and wake.ts draws translucent trails.
- gallery.ts renders the WebGL workshop. Select any sculpture to open the demo. The browser studies are illustrative and do not execute Unreal Engine or The Quire.
- swell.ts displaces a perspective grid over the water shader. traces.ts draws the second wash participant and bubbles. constellation.ts handles the transfer of light, trail replay and the two star maps.
- sound.ts starts the stereo score on load where allowed. If playback is blocked, the first click, tap or keypress unlocks it. Muting stays in effect during navigation. Regenerate the ambient beds with python score.py night embers using NumPy and FFmpeg. See CREDITS.md for the field recordings and piano in arrange.py.
- site.css, chapters.css and index.html define the page.
- resume.py regenerates the PDF using reportlab, pypdf, pypdfium2 and Pillow. The finished file is in assets.
- vzn.ts and vzn.css present VZN between Asya and Car Wash Crew. The companion brings the visitor’s drawing or a star to the bridge. Take the spark with a click, drag or tap, touch the companion, or press Enter. The two streams of light lead into a muted excerpt from the same recording used for the full film. The companion follows the opening into the next game. The site fades out its score during the film and respects the sound preference.

## Viewing

The creature makes a star, then holds out a spark. Move close and pause briefly, or tap the light, to take it. Press and drag to leave a gold trail. Release to lift the light. A second stroke can start within 2.25 seconds. Swiping outside the spark still scrolls the page, and every chapter works without a trail. Replay the encounter with the arrow at bottom left. The star at bottom right opens the lab. Quality is available in Index. Reduced motion skips the opening animation and automatic video playback.

The signature dissolves into the ocean. Hold the water scene to slow the waves. Asya replays a trail with relative timing or recalls a different moment from the visit. The scripted conversation runs locally. To try the optional EchoPath puzzle, drag through blue, release, then touch gold while the echo visits blue. At the end, give the creature a moment to turn and fly away. Moving the pointer can call it back.

## Details to explore

Index opens a direct route to ten projects, their demos or source, and the résumé. The three workshop links select the corresponding study. In The Quire, View workspace opens a zoomable image from the project website. In Fake Interior, the room name switches between three rooms. EchoPath starts with a visitor's own trail when available, and keeps gaps between strokes.

The opening chime and the piano in the final chapter share the notes D, A and E. The creature may fall asleep when left alone, respond to a roughly upright heart and carry traces of gold through the signature and sea. The heart detector uses a simple shape heuristic. The sky changes after 21:00 and before 06:00 local time. Ask Asya about the companion in the local scripted dialogue.

## Version 1.0

The first encounter uses a turn, a blink and a passing wind layer that follows the flight. The transition from VZN opens a mask over the real Car Wash Crew video and its foam. On narrow screens the light moves along the right edge to keep the text clear. Auto quality adapts to sustained slow frames and reduces both WebGL render targets. Selecting Auto again resets the frame history.

## Motion and navigation

Short wheel movements let the opening gesture finish. The signature and reflection settle before the next scene. A forward scroll from the ocean to the reel leaves time for the underwater close-up and the pullback. The camera eases through the middle of that shot while the audio bed drops. Scrolling beyond the reel, focusing the controls, choosing Watershed in Index or requesting reduced motion bypasses the delay. The page never captures the scroll wheel.

The workshop current and models react to the same project focus. The echo puzzle keeps its camera plane fixed for pointer accuracy. At the end of the visit the companion passes a light to the contact block, looks back, then retreats. Move again after it leaves to bring it back. The contact shortcut reveals the links immediately.

## Local memory

The light keeps up to 512 samples, simplifying long paths. You have eight seconds to begin after taking the spark. A held stroke has no timer. Trivial movements are discarded. The trail stays in memory unless the visitor chooses Keep my constellation on this device. The localStorage key av-constellation-v1 holds coordinates relative to the trail bounds, times and stroke breaks. A saved trail appears during the next encounter. Forget saved constellation removes the saved copy. The current session can still show a new trail until reload or replay. The av-met key marks a previous encounter. The site sends no trails to a server.

## Media

Watershed 1.1 uses a silent 14-second crossing cut from the original HelmB and BeaconB Unreal captures and a 40-second trailer with sound. Select Daylight or Nightfall to jump to a view. A paused preview stays paused. The trailer opens from Watch film or from a study under How it works. It respects the site mute preference and pauses the ambient score. The separate silent barrel experiment there uses the original footage at 9.35–19.15 s from v7. The featured Asya illustration comes from the owner's short Shantazh. VZN is a 50-second in-engine film. The bridge command was added during editing. The 16 lights were placed via MCP, and an automated playtest checked the crossing separately. Car Wash Crew is an edit of the ArkForge Steam gameplay trailer (app 5585990). These clips and the PDF belong to the portfolio owner. Project pages are linked directly in the HTML. Three.js is MIT licensed. The generated standalone build includes its license.

## Checks

With Chrome and Playwright installed, run node verify.cjs from this directory after building. It tests local memory, audio amplitude and mute, navigation, detail dialogs, the gallery and the PDF download. Run node qa.cjs for a desktop and mobile viewport capture sequence. Run node sequence.cjs 1280 and node sequence.cjs 390 for repeatable captures of the flight, lettering, reflection and dive. Run node chapters.cjs to exercise the golden trail, idle fallback, save and forget, reel cues, slow motion, scripted conversation, foam, EchoPath puzzle and ending at both viewport widths. Run node strokes.cjs to check release, cancellation and selection. Run node touch.cjs for emulated touch input, two separate strokes and native scrolling. Run node offline.cjs to check local video and navigation. The QA scripts save screenshots one directory above this source directory.

Run node pages.cjs after npm run pages to test sound in Chrome with autoplay allowed and blocked, the film shortcut, the muted bridge excerpt and the return of the score.
