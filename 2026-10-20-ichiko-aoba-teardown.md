# Editorial redesign: reference study and implementation

The final direction follows the latest supplied brief: Japanese editorial minimalism, warm paper, restrained green, readable academic content, and minimal motion. It replaces the earlier Persona-inspired visual treatment across the home, publications, and group pages.

## Method

Used the public [site-teardown workflow](https://github.com/roentek/claude_code_boilerplate_framework/blob/main/.claude/skills/site-teardown/SKILL.md) as a research guide: inspect the rendered site, read first-party HTML/CSS/JavaScript, separate evidence from interpretation, and adapt a small coherent set of principles. The skill was read as documentation; it was not installed or executed.

## Ichiko Aoba: evidence

The [reference homepage](https://ichikoaoba.com/) was inspected in the browser. Its first-party [stylesheet](https://ichikoaoba.com/wp-content/themes/ichiko-aoba/_/css/main.css?ver=1725355911) and [menu script](https://ichikoaoba.com/wp-content/themes/ichiko-aoba/_/js/burger-menu.js?ver=1701436623) were also read.

| Finding | Evidence |
| --- | --- |
| A quiet, image-led opening with the name centered above it | Observed in the rendered homepage |
| Cormorant Garamond, weight 300, with an italic variant | Confirmed by the font declarations and linked font stylesheet |
| Warm gray `#e5e3df`, light `#f9f9f9`, ink `#333`, muted `#706e6e` | Confirmed in the stylesheet |
| Pink `#cc837a` and blue `#79a2ac` accents | Confirmed in the stylesheet; not adopted for this project |
| Main measure of 70rem, wide measure of 84rem, base spacing of 1.5rem | Confirmed in the stylesheet |
| Small entrance movement and a fading, vertically shifting menu | Confirmed in CSS; the live menu animation was not successfully observed |
| Custom WordPress theme and a small menu web component | Confirmed in public source |

No evidence established a need for GSAP, WebGL, or a parallax framework. The visual interpretation is that typography, image scale, and negative space do most of the work. That interpretation informed the redesign; it is not a claim about the original designer's intentions.

## Other references

- [SUN SURF](https://www.sunsurf.jp/): studied the organization of brand narrative, dated news, categories, and catalog content. Adaptation: distinguish an introductory narrative from an orderly academic archive.
- [MUUUUU typography collection](https://muuuuu.org/category/taglist/typo): used to select relevant examples, rather than copy the gallery layout.
- [KOUGEI-HUB](https://kougei-dousoukai.jp/), via its [MUUUUU entry](https://muuuuu.org/industry/school/24901.html): studied the editorial organization of a school/alumni publication, dated updates, and numbered profiles.
- [Re Loop](https://re-loop.jp/), via its [MUUUUU entry](https://muuuuu.org/industry/building/23637.html): a secondary reference for a restrained relationship between images and text.

These additional sites were reviewed through page content and gallery descriptions. Exact font metrics or interaction behavior were not independently verified for them.

## Adapted design system

The implementation retains the existing static HTML/CSS/JavaScript structure and academic content.

- Warm paper `#F5F3ED`, charcoal green `#252B26`, muted text `#5D665F`, sage accents.
- A 1120px outer measure, with approximately 660px reading columns.
- Locally hosted Cormorant Garamond 300 for English headings; native sans-serif fonts for body copy and metadata.
- An asymmetrical opening spread using the existing portrait.
- Section numbers, modest metadata columns, fine rules, and flat publication lists.
- Shared typography and spacing for `index.html`, `publications.html`, and `group.html`.
- Small hover and menu-opacity transitions; no scroll reveals, parallax, or continuous animations.
- Keyboard focus indicators, Escape-to-close navigation, hidden closed-menu links, responsive layouts, and a reduced-motion override.

The normal and italic Latin font files are bundled under their SIL Open Font License in `assets/fonts/CormorantGaramond-OFL.txt`. No reference artwork, photography, or proprietary assets were copied.

## Implementation map

| File | Responsibility |
| --- | --- |
| `editorial.css` | Shared palette, typography, layout, responsive rules, print and reduced-motion styles |
| `index.html` | Theme hookup, font preload, section numbers, corrected descriptive photo alt text |
| `publications.html`, `group.html` | Shared theme hookup and font preload |
| `script.js` | Simple accessible navigation and existing email behavior |
| `assets/favicon.svg` | Minimal warm-paper monogram |
| `assets/fonts/` | Self-hosted heading fonts and their license |

The previous `persona.css` file is retained but is no longer loaded by these pages. Existing base styles remain in place.

## Verification

- Compared all three HTML pages with the pre-redesign backup: no original links removed. Body-text changes are limited to removing the decorative “ZS” badge and adding five section numbers.
- Checked local resource paths, anchor targets, and duplicate IDs: no failures.
- JavaScript syntax checks and `git diff --check` passed.
- Browser checks covered the homepage at 320, 390, 768, and 1280px; publications at 320 and 1280px; group at 320, 390, and 1280px.
- No horizontal overflow or broken images in those checks. Group member rendering remained functional.
- Verified mobile menu opening, Escape closing with focus restored, and automatic closing after a section link is followed.
- No CSS animations detected in the checked pages; no browser warning/error logs were recorded during the final route checks.
- Main, secondary, and small-text tokens exceed 4.5:1 contrast on both paper backgrounds. The least-contrasting small-text pair is approximately 4.74:1.

All changes are local. This redesign does not publish the site or change its hosting.
