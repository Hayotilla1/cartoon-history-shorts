---
name: cartoon-history-short
description: Make a finished vertical cartoon Short (YouTube Shorts, Reels, TikTok; 1440x2560, 60 fps MP4) that tells a true history or science story as a character drama - round white-headed cartoon people, painted backgrounds, realistic 3D gold, steel and marble props, moving camera, one-or-two-word captions, word-synced sound effects. Runs on the user's own computer with Node, ffmpeg and Python. Use whenever the user asks for a cartoon short, an animated history or fact video, a storytime animation, or wants to turn a topic, script or voiceover into such a video, in any language.
---

# Cartoon history short

You write the story, animate it in code and hand over an MP4. Everything is drawn by the kit in this folder: 2D canvas for people and light, three.js for metal, stone and buildings, ffmpeg for the file. Nothing is filmed or copied.

Speak to the user in their language. Keep them posted in one line per stage, and show stills before the long render.

## Files
- `kit/` engine and the `short.mjs` command line. `template/` a small starting film. `example/` a complete 33-shot film (Ulugh Beg, the 1400s Orient) and `example-harrison/` a faster 38-shot film (John Harrison's sea clock, 1700s England, ships and sea): **read the `web/story.js` that is closer to your story before you write shots**, they are the best documentation.
- `references/story-formula.md` read before writing the script. `references/shots.md` camera and gag catalogue. `references/engine.md` every function you can call.

## Workflow

**1. Set up** (once per film)
```bash
node "<this skill folder>/kit/setup.mjs" "<new project folder>"        # add --example to start from the Ulugh Beg film, --example harrison for the sea clock film
```
It copies the kit, installs Playwright and runs `doctor`. Fix what `doctor` marks MISSING. For Python packages make a private environment inside the project (`python3 -m venv .venv`, then install `numpy pillow faster-whisper` with that environment's pip); the kit finds `.venv` by itself. Ask before installing system programs such as ffmpeg.

**2. Pick the story.** If the user gave no topic, offer five, each with: the hook sentence, the twist, and the object that explains it. Good topics have one person with one strange object or idea, people who laugh or betray, and a physical secret you can show in 3D. Check every fact in at least two sources and keep the links. Leave out what you cannot confirm. Invented dialogue is fine as an obvious joke; invented facts are not.

**3. Write the script** with `references/story-formula.md`: 200-260 words, one hero, a turn every 6-10 seconds, a last sentence that runs into the first. Save the plain words as `script.txt`. Show it to the user with the sources before spending voice credits.

**4. Get the voice** as `audio/voice.mp3`. In this order: a file the user recorded or made; a text-to-speech connector if one is available (ElevenLabs: an expressive model that follows tags such as `[deadpan]`, `[whispers]`, `[panicked shouting]`; tell the user the cost first); otherwise give the user the tagged script to paste into any voice tool. Fast delivery, about 3.3-3.7 words a second; if a take is slower, `python pace.py raw.mp3 audio/voice.mp3` (with the project's Python) shortens its pauses and speeds it up by at most 8%, before you time it. If a free voice service answers that it is busy, keep animating with estimated timings and try again later. Never clone a real person's voice without their consent. While you wait for the voice, `node short.mjs words` makes estimated timings so you can already animate.

**5. Backgrounds**: 6-11 plates, `web/bg_<name>.jpg`, 1080x1920. Use an image tool if there is one, or give the user the prompts. Prompt pattern: *Vertical 9:16 background plate for a 2D animated short, hand-painted storybook cartoon style with clean dark ink outlines and rich soft lighting. [place, time of day, 4-6 concrete details]. Empty flat floor in the lower third. No people, no text.* Keep the wording identical so they match. No image tool: two rooms on the 3D shelf (`cabinset`, `palaceset`) can be drawn once with `g3` in an empty shot, rendered with `node short.mjs frame` and saved as a plate. Missing plates are replaced by a plain stand-in, so drafting never waits. List them in `web/project.js`.

**6. Animate** in `web/story.js` (cast in `web/people.js`, 3D objects in `web/props.js`: take ready ones from the shelf with `G3.use('ship','sea')`, list in `kit/web/shelf.js`, and build the rest):
- `node short.mjs words audio/voice.mp3` lays the real timings over the script and prints every word it heard differently: check those places by ear or waveform and correct the time in `web/words.js`. Every shot starts with `shot('spoken words', transition, fn, punches)` and every action hangs on `cue('word')`, so a new take re-times the film by itself.
- 25-35 shots for 70-80 seconds. Nothing stays unchanged for more than 1.5 s: a cut, a punch-in, a new object, a new face or a camera move.
- Give each story beat its own light: warm hall, blue night, red dusk, green day.
- Build the story's key object as a real 3D prop with `G3.prop`, and give it one hero shot that goes inside it or travels through it.

**7. Look**: `node short.mjs stills` renders two moments of every shot into `stills.jpg`. Look at it, fix, repeat; use `--shots 4,7 --at .1,.3,.5,.7,.9` to study one shot, or `node short.mjs frame 40,95` for chosen frames. Check: faces above the captions (their height is `CAPY` in `web/project.js`, 1490 in new films), hands reach what they hold, no one cut off by a punch-in, nothing on top of a head, the joke readable without sound.

**8. Sound**: write `sounds.py` with the same cue words. A hit, whoosh, pop or chime on every cut and gag, quiet room tone under every scene, silence before the darkest line. Laughter, storms and crowds sound better as recordings: make or find a few seconds the user may use, save them as `audio/<name>.mp3` and place parts with `rec('name',from,to)`. No music unless the user wants it; then use a track they have rights to, 15-17 dB under the voice.

**9. Draft, then final**: `node short.mjs film --draft` (small, 30 fps) and send or open it for the user. After their notes: `node short.mjs film`. A laptop graphics chip takes minutes; without one the kit draws in several browsers at once (four need about 6 GB of memory; `--workers 2` uses less) and takes about 15-40 minutes; it can be resumed by running the same command with `--keep`. Run it in the background.

**10. Check and deliver** `out/film.mp4`. Read the check line: no frozen or black parts, about -14 to -15 LUFS, peak under -1 dBTP. Say what you could not judge (you cannot hear the sound or watch motion). Give the user a title, a description with sources and three hashtags.

## Rules
- Learn from other channels' structure, never take their footage, script, characters or shot order. Design your own cast.
- No living people as the butt of a joke, no sexual content, no gore: a death is a crown falling in the dark.
- Respect faith and nations: mock pride and stupidity, not a people or religion.
- Never upload or publish. The user does that. Remind them once to check their voice tool's commercial licence and the platform's rules on disclosing AI content.
