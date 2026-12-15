# podcast-to-shorts, Claude skill to clip podcasts into YouTube Shorts

Turn a long podcast or interview into vertical **YouTube Shorts, TikToks and Instagram Reels** with Claude Code. Claude acts as a social media manager + video editor with four review gates, so clips keep their meaning, hooks land in 2 seconds and speakers are never cut mid-sentence.

**What you get:** cold-open hooks, text behind the speaker, ≤5-word captions with a highlighted key word, face-tracked 9:16 crop, short motion-graphic pops, real sound effects, music ducked ≥15 dB under the voice, a title/description/tags listing.

## Install
```bash
cp -r podcast-to-shorts ~/.claude/skills/
```
Then ask Claude Code: *"Find the best 3 moments in ~/Downloads/episode.mp4 and make Shorts."*

## Requirements
ffmpeg, Python 3.10+ (opencv-python, mediapipe, numpy, scipy), an offline ASR (sherpa-onnx or whisper), Node 22+ and Chrome/Playwright for rendering. Optional: [VideoHub](https://github.com/TensaikunYT/Videohub) to preview and render.

This skill is a method (instructions), not a fixed script: Claude writes the code for each Short, so every video looks different.

## Fair use
Get permission or keep clips short and transformative, always credit the source, and respect takedowns.
