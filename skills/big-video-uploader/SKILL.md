---
name: big-video-uploader
description: Upload large local videos (hundreds of MB) from your computer to YouTube Studio, X and other web uploaders through a browser your agent controls, then schedule them. Use when Claude can't attach a video because it's too big, the file picker can't be clicked, or the site blocks the usual upload.
---

# Big Video Uploader

When an agent drives a browser it usually can't click the operating system's file picker, and it can't push a 90 MB video through its own messages. This skill gets around both: a tiny local server hands the file to the browser tab, and the page receives it as if you had dropped it in yourself. The file never leaves your machine until the site itself uploads it.

## How it works

1. `bridge.js` runs on your computer and serves one folder (your upload queue) on `http://127.0.0.1:7799` with the headers a browser needs (CORS and Private Network Access).
2. In the site's tab, the agent fetches the file from the bridge, wraps it in a `File`, and puts it into the site's own `<input type="file">` with a `DataTransfer`, then fires `change`. The site starts its normal upload.
3. Some sites (X, for example) block requests to localhost with their Content Security Policy. Then the agent opens the bridge in a second tab, reads the file there as base64, and copies it into the site's tab in pieces of about 140 KB, rebuilds the file and sets it on the input the same way.

## Setup (once)

```bash
cp -r big-video-uploader ~/.claude/skills/
UPLOAD_DIR=~/Videos/upload-queue node ~/.claude/skills/big-video-uploader/bridge.js
```
Leave it running. Put the videos you want to post in that folder. Check it at http://127.0.0.1:7799 (it lists the files).

## Workflow for the agent

1. **Check the file first.** Use ffprobe: length, size, fps, audio track. Fix what the platform will refuse before uploading:
   - X: max 60 fps and 1920x1200 or smaller. Re-encode a 1080x1920, 30 fps copy: `ffmpeg -i in.mp4 -vf "scale=1080:1920,fps=30" -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out.mp4`
   - YouTube Shorts: vertical, 3 minutes or less.
2. **Open the uploader in the controlled browser** (YouTube Studio: `/videos/upload?d=ud`, X: `/compose/post`).
3. **Hand the file over** with the snippet below. If `fetch` fails with "Failed to fetch", the site blocks localhost: use the chunked copy (step 3 of How it works).
4. **Fill the details** (title, description, audience question, tags), then **schedule** for the time you picked. Never leave a video as private or unlisted when the goal is to publish.
5. **Verify** in the site's own list (Studio content list, X scheduled posts) that the date and time stuck. If an edited schedule does not save on X, delete that scheduled post and create it again.

```js
// run inside the site's tab
const r = await fetch('http://127.0.0.1:7799/q/my-video.mp4');
const file = new File([await r.blob()], 'my-video.mp4', { type: 'video/mp4' });
const input = document.querySelector('input[type=file]');
const dt = new DataTransfer(); dt.items.add(file);
input.files = dt.files;
input.dispatchEvent(new Event('change', { bubbles: true }));
```

## Lessons from real uploads

- YouTube Studio accepts the direct fetch. X does not, so use the chunked copy there.
- X rejects 120 fps renders; always make a 30 fps copy for X.
- Contenteditable title boxes ignore "select all" shortcuts sometimes. Select the text with a DOM range, then type.
- YouTube links in descriptions stay plain text until the channel does a one-time phone verification.
- Only upload content you own or have the rights to.

## Safety

The bridge only listens on 127.0.0.1 and only serves files from the one folder you give it. Stop it when you don't need it.
