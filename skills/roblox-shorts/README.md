# roblox-shorts, make Roblox-style animated Shorts with Claude Code (free, no AI video model)

A Claude skill that makes 20 to 30 s vertical **Roblox-style animation shorts** in the viral "family reacts" format (*"When Granny gives Lil Bro money"*, *"When Mom sees a cockroach"*). Everything is code: **three.js** avatars, rooms and props → headless Chrome → ffmpeg. **$0 per video**, no Sora/Veo/Kling credits.

**Includes:** an original blocky family (lil bro, lil sis, mom, dad, granny) with 20+ face expressions, a kitchen and a bedroom set, a caption overlay with burned-in title and speaker tags, a synthesized music + cartoon foley engine, loudness-normalized render scripts and 7 style reference sheets.

## Install
```bash
cp -r roblox-shorts ~/.claude/skills/
bash ~/.claude/skills/roblox-shorts/scripts/setup.sh   # Node 22+, Chrome, ffmpeg, Python venv
```
Ask Claude Code: *"Make a Roblox short: When Lil Bro gets an F."* It writes the script, builds the film, shows you a browser preview, and renders only after you approve.

## Requirements
macOS (Apple Silicon tested) or Linux with Chrome, Node.js 22+, ffmpeg, Python 3 (numpy, scipy, soundfile). Optional voices: free Google Gemini TTS key in the `GEMINI_API_KEY` environment variable (never commit it).

## Credits & license
MIT. three.js (MIT). Fonts: Fredoka, Lilita One, Montserrat (SIL Open Font License). Roblox is a trademark of Roblox Corporation; this project is not affiliated with or endorsed by Roblox. Keep the Roblox logo, Robux and real game logos out of your videos.
