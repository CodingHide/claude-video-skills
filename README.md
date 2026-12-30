<p align="center"><img src="assets/banner.png" alt="Steal This Skill: free Claude Code skills for AI video" width="100%"></p>

# Claude Video Skills: free AI skills for YouTube Shorts

I got tired of editing the same kind of Short by hand every day, so I taught Claude Code to do it. These are the skills that came out of that. They're free, they run on your own computer, and you can take them, change them and make them yours.

Each one is a plain `SKILL.md` folder. Drop it into Claude Code and just ask for what you want.

## What's inside

| Skill | You say | You get |
|---|---|---|
| [podcast-to-shorts](skills/podcast-to-shorts) | "Find the best 3 moments in my episode and make Shorts." | Vertical Shorts, TikToks and Reels with captions, text behind the speaker, music under the voice and a ready title and description |
| [roblox-shorts](skills/roblox-shorts) | "Make a Roblox short: When Mom sees a cockroach." | A 20 to 30 second Roblox style animated family short, built in three.js, with no paid video model |
| [big-video-uploader](skills/big-video-uploader) | "Upload my-short.mp4 to YouTube and X and schedule it for 8 AM." | Large local videos uploaded and scheduled through the browser Claude controls, even when the file is too big for chat or the site blocks the usual way |

Both work with Claude Code, Claude skills on claude.ai, and other agents that read `SKILL.md` (OpenCode, Codex). I run them on a Mac.

**Want to watch and fix the videos before rendering?** Use [TryCut](https://github.com/CodingHide/trycut), our free app for that.

## Install in one minute

```bash
git clone https://github.com/CodingHide/claude-video-skills.git
mkdir -p ~/.claude/skills
cp -r claude-video-skills/skills/* ~/.claude/skills/
```

Restart Claude Code and ask. You'll need Node.js 22 or newer, Python 3.10 or newer, ffmpeg and Google Chrome. Each skill's README lists anything extra.

## Why I built them this way

**Nobody gets cut off.** The podcast skill only cuts inside real pauses, then listens to the result again to make sure no word got clipped.

**You see it before it renders.** Every video opens as a short browser preview first. You approve it, then it renders. No wasted renders.

**A second pair of eyes.** A fresh reviewer agent checks the clip choice, the edit and the title before anything goes out.

**No two videos look the same.** Each Short gets a new caption style and new graphics, because copy and paste templates get less reach now.

**The voice wins.** Music always sits at least 15 dB under the voice, and every word stays inside the phone safe area.

## Questions people ask

**What is a Claude skill?**
A folder with a `SKILL.md` file that teaches Claude a workflow. Claude reads it when your request matches.

**Can Claude Code really edit video?**
Yes. It writes the edit as code (HTML, JavaScript and Python), shows you a preview and renders with ffmpeg.

**Does it cost anything?**
No. MIT license, runs locally, nothing to pay per video.

**Is clipping other people's podcasts okay?**
Only with permission or within fair use. Credit the show, keep clips short, add your own editing, and respect takedown requests.

## Help make them better

Found a bug, built a new caption style, made it work on Windows? Open an issue or a pull request. And if a skill saved you an afternoon, a star helps other creators find it.

## License

MIT. Roblox is a trademark of Roblox Corporation. This project isn't affiliated with or endorsed by Roblox, and the characters and rooms are original designs.
