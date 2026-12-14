# BCourse

A study guide for boxing fundamentals, with a separate section for flip preparation. It brings explanations, coaching videos, and common mistakes into one place.

BCourse organizes 39 chapters around a learning sequence: stance and footwork first, then punches, defenses, combinations, and more involved movement. Each chapter includes a short explanation, selected video segments, specific things to watch for, and technical errors to avoid.

The interface and all chapter notes are available in **Brazilian Portuguese (PT-BR)** and **English (EN)**. Most coaching videos are in English; the language switch changes the site text, not the video audio.

## Study areas

- [Boxing](index.html): 39 chapters covering the boxing fundamentals.
- [Flips](mortais.html): a separate preparatory study guide with eight chapters, from body shapes and floor preparation to coach-guided front and back tuck branches.

Use the **Boxing / Flips** links below the logo to switch areas. Both pages support PT-BR and EN. The first six flip chapters cover shapes, tucked rocking, landings, jumps and rolls. The final two are alternative front/back branches, not a requirement to learn both. Rolls and aerial progressions need qualified instruction; the guide is not clearance to attempt a flip alone.

## Getting started

[Download the project](https://github.com/starlixdev/BCourse/archive/refs/heads/main.zip) and extract it, or clone the repository:

```sh
git clone https://github.com/starlixdev/BCourse.git
cd BCourse
```

The site is plain HTML, CSS, and JavaScript. There is no package installation or build step.

Serve the repository folder with a local static server. If you have Python 3 installed:

```sh
python -m http.server 5187 --bind 127.0.0.1
```

Open **http://127.0.0.1:5187** in your browser. Stop the server with `Ctrl+C`.

You can also open `index.html` directly to browse the chapters, but use a local server for embedded videos: YouTube may reject playback when the page does not provide [the required referrer information](https://developers.google.com/youtube/iframe_api_reference#onError).

## Using the guide

Start with the first chapter and use the sidebar or the previous/next controls to move through the material. On desktop, the sidebar can collapse into a narrow navigation rail.

Click the **PT-BR / EN** text button to the left of the logo to switch languages. In the collapsed sidebar, it sits below the logo. The button shows the current language, and your selection is saved in the browser. Switching keeps the current chapter and does not restart the video. Brazilian Portuguese is the default.

Each chapter follows the same structure:

- **Introduction** explains the movement and its purpose.
- **Chapter videos** provides coaching references with suggested segments.
- **Pay attention** gives short, observable technique cues.
- **Avoid these mistakes** describes specific mistakes that can occur during the movement.

Video links open at the selected starting time. The caption tells you which segment to study; playback does not automatically stop at its end. Some videos appear in several chapters because they teach more than one technique.

Watch one explanation first, then use the alternatives to clarify a detail or compare demonstrations.

## Learning sequence

| Part | Topics |
| --- | --- |
| Foundations | Warm-up, stance, guard, basic shadowboxing, forward/backward steps, lateral steps, and distance |
| Straight punches | Jab, catching the jab, head cover, rear straight, jab-cross, and double jab-cross |
| Moving and defending | Jab with footwork, parries, body blocks, slips, ducks, circling, and pivots |
| Curved punches | Lead and rear hooks, jab-cross-hook, rolls, and uppercuts |
| Body punching | Lead and rear versions of straight punches, hooks, and uppercuts |
| Practice | Guided shadowboxing, hand wraps, and heavy bag work |
| Further study | Pendulum movement, overhands, shovel hooks, slip-to-pivot sequences, and longer combinations |

Shadowboxing accompanies the earlier chapters using only movements already learned. Hand wraps and bag work are optional and can be introduced after straight punches with footwork; they do not require finishing every chapter.

## Editing the content

The flip page uses [`mortais-lessons.js`](mortais-lessons.js) and [`mortais.en.js`](mortais.en.js), with the same chapter schema as the boxing guide. It shares the layout, player and interface translations. Keep the `mortal-` prefix on flip chapter IDs to keep them distinct from boxing chapters. Saved chapter progress is counted for the active page without removing records from the other area.


The original Portuguese chapter content lives in [`lessons.js`](lessons.js). Each entry contains:

| Field | Purpose |
| --- | --- |
| `id` | Stable chapter identifier used in the URL |
| `title` | Chapter name in the heading and sidebar |
| `intro` | Short explanation of the technique |
| `videos` | Video objects with `title`, `src`, and an optional `caption` |
| `focus` | The “Pay attention” list |
| `mistakes` | The “Avoid these mistakes” list |
| `draft` | Whether to display the provisional-content notice |

Use a timestamped YouTube URL, such as `https://www.youtube.com/watch?v=VIDEO_ID&t=85s`, to select a starting point. Keep chapter IDs stable so existing links continue to work.

English chapter text is stored in [`lessons.en.js`](lessons.en.js), matched by the same IDs. That file also contains `englishVideoCaptions`, which maps the original captions to English. If you change a Portuguese caption, update its matching translation too. Shared interface labels and language selection logic live in [`i18n.js`](i18n.js). Both languages use the same video URLs and timestamps.

The remaining files are:

```text
index.html                 Boxing page
mortais.html               Flip preparation page
mortais-lessons.js         Portuguese flip chapters and video references
mortais.en.js              English flip chapters and captions
app.js                     Navigation and video players
i18n.js                    Interface translations and language helpers
lessons.js                 Portuguese chapters and shared video references
lessons.en.js              English chapters and video captions
style.css                  Site styles and sidebar
study.css                  Chapter layout
assets/logo.png            Site logo
assets/favicon-gloves.svg  Browser tab icon
```

The site can be served by a static host with the repository root as its publishing directory.

## Sources and limitations

Flip preparation references are linked on the flip page, including [USA Gymnastics safety guidance](https://members.usagym.org/pages/memclub/pdfs/safety_athletes.pdf), [Gymnastics Tools](https://members.gymnasticstools.com/learn/front-tuck) and [Head Over Heels](https://headoverheelsgymnastics.co.uk/teachers-resources/). The selection was checked through source text, video titles and descriptions; the videos have not been visually reviewed in full. Apparatus and assisted demonstrations are for study with a coach, not home setups to copy.


The learning sequence draws on the [Boxing Canada beginner coaching manual](https://boxingcanada.org/wp-content/uploads/2025/06/Instruction-Beginners-Reference-Manual-EN-2025.pdf) and the [England Boxing coaching handbook](https://www.englandboxing.org/wp-content/uploads/2026/02/EB_Boxing-Coaching-Handbook-Part-1_09_02_26.pdf). The chapter order is an editorial arrangement for this guide.

Coaching videos are embedded from their original YouTube channels, including FightCamp, Tony Jeffries, MyBoxingCoach, Precision Striking, and others credited alongside each video. Video files are not included in this repository. Playback requires an internet connection and depends on each video's availability and embedding settings; an original-video link is provided as an alternative. Fonts are loaded from Google Fonts.

Use the guide to study and review technique. A qualified coach should assess execution and introduce partner drills or contact training.

To report a broken video link or a site problem, [open an issue](https://github.com/starlixdev/BCourse/issues).
