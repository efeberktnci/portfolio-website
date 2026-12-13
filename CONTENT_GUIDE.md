# Content guide

Everything on the site comes from files in `src/content/`. You never edit components to publish. Add a file, and it automatically appears in its archive, the filters, full-text search, tag pages, related-content lists, the RSS feed, the sitemap, the homepage statistics and (for machines, projects, research and certifications) the Journey timeline.

## The 60-second workflow

```powershell
npm run new:writeup      # answer the questions → creates src/content/writeups/<slug>.md (draft)
npm run dev              # write, preview at http://localhost:4321
# set draft: false in the file when it's ready
npm run publish          # validates, scans for secrets, builds, asks, then pushes → Cloudflare deploys
```

Generators: `new:machine`, `new:writeup`, `new:project`, `new:note`, `new:research`, `new:media`, `new:journey`, `new:cert`. They never overwrite a file. Every new entry starts as `draft: true`.

## Visibility rules

| Flag | `npm run dev` | Production build | Search index |
| --- | --- | --- | --- |
| `draft: true` | shown, marked **draft** | **excluded** | excluded |
| `demo: true` | shown, marked **demo** | excluded unless `SHOW_DEMO=true` | excluded |
| neither | shown | shown | indexed |

Two extra safety rules are enforced in code:

1. A writeup whose machine has `machineState: active` is **never rendered**, even if it isn't a draft, and `npm run publish` refuses to continue.
2. If a writeup's machine is hidden (draft/demo), the writeup is hidden too.

### Removing the demo content

Demo entries are the files with `demo: true` — currently everything in `src/content/` plus `src/assets/demo/`. Delete them once you have real entries (or keep them; they never reach production). `npm run validate` lists how many remain.

## Content types

All fields are validated by `src/content.config.ts`. A typo fails the build with a message naming the file and field.

### Machines — `src/content/machines/<slug>.md`

| Field | Notes |
| --- | --- |
| `name` | Display name |
| `platform` | `hackthebox` · `tryhackme` · `vulnhub` · `lab` · `other` |
| `os` | `linux` · `windows` · `freebsd` · `other` |
| `difficulty` | `easy` · `medium` · `hard` · `insane` |
| `machineState` | `active` · `retired` · `n/a` (private lab). **Active = no writeup, ever.** |
| `status` | `completed` · `in-progress` · `abandoned` |
| `completed` | Date; required when `status: completed` |
| `userOwned`, `rootOwned` | Booleans (root = Administrator on Windows) |
| `summary` | ≤ 240 chars, shown on cards and link previews. No spoilers for active boxes. |
| `techniques`, `tools`, `tags` | Lists. `tags` drive filters, related content and About-page evidence. |
| `officialUrl` | Link to the platform page |
| `artwork` | Optional image path relative to the file; otherwise a unique procedural plate is drawn |
| `featured` | Reserved for highlighting |

The body is your **personal learning notes** (shown on the machine page). The writeup link, related media and similar machines are found automatically.

### Writeups — `src/content/writeups/<slug>.md`

`title`, `description` (≤ 260), `machine` (slug of a machine, optional), `pubDate`, `updatedDate`, `cover`/`coverAlt`, `references` (list of `{title, url}`), `tags`, `featured` (appears in "Selected work").

The template follows the recommended structure: Overview → Reconnaissance → Enumeration → Vulnerability analysis → Initial access → Privilege escalation → Lessons learned → Defensive recommendations → References. `##` and `###` headings build the table of contents.

### Projects — `src/content/projects/<slug>.md`

`title`, `description`, `category` (`security-tool`, `automation`, `networking`, `monitoring`, `web`, `open-source`, `experiment`, `software`), `status`, `pubDate`, `updatedDate`, `stack`, `repo`, `live`, `video`, `release {version, date, url}`, `cover`, `screenshots [{src, alt, caption}]`, `order` (lower = earlier), `featured`, `tags`.

The body is the case study: Problem, Objectives, Architecture, Key features, Implementation details, Challenges, Lessons learned.

### Notes — `src/content/notes/<category>/<slug>.md`

The **folder is the category** (`linux`, `windows`, `networking`, `active-directory`, `web`, `enumeration`, `privesc`, `tooling`, `python`, `bash`, `powershell`, `forensics`, `soc`, `monitoring` have nice labels; any other folder name works too). Sub-folders create nested groups: `notes/web/injection/ssti.md`.

`title`, `description`, `pubDate`, `updatedDate`, `tags`, `related` (list of other note ids such as `linux/suid-binaries` — explicit cross-references shown first under "Related").

### Research — `src/content/research/<slug>.md`

`title`, `description` (abstract), `kind` (`vulnerability-research`, `experiment`, `tool-comparison`, `defensive-analysis`, `deep-dive`, `disclosure`), `pubDate`, `updatedDate`, `references`, `attachments` (`{label, href}` pointing at files you place in `public/files/…`), `cover`, `featured`, `tags`.

> Publish a `disclosure` only after the vendor has fixed the issue **and** you are authorized to publish.

### Media — `src/content/media/<slug>.md`

`title`, `description`, `kind` (`timelapse`, `completion`, `demo`, `showcase`, `clip`), `orientation` (`landscape` 16:9 or `portrait` 9:16), `duration` (`m:ss`), `pubDate`, `thumbnail`, `machine`, `writeup`, `youtubeId` (11-char id; embedded via youtube-nocookie **only after the visitor clicks play**), `links {youtube, instagram, linkedin}`.

Host videos on YouTube / Instagram / LinkedIn. Only store a small thumbnail (< 300 KB) in the repo — Cloudflare Pages has a 25 MiB per-file limit and is not a video host. Use licensed or royalty-free music only.

### Journey & certifications — YAML

`src/content/journey/*.yaml`: `title`, `date`, `kind`, `description`, `url`. Machines you own, projects, research and earned certifications are added to the timeline automatically — only add manual milestones (courses, education, personal milestones).

`src/content/certifications/*.yaml`: `name`, `issuer`, `status` (`earned`, `in-progress`, `planned`), `date`, `credentialUrl`. **Only list real certifications.**

## Markdown features

````markdown
## Section heading            ← goes into the table of contents

```console                    ← "Terminal" frame; Copy copies only the $ commands
$ nmap -sC -sV 10.10.10.10
```

```python                     ← highlighted, Copy button, scrolls horizontally inside its box
print("hi")
```

> [!NOTE]                     ← callouts: NOTE, TIP, IMPORTANT, WARNING, CAUTION, DEFENSE
> Text. Optional custom title: > [!TIP] Faster enumeration

<details>
<summary>Long output</summary>

```text
...
```

</details>

![Alt text](./images/shot.png "Caption becomes a figure caption; image is zoomable")

```mermaid                    ← diagrams, rendered lazily on scroll
flowchart LR
  A --> B
```

| Tables | scroll | inside |
| --- | --- | --- |

Footnotes[^1] are supported.  [^1]: Like this.
````

Use `.mdx` instead of `.md` if you ever need components inside content.

### Images

Put images next to the content file (e.g. `src/content/writeups/images/halcyon-01.png`) and reference them relatively. Astro converts them to responsive WebP at build time. Always write meaningful alt text. Strip EXIF/location data from photos before adding them.

## Before you publish — the checklist

`npm run publish` enforces most of this, but read it once:

- [ ] Platform disclosure rules allow it (Hack The Box: retired machines only; no active machines, Seasons or Pro Labs content).
- [ ] No flags, password hashes, valid credentials, session tokens or API keys. Redact as `<redacted>`.
- [ ] No real client data, internal hostnames or IP addresses outside the lab.
- [ ] Screenshots don't show your desktop, browser tabs, VPN details or email.
- [ ] Music in videos is licensed.
- [ ] A defensive-recommendations section exists (the validator warns if not).

## Social posts

After a build, every machine, writeup, project, research article and note has:

- an Open Graph card at `/og/<collection>/<id>.png` (used automatically by LinkedIn, X, Slack, Discord…), and
- a portrait 1080×1350 card at `/social/<collection>/<id>.png` for Instagram / LinkedIn image posts.

`npm run social -- writeups/<id>` prints caption templates (machine completion, new writeup, timelapse, project release, note) and the image paths.

## Optional: a visual editor

Everything is plain files, so any Git-based editor works without a backend. If you ever want a web UI, [Decap CMS](https://decapcms.org) or [Pages CMS](https://pagescms.org) can edit these collections through GitHub. Neither is installed, to keep the site free of admin endpoints; add one only if you need it.
