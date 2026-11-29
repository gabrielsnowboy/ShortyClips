<p align="center">
  <img src="logo.png" alt="ShortyClips logo" width="110">
</p>

<h1 align="center">ShortyClips</h1>

<p align="center">
  Turn any video into a vertical short with punchy, word-by-word captions — right in your browser.<br>
  Up to 60 seconds · exported at 1080×1920 · nothing is uploaded anywhere.
</p>

<p align="center">
  <a href="https://gabrielsnowboy.github.io/ShortyClips/"><b>▶ Open ShortyClips</b></a>
</p>

---

## What it does

ShortyClips takes a long recording — a stream VOD, a gameplay capture, a podcast clip — and turns a moment from it into a ready-to-post vertical short for YouTube Shorts, TikTok or Instagram Reels.

- **Pick your moment** – drag a clip of up to 60 seconds anywhere on a zoomable timeline, even in multi-hour videos.
- **Frame it** – choose from 13 layouts (facecam + gameplay, split in two, square + 4:3, full screen, two-cam, three and four rows…) and drag boxes on your video to decide what goes where.
- **Auto-captions** – a speech model runs on your own device, finds where people are talking and writes the words with per-word timing. Choose **Accurate** or **Fast**.
- **Fine-tune the timing** – a clip timeline with an audio waveform lets you scrub with sound, drag words, stretch them, and nudge the selected word by 0.1 s. Every word has its own start and end time, words never overlap, and times snap to tenths of a second.
- **Style it** – 12 colour presets, 6 bold caption fonts, 1–4 words on screen, size, height, ALL CAPS and pop-in animation, with a live preview.
- **Export** – 1080×1920 MP4 (H.264) or WebM at 30 or 60 fps. If one format doesn't work on your device, ShortyClips switches to the other automatically.
- **Sessions** – your work is saved automatically for each video and comes back when you load that video again. Save a session file to back it up or continue on another device.
- **Works on phones** – a mobile layout with the preview pinned on top, and it can be installed like an app.

## How to use it

1. **Open the app** and drop in a video (or tap *Choose video*).
2. **Clip** – drag the yellow clip on the timeline to your moment. Change its length with the *Length* box or the 15 / 30 / 45 / 60 s buttons.
3. **Layout** – pick a layout, then drag the pink (facecam) and yellow (gameplay) boxes over your video; pull the round corner to resize.
4. **Captions** – tap **Auto-caption clip**. The first run loads the speech model (about 100 MB for *Accurate*), after that it's cached.
5. **Check the timing** – on the **Clip timeline**, drag across the waveform to hear the audio, drag words to move them, and fix any misheard word in the list (press **Enter** to save). Tip: *Fit words to waveform* re-times the words to the speech.
6. **Caption style** – choose a colour preset and font.
7. **Export** – choose MP4 or WebM and 30 or 60 fps, tap **Export 1080p video**, keep the tab open while it records, then **Save video** (or **Share / Save to phone** on mobile).

### Sessions

ShortyClips saves your work every couple of seconds — clip position and length, layout and boxes, caption style and every word with its timing. Next time, load the same video and everything is restored (a message offers **Start fresh** if you'd rather not). Your recent sessions also appear on the start screen under *Continue where you left off*.

Open **Sessions** in the top bar to see all saved sessions, delete old ones, or use **Save session file** / **Open session file** to back up your work or move it to another browser or device. Sessions are stored in your browser, so the video itself is never copied — you'll just pick it again.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / pause the clip |
| `←` / `→` | Step 0.1 s (hold `Shift` for 1 s) |
| `Enter` / `Esc` | Save the word or time you're typing |

## Install it on your phone

ShortyClips is a Progressive Web App, so it can live on your home screen and open offline.

- **Android (Chrome):** open the site and tap **Install app** at the top (or Chrome menu → *Install app*).
- **iPhone / iPad (Safari):** tap the **Share** button, then **Add to Home Screen**.
- **Desktop (Chrome / Edge):** click the install icon in the address bar.

## Host your own copy on GitHub Pages

1. Upload **everything** in this folder to a GitHub repository — `index.html`, `manifest.webmanifest`, `sw.js`, the icons, `logo.png`, and the `lib` and `models` folders. Keep the folder structure as it is.
   - GitHub's web uploader accepts files up to 25 MB; every file here is under 20 MB, so drag them in a few batches (for example, `models/Xenova/whisper-base` on its own).
   - Or use **GitHub Desktop** / `git push` to upload everything at once.
2. In the repository, go to **Settings → Pages**, set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, and save.
3. After a minute your app is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

> The large speech-model files are stored as base64 text parts (`*.partN.b64.txt`) so they fit hosting file-size limits; the app joins them back together in the browser.

## Project structure

```
index.html              The whole app (HTML, CSS and JavaScript)
manifest.webmanifest    App name, colours and icons for installing
sw.js                   Service worker: offline support and caching
logo.png, icon-*.png    Logo and app icons
lib/                    Speech engine (Transformers.js + ONNX Runtime), MP4 muxer and audio-capture worklet
models/Xenova/          Whisper speech models: whisper-base (Accurate) and whisper-tiny (Fast)
```

## Browser support

| | Editing & captions | MP4 export | WebM export | Install |
| --- | :---: | :---: | :---: | :---: |
| Chrome / Edge (desktop & Android) | ✅ | ✅ | ✅ | ✅ |
| Safari (macOS & iOS) | ✅ | ✅ | — | ✅ (Add to Home Screen) |
| Firefox | ✅ | — | ✅ | — |

Export records in real time, so a 60-second short takes about a minute — keep the tab open and visible while it records. Very large videos (over 300 MB or 20 minutes) are fine: ShortyClips only reads the audio of the part you selected.

## Privacy

Everything happens on your device. Your videos, captions and exports never leave your browser — there is no server, account or upload. The only things downloaded are the app itself, its speech model, and the caption fonts from Google Fonts.

## Credits

ShortyClips is built with these open-source projects:

- [Whisper](https://github.com/openai/whisper) speech recognition models by OpenAI (MIT License), in the ONNX format published by [Xenova](https://huggingface.co/Xenova)
- [Transformers.js](https://github.com/huggingface/transformers.js) by Hugging Face (Apache License 2.0)
- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) by Microsoft (MIT License)
- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) by Vanilagy (MIT License)
- Caption fonts from [Google Fonts](https://fonts.google.com/) (SIL Open Font License): Luckiest Guy, Titan One, Anton, Bangers, Bebas Neue, Montserrat; interface font Outfit
