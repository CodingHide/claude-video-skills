# big-video-uploader: let Claude upload big videos to YouTube and X

Ever asked Claude to upload and schedule your video, and it got stuck because the file was too big or it couldn't click the file picker? This skill fixes that. A tiny local bridge hands the video straight to the browser tab Claude controls, so YouTube Studio or X uploads it like you dropped it in yourself. Your file stays on your computer until the site uploads it.

Works with Claude Code, the Claude desktop app's browser and other agents that drive a browser. Tested with 90 MB 4K Shorts on YouTube Studio and X.

## Install
```bash
cp -r big-video-uploader ~/.claude/skills/
UPLOAD_DIR=~/Videos/upload-queue node ~/.claude/skills/big-video-uploader/bridge.js
```
Drop videos into that folder, then ask: *"Upload upload-queue/my-short.mp4 to YouTube and X and schedule it for 8 AM tomorrow."*

## What it handles
- Big files (hundreds of MB) without sending them through the chat
- Sites that block localhost (X) with a chunked copy inside the browser
- X's 60 fps limit (makes a 30 fps copy first)
- Scheduling, then checking the schedule really saved

MIT license. Only upload videos you own or have rights to.
