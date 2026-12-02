---
version: "DESIGN.md Pro"
name: Midjourney Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Midjourney. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Midjourney's design language — a two-faced system: a midnight-indigo landing page set in JetBrains Mono under a warped ASCII-art wordmark, with color-coded glass pill buttons, and a near-white app shell in DM Sans where a single vermilion splash marks the active route, the sign-up action and every link."

colors:
  primary: "#f2330d"
  primary-tint: "#feebe7"
  primary-wash: "#fbecea"
  canvas: "#06051d"
  surface-tray: "#314062"
  pill-sky: "#0f1c36"
  pill-plum: "#281730"
  pill-wine: "#2d0e36"
  glass-emerald: "#041424"
  glass-amber: "#1b101a"
  glass-ember: "#1d0c1a"
  glass-rose: "#210622"
  hairline: "#232438"
  ink: "#ffffff"
  ink-muted: "#cad5e2"
  ink-footer: "#a7afbb"
  link: "#63b3ed"
  label-mint: "#ecfdf5"
  label-cream: "#fefce8"
  label-blush: "#fff1f2"
  label-peach: "#fff7ed"
  app-canvas: "#fcfcfd"
  app-input: "#fcfcfc"
  app-surface: "#f1f2f4"
  app-skeleton: "#ebecef"
  app-hairline: "#e3e4e8"
  app-divider: "#e5e7eb"
  app-ink: "#2e3038"
  app-ink-strong: "#101828"
  app-body: "#364153"
  app-ink-soft: "#454954"
  app-secondary: "#73798c"
  tag-green: "#218a16"
  accent-violet: "#7f22fe"
  accent-blue: "#3182ce"
  accent-green: "#009966"
  accent-amber: "#f0b100"

typography:
  section-heading:
    fontFamily: JetBrains Mono
    fontSize: 30px
    fontWeight: 400
    lineHeight: 37.5px
    letterSpacing: 0
  body-mono:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0
  caption-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22.75px
    letterSpacing: 0
  code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20.57px
    letterSpacing: 0
  button:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  page-title:
    fontFamily: DM Sans
    fontSize: 48px
    fontWeight: 800
    lineHeight: 72px
    letterSpacing: 0
  post-title:
    fontFamily: DM Sans
    fontSize: 30px
    fontWeight: 600
    lineHeight: 45px
    letterSpacing: 0
  post-heading:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0
  wordmark:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 27px
    letterSpacing: 0.45px
  feed-heading:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  post-body:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  nav-item:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0
  menu-item:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 21px
    letterSpacing: 0
  section-label:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0
  tag:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.3px

rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 48px
  section: 64px

components:
  button-tray-signup:
    backgroundColor: "{colors.pill-sky}"
    textColor: "{colors.label-mint}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-tray-login:
    backgroundColor: "{colors.pill-plum}"
    textColor: "{colors.label-cream}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-tray-explore:
    backgroundColor: "{colors.pill-wine}"
    textColor: "{colors.label-blush}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-glass-signup:
    backgroundColor: "{colors.glass-emerald}"
    textColor: "{colors.label-mint}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-glass-login:
    backgroundColor: "{colors.glass-amber}"
    textColor: "{colors.label-cream}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-glass-docs:
    backgroundColor: "{colors.glass-ember}"
    textColor: "{colors.label-peach}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-glass-explore:
    backgroundColor: "{colors.glass-rose}"
    textColor: "{colors.label-blush}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 20px
    height: 42px
  button-language:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.full}"
    size: 40px
  button-sidebar-signup:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    typography: "{typography.nav-item}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 40px
  button-sidebar-login:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink-soft}"
    typography: "{typography.nav-item}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 40px
  hero-tray:
    backgroundColor: "{colors.surface-tray}"
    rounded: "{rounded.full}"
    padding: 12px 14px
    height: 68px
  ascii-hero:
    backgroundColor: "{colors.canvas}"
  content-section:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-mono}"
    width: 768px
  section-heading-row:
    textColor: "{colors.ink}"
    typography: "{typography.section-heading}"
  project-tile:
    rounded: "{rounded.lg}"
    size: 196px
  feed-tile:
    backgroundColor: "{colors.app-skeleton}"
    rounded: "{rounded.xs}"
    width: 296px
  update-post:
    textColor: "{colors.app-body}"
    typography: "{typography.post-body}"
    padding: 0px 0px 64px
  post-title:
    textColor: "{colors.app-ink}"
    typography: "{typography.post-title}"
  post-subheading:
    textColor: "{colors.app-ink-strong}"
    typography: "{typography.post-heading}"
  code-chip:
    backgroundColor: "{colors.app-surface}"
    textColor: "{colors.app-ink-strong}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: 2px 6px
  language-menu:
    backgroundColor: "{colors.app-canvas}"
    rounded: "{rounded.md}"
    padding: 4px
    width: 223px
  language-menu-item:
    textColor: "{colors.app-ink}"
    typography: "{typography.menu-item}"
    rounded: "{rounded.sm}"
    padding: 6px 8px
    height: 35px
  prompt-bar:
    backgroundColor: "{colors.app-input}"
    textColor: "{colors.app-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    height: 54px
  prompt-attach-button:
    rounded: "{rounded.md}"
    padding: 6px 8px
    size: 40px
  header-glass:
    padding: 16px 80px 16px 48px
    height: 74px
  sidebar-nav:
    backgroundColor: "{colors.app-canvas}"
    width: 160px
  sidebar-wordmark:
    textColor: "{colors.app-ink}"
    typography: "{typography.wordmark}"
  sidebar-nav-item:
    backgroundColor: "{colors.app-canvas}"
    textColor: "{colors.app-ink}"
    typography: "{typography.nav-item}"
    rounded: "{rounded.full}"
    padding: 7px 12px
    height: 38px
  sidebar-nav-item-active:
    backgroundColor: "{colors.primary-wash}"
    textColor: "{colors.primary}"
    typography: "{typography.nav-item}"
    rounded: "{rounded.full}"
    padding: 7px 12px
    height: 38px
  sidebar-section-label:
    textColor: "{colors.app-secondary}"
    typography: "{typography.section-label}"
  sidebar-utility-link:
    textColor: "{colors.app-ink-soft}"
    typography: "{typography.nav-item}"
    height: 24px
  feed-sort-trigger:
    textColor: "{colors.app-ink}"
    typography: "{typography.feed-heading}"
  segment-active:
    backgroundColor: "{colors.primary-wash}"
    textColor: "{colors.primary}"
    typography: "{typography.feed-heading}"
    rounded: "{rounded.full}"
    padding: 6px 12px
    height: 33px
  segment-inactive:
    backgroundColor: "{colors.app-canvas}"
    textColor: "{colors.app-secondary}"
    typography: "{typography.feed-heading}"
    rounded: "{rounded.full}"
    padding: 6px 12px
    height: 33px
  filter-tab-active:
    textColor: "{colors.app-ink}"
    typography: "{typography.menu-item}"
  filter-tab-inactive:
    textColor: "{colors.app-ink}"
    typography: "{typography.menu-item}"
  footer-links:
    textColor: "{colors.ink-footer}"
    typography: "{typography.caption-mono}"
  link-inline-sky:
    textColor: "{colors.link}"
    typography: "{typography.body-mono}"
  link-inline-splash:
    textColor: "{colors.primary}"
    typography: "{typography.menu-item}"
  page-title:
    textColor: "{colors.app-ink}"
    typography: "{typography.page-title}"
  tag-new:
    textColor: "{colors.primary}"
    typography: "{typography.tag}"
  tag-announcement:
    textColor: "{colors.tag-green}"
    typography: "{typography.tag}"
    rounded: "{rounded.full}"
    padding: 4px 12px 4px 0px
  timeline-rail:
    backgroundColor: "{colors.app-divider}"
    width: 1px
---

## Overview

Midjourney presents two faces under one roof. The landing page at midjourney.com is a single midnight-indigo sheet (`{colors.canvas}`) set almost entirely in JetBrains Mono: a warped, scan-lined ASCII-art field spells the wordmark across the top, a frosted tray of three pill buttons sits below it, and the rest reads like a terminal manifesto, with About, Projects, Careers and Contact as headed paragraphs in a 768px column. There is no marketing grid, no testimonial wall and no pricing table. The only imagery is a four-by-two grid of blue stippled illustrations under Projects.

The public app shell (Explore, Updates) flips polarity. It is a near-white (`{colors.app-canvas}`) layout in DM Sans with a 160px left sidebar, a full-width prompt bar, and a dense masonry of user images separated by 2px gutters. Here color is almost absent: grey ink, grey icons, grey skeleton tiles, and a single vermilion "splash" (`{colors.primary}`) on the active route, the "Images" segment, the sidebar "Sign up" action and every inline link.

What ties the two together is the pill: every action on both faces is a `{rounded.full}` capsule, and color is used to code actions rather than to decorate. On the dark page, each action owns a hue (emerald for Sign up, amber for Log in, rose for Explore, orange for Documentation) carried by its icon and a faint tint in its fill. In the app, the single splash plays that role.

**Key Characteristics:**
- Dark landing in `{colors.canvas}` with JetBrains Mono body copy; light app shell in `{colors.app-canvas}` with DM Sans.
- Every action is a `{rounded.full}` pill; no square buttons anywhere.
- Color-coded actions: each landing pill pairs a dark tinted fill with a matching bright icon and a pale tinted label.
- A frosted glass header (backdrop blur 12px) fades in once the hero scrolls away.
- One accent in the app, `{colors.primary}`, always paired with the pale `{colors.primary-wash}` or `{colors.primary-tint}` fill.
- User images and model illustrations carry all the saturated color; chrome stays grey or indigo.

## Colors

### Brand & Accent
- **Splash Vermilion** (`{colors.primary}` — #f2330d): active sidebar label, "Images" segment label, sidebar "Sign up" label, Updates links and the "New" tag.
- **Splash Tint** (`{colors.primary-tint}` — #feebe7): fill of the sidebar "Sign up" pill.
- **Splash Wash** (`{colors.primary-wash}` — #fbecea): fill of the active sidebar route and the active segment.
- **Link Sky** (`{colors.link}` — #63b3ed): underlined links in the landing copy ("community-funded research", "Discord").
- **Violet Icon** (`{colors.accent-violet}` — #7f22fe): the info glyph beside "About".
- **Blue Icon** (`{colors.accent-blue}` — #3182ce): the cog beside "Projects".
- **Green Icon** (`{colors.accent-green}` — #009966): the person glyph beside "Careers".
- **Amber Icon** (`{colors.accent-amber}` — #f0b100): the envelope beside "Contact" and the "Log in" icons.
- **Announcement Green** (`{colors.tag-green}` — #218a16): the bell and label of the "Announcement" tag on Updates.

### Surface
- **Midnight Canvas** (`{colors.canvas}` — #06051d): the landing page background and the language button.
- **Tray Slate** (`{colors.surface-tray}` — #314062): the capsule tray around the hero buttons.
- **Pill Sky** (`{colors.pill-sky}` — #0f1c36): hero "Sign up" fill.
- **Pill Plum** (`{colors.pill-plum}` — #281730): hero "Log in" fill.
- **Pill Wine** (`{colors.pill-wine}` — #2d0e36): hero "Explore" fill.
- **Glass Emerald** (`{colors.glass-emerald}` — #041424): header "Sign up" glass fill over the canvas.
- **Glass Amber** (`{colors.glass-amber}` — #1b101a): header "Log in" glass fill.
- **Glass Ember** (`{colors.glass-ember}` — #1d0c1a): header "Documentation" glass fill.
- **Glass Rose** (`{colors.glass-rose}` — #210622): header "Explore" glass fill.
- **Night Hairline** (`{colors.hairline}` — #232438): 1px outline on every landing pill, the tray and the project tiles.
- **App Canvas** (`{colors.app-canvas}` — #fcfcfd): app shell background, sidebar, inactive pills and the language menu.
- **App Input** (`{colors.app-input}` — #fcfcfc): the prompt bar fill.
- **App Surface** (`{colors.app-surface}` — #f1f2f4): sidebar "Log in" pill and code chips.
- **Skeleton** (`{colors.app-skeleton}` — #ebecef): feed tiles before their image loads.
- **App Hairline** (`{colors.app-hairline}` — #e3e4e8): prompt bar outline.
- **App Divider** (`{colors.app-divider}` — #e5e7eb): Updates timeline rail, code chip outline and the language menu border.

### Text
- **Ink** (`{colors.ink}` — #ffffff): landing section headings.
- **Ink Muted** (`{colors.ink-muted}` — #cad5e2): landing body paragraphs.
- **Footer Ink** (`{colors.ink-footer}` — #a7afbb): "Terms of Service", "Privacy Policy", "Privacy settings".
- **Mint Label** (`{colors.label-mint}` — #ecfdf5): "Sign up" pill labels on the landing.
- **Cream Label** (`{colors.label-cream}` — #fefce8): "Log in" pill labels on the landing.
- **Blush Label** (`{colors.label-blush}` — #fff1f2): "Explore" pill labels on the landing.
- **Peach Label** (`{colors.label-peach}` — #fff7ed): the "Documentation" pill label.
- **App Ink** (`{colors.app-ink}` — #2e3038): app nav labels, "Top month", "Latest updates", post titles.
- **App Ink Strong** (`{colors.app-ink-strong}` — #101828): post sub-headings, bold runs and code text.
- **App Body** (`{colors.app-body}` — #364153): Updates post paragraphs and list items.
- **App Ink Soft** (`{colors.app-ink-soft}` — #454954): "Help", "Updates", "Light mode" and the sidebar "Log in" label.
- **App Secondary** (`{colors.app-secondary}` — #73798c): "AESTHETICS" / "COMMUNITY" labels and the inactive "Videos" segment.

## Typography

### Font Family
Two Google-hosted families split by surface. **JetBrains Mono** (400) sets the entire landing page: headings, paragraphs and footer links. **DM Sans** (400–800) sets every button label on the landing and the whole app shell. Code chips on Updates return to JetBrains Mono.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `page-title` | 48px | 800 | 72px | 0 | "Latest updates" |
| `section-heading` | 30px | 400 | 37.5px | 0 | "About", "Projects", "Careers", "Contact" |
| `post-title` | 30px | 600 | 45px | 0 | "Niji 8!" post titles |
| `post-heading` | 20px | 700 | 28px | 0 | Sub-headings inside posts |
| `wordmark` | 18px | 500 | 27px | 0.45px | "Midjourney" in the sidebar |
| `body-mono` | 16px | 400 | 26px | 0 | Landing paragraphs and links |
| `button` | 16px | 500 | 24px | 0 | Every landing pill label |
| `feed-heading` | 16px | 500 | 24px | 0 | "Top month", segment labels |
| `caption-mono` | 14px | 400 | 22.75px | 0 | Footer links |
| `post-body` | 14px | 400 | 24px | 0 | Updates paragraphs |
| `nav-item` | 14px | 600 | 21px | 0 | Sidebar routes and sidebar buttons |
| `menu-item` | 14px | 500 | 21px | 0 | Language menu, "All / Announcements / Changelog" |
| `tag` | 12px | 400 | 18px | 0.3px | "Announcement" tag |
| `section-label` | 12px | 700 | 18px | 0 | "AESTHETICS", "COMMUNITY" (uppercase) |
| `code` | 12px | 400 | 20.57px | 0 | Inline code chips |

### Principles
Monospace is a statement on the landing, not a code signal: the whole page reads as a typed letter, with headings at the same 400 weight as the body and set apart only by size and white ink. The app shell does the opposite, carrying hierarchy through weight (600 nav, 800 page title) in a soft geometric sans. Letter spacing stays at 0 except the sidebar wordmark and tags.

## Layout

### Spacing System
A 4px Tailwind scale. Pills use 8px 20px (`{spacing.sm}` by `{spacing.xl}`); the hero tray pads 12px 14px; sidebar routes 7px 12px; segments 6px 12px; code chips 2px 6px. The landing header sits at 16px top and bottom with 48px left inset (`{spacing.xxl}`); Updates posts end with 64px (`{spacing.section}`) of bottom padding.

### Grid & Container
The landing holds one 768px text column centred on a 1440px canvas, with section icons hanging 40px to its left. The project illustrations form a 4 x 2 grid of 196px squares with 16px gaps. The app shell is a 160px sidebar plus a fluid main area: the Explore masonry runs four 296px columns with 2px gutters, and Updates pairs a 244px date column with a 608px post column.

### Whitespace Philosophy
The landing is sparse: one blank 26px line between paragraphs and roughly 95px from a section's last line to the next heading, so each section reads as its own screen. The app is dense: images touch at 2px, and whitespace exists only around the prompt bar and sidebar.

### Responsive Strategy

#### Breakpoints

| Name | Width | Change |
|---|---|---|
| Mobile | < 768px | Section headings drop to 24px; feed sort row hidden |
| md | ≥ 768px | Headings at 30px; header right padding grows to 80px; sort row shown |

#### Touch Targets
Landing pills are 42px tall and the language button is 40px square. Sidebar routes are 38px and the sidebar account pills 40px; segment pills are the smallest at 33px.

#### Collapsing Strategy
The 768px landing column narrows with the viewport. The hero tray keeps its three pills in one row. In the app the "Top month" row is hidden below md while the prompt bar and sidebar keep their order.

#### Image Behavior
Project illustrations are square `object-cover` fills clipped by `{rounded.lg}`. Feed images are CSS backgrounds sized to cover, with grey skeleton fills while they load.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat | Landing copy, app canvas, feed tiles |
| 1 | 1px `{colors.hairline}` outline | Landing pills, hero tray, project tiles |
| 2 | Translucent fill + backdrop blur 12px | Glass header and its pills |
| 3 | 1px `{colors.app-divider}` border + faint shadow | Language menu, prompt bar |

### Decorative Depth
The ASCII hero is the only dimensional effect: rows of blue mono glyphs on horizontal scan lines, bowed into a lens shape so the band looks like a curved CRT screen. Feed tiles gain a soft bottom gradient for overlay text.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Text links, section blocks |
| `xs` | 2px | Feed tiles (inner corners) |
| `sm` | 4px | Language menu items |
| `md` | 6px | Language menu, code chips, prompt attach button |
| `lg` | 8px | Project illustration tiles |
| `xl` | 12px | Prompt bar, outer corners of the feed grid |
| `full` | 9999px | Every pill button, the tray, sidebar routes, segments, tags |

### Photography Geometry
Project illustrations are 1:1 squares. Feed images keep their native aspect (square, 3:4, 9:16), stacking into a masonry where only the top-left and top-right corners of the whole grid round to 12px.

## Components

### Buttons

**`button-tray-signup`** — "Sign up", first pill in the hero tray under the ASCII wordmark.
- `{colors.pill-sky}` fill, `{colors.label-mint}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline, emerald person-plus icon (#00bc7d) before the label.

**`button-tray-login`** — "Log in", the middle hero pill.
- `{colors.pill-plum}` fill, `{colors.label-cream}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline and a `{colors.accent-amber}` sign-in arrow icon.

**`button-tray-explore`** — "Explore", the last hero pill, opening the public image feed.
- `{colors.pill-wine}` fill, `{colors.label-blush}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline and a rose picture icon (#ff2056).

**`button-glass-signup`** — "Sign up" at the right of the glass header once the page scrolls.
- `{colors.glass-emerald}` fill (20% emerald over the canvas, blurred 12px behind), `{colors.label-mint}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline.

**`button-glass-login`** — "Log in", right of `button-glass-signup` in the header.
- `{colors.glass-amber}` fill, `{colors.label-cream}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline, `{colors.accent-amber}` icon, same blur.

**`button-glass-docs`** — "Documentation", the first pill at the left of the header, linking to the docs site.
- `{colors.glass-ember}` fill, `{colors.label-peach}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline, orange book icon (#ff6900).

**`button-glass-explore`** — "Explore", beside Documentation in the header.
- `{colors.glass-rose}` fill, `{colors.label-blush}` label in `{typography.button}`, `{rounded.full}`, padding 8px 20px, 42px tall, 1px `{colors.hairline}` outline, rose picture icon, 12px backdrop blur.

**`button-language`** — the globe icon pinned to the top-right corner of the landing, opening `language-menu`.
- `{colors.canvas}` fill at 40% over the page, `{rounded.full}`, 40px square, 1px `{colors.hairline}` outline, 20px sky globe icon (#00a6f4) centred, no label.

**`button-sidebar-signup`** — "Sign up" at the bottom of the app sidebar, the shell's only tinted action.
- `{colors.primary-tint}` fill, `{colors.primary}` label in `{typography.nav-item}`, `{rounded.full}`, padding 8px, 40px tall, 160px wide, a globe icon at the left in the same vermilion.

**`button-sidebar-login`** — "Log in", directly above `button-sidebar-signup`.
- `{colors.app-surface}` fill, `{colors.app-ink-soft}` label in `{typography.nav-item}`, `{rounded.full}`, padding 8px, 40px tall, 160px wide, a grey user-circle icon at the left.

### Cards & Containers

**`hero-tray`** — the capsule holding the three hero buttons, centred on the lower edge of the ASCII band.
- `{colors.surface-tray}` fill, `{rounded.full}`, padding 12px 14px, 68px tall, 420px wide, 1px `{colors.hairline}` outline; the three tray pills sit 11px apart.

**`content-section`** — each landing section: About, Projects, Careers, Contact.
- `{colors.canvas}` background, `{colors.ink-muted}` paragraphs in `{typography.body-mono}`, 768px wide, paragraphs separated by one blank line (26px), a `section-heading-row` on top.

**`project-tile`** — the eight illustration squares under Projects (eye, quill, crowd, profile, heart, brain, hand, lips).
- 196px square at `{rounded.lg}`, 1px `{colors.hairline}` outline, image fills edge to edge; four per row with 16px gaps, two rows.

**`feed-tile`** — each image in the Explore masonry.
- `{colors.app-skeleton}` fill until the image loads, `{rounded.xs}`, 296px wide with native-aspect height; 2px gutters, and the grid's two outer top corners round to `{rounded.xl}`.

**`update-post`** — one entry on Updates: date column on the left, post on the right.
- `{colors.app-body}` text in `{typography.post-body}`, padding 0 0 64px. The left column stacks the date, time, `tag-new` and `tag-announcement`; the right column holds `post-title`, paragraphs, links and media at `{rounded.lg}`.

**`post-title`** — the headline of each update ("Niji 8!", "Testing Thinking Mode").
- `{colors.app-ink}` in `{typography.post-title}`, aligned to the top of the date column, 24px above the first paragraph; no underline or rule beneath it.

**`post-subheading`** — sub-headings inside long changelog posts.
- `{colors.app-ink-strong}` in `{typography.post-heading}`; bold runs in the same posts share the color at 600 weight, set apart from the `{colors.app-body}` paragraphs only by weight and darkness.

**`code-chip`** — inline parameter names in changelog posts ("--tile").
- `{colors.app-surface}` fill, `{colors.app-ink-strong}` text in `{typography.code}`, `{rounded.md}`, padding 2px 6px, 1px `{colors.app-divider}` outline; sits inline with the 24px body line.

**`language-menu`** — the dropdown under `button-language` ("English", "한국어", "More languages coming soon...").
- `{colors.app-canvas}` panel, `{rounded.md}`, padding 4px, 223px wide, 1px `{colors.app-divider}` border; a light panel floating on the dark landing.

**`language-menu-item`** — each row of `language-menu`.
- `{colors.app-ink}` label in `{typography.menu-item}`, `{rounded.sm}`, padding 6px 8px, 35px tall; the current language shows a `{colors.primary}` check mark at the right edge.

### Inputs & Forms

**`prompt-bar`** — the full-width bar at the top of the app shell reading "Log in to start creating...".
- `{colors.app-input}` fill, `{colors.app-ink}` text in `{typography.button}` with a pale grey placeholder, `{rounded.xl}`, 54px tall, 1px `{colors.app-hairline}` outline and a faint shadow; a `prompt-attach-button` at the left and a sliders icon at the right.

**`prompt-attach-button`** — the "Add images" icon at the left end of `prompt-bar`.
- No fill, `{rounded.md}`, padding 6px 8px, 40px square, holding a grey image-plus icon at 20% ink; the textarea starts 8px to its right.

### Navigation

**`header-glass`** — the landing top bar that fades in after the hero scrolls away.
- Fixed, translucent midnight fill (20%) with no border, padding 16px 80px 16px 48px, 74px tall. Left: `button-glass-docs` and `button-glass-explore`; right: `button-glass-signup`, `button-glass-login`, then `button-language`.

**`sidebar-nav`** — the app's left rail on Explore and Updates.
- `{colors.app-canvas}` background, 160px wide items starting 16px from the edge. From top: `sidebar-wordmark`, four routes, "AESTHETICS" group, "COMMUNITY" group, then utility links and the two account pills pinned to the bottom.

**`sidebar-wordmark`** — "Midjourney" at the top of the rail.
- `{colors.app-ink}` text in `{typography.wordmark}`, 54px tall row with 6px left inset; plain text with no logo mark, linking to Explore.

**`sidebar-nav-item`** — "Create", "Edit", "Organize", "Personalize", "Moodboards", "Surveys".
- `{colors.app-canvas}` fill, `{colors.app-ink}` label in `{typography.nav-item}`, `{rounded.full}`, padding 7px 12px, 38px tall, 8px apart, a 20px outline icon before each label.

**`sidebar-nav-item-active`** — the current route ("Explore" on the feed).
- `{colors.primary-wash}` fill with a 1px splash outline at 10%, `{colors.primary}` label and icon in `{typography.nav-item}`, `{rounded.full}`, padding 7px 12px, 38px tall, plus a faint shadow.

**`sidebar-section-label`** — "AESTHETICS" and "COMMUNITY" group headings in the rail.
- `{colors.app-secondary}` text in `{typography.section-label}`, uppercase, set 6px further right than the routes beneath it, with no rule, divider or icon; it only groups the routes below.

**`sidebar-utility-link`** — "Help", "Updates", "Light mode" above the account pills.
- `{colors.app-ink-soft}` label in `{typography.nav-item}`, 24px rows 10px apart, a 20px icon before each; no fill. The current one ("Updates") turns its icon `{colors.primary}`.

**`feed-sort-trigger`** — "Top month" at the top-left of the Explore feed.
- `{colors.app-ink}` text in `{typography.feed-heading}`, no fill or border, 24px tall, set 8px inside the masonry's left edge; hidden below the md breakpoint.

**`segment-active`** — "Images", the selected half of the media toggle at the right of the feed header.
- `{colors.primary-wash}` fill, `{colors.primary}` label and icon in `{typography.feed-heading}`, `{rounded.full}`, padding 6px 12px, 33px tall, 1px splash outline at 10%.

**`segment-inactive`** — "Videos", beside `segment-active`.
- `{colors.app-canvas}` fill, `{colors.app-secondary}` label and film icon in `{typography.feed-heading}`, `{rounded.full}`, padding 6px 12px, 33px tall, no outline.

**`filter-tab-active`** — "All" in the centred Updates filter row.
- `{colors.app-ink}` text in `{typography.menu-item}`, no fill, underline or border; selection is shown only by full opacity against its neighbours.

**`filter-tab-inactive`** — "Announcements" and "Changelog".
- `{colors.app-ink}` text in `{typography.menu-item}` at 50% opacity, 16px apart from each other; a 36px-wide cog button sits at the far right of the row.

**`footer-links`** — "Terms of Service", "Privacy Policy", "Privacy settings" at the foot of the landing.
- `{colors.ink-footer}` text in `{typography.caption-mono}`, centred in one row about 32px apart, no underline, no divider above; the only footer the page has.

### Signature Components

**`ascii-hero`** — the opening band: "Midjourney" drawn in outlined block letters inside a field of blue monospace glyphs.
- `{colors.canvas}` ground, about 690px tall, glyph rows striped by dark horizontal scan lines and bowed into a lens shape whose edges curve away; `hero-tray` overlaps its lower centre.

**`section-heading-row`** — the icon plus heading opening each `content-section`.
- `{colors.ink}` text in `{typography.section-heading}`, with a 32px outline icon hanging 40px left of the column: `{colors.accent-violet}` info, `{colors.accent-blue}` cog, `{colors.accent-green}` person, `{colors.accent-amber}` envelope.

**`link-inline-sky`** — underlined links in the landing copy ("community-funded research", "Learn more.", "Discord", the email addresses).
- `{colors.link}` text in `{typography.body-mono}`, underline at rest; "community-funded research" expands an extra section, "A Community-funded Research Lab".

**`link-inline-splash`** — links inside Updates posts ("nijijourney.com/blog/niji-8", "#niji-showcase").
- `{colors.primary}` text in `{typography.menu-item}` weight 500, underlined in the same vermilion, inline with `{colors.app-body}` paragraphs at 24px line height.

**`page-title`** — "Latest updates" centred above the Updates filter row.
- `{colors.app-ink}` in `{typography.page-title}`, the heaviest type in the system (800); about 96px of space separates it from the filter tabs.

**`tag-new`** — "New" beside each recent update date.
- `{colors.primary}` text in `{typography.tag}` at weight 500, preceded by a small vermilion sparkle icon; no fill, border or pill.

**`tag-announcement`** — "Announcement" under the date and time of announcement posts.
- `{colors.tag-green}` bell icon and label in `{typography.tag}`, `{rounded.full}`, padding 4px 12px 4px 0, no fill; it reads as a quiet green caption.

**`timeline-rail`** — the vertical rule between the date column and the posts on Updates.
- A 1px `{colors.app-divider}` line running the page height, with a small hollow diamond marker level with each post's date and title.

## Do's and Don'ts

### Do
- Make every action a `{rounded.full}` pill, on both the dark landing and the light app.
- Give each landing action its own hue: a dark tinted fill such as `{colors.pill-sky}`, a bright matching icon and a pale label like `{colors.label-mint}`.
- Outline dark pills, `hero-tray` and `project-tile` with the 1px `{colors.hairline}` instead of a shadow.
- Set landing headings and body in JetBrains Mono at weight 400, separated by size and `{colors.ink}` against `{colors.ink-muted}`.
- Keep the app shell grey and let `{colors.primary}` appear only on the active route, the active segment, `button-sidebar-signup` and links.
- Pair `{colors.primary}` text with the pale `{colors.primary-wash}` or `{colors.primary-tint}` fill rather than a solid vermilion block.
- Let `header-glass` appear only after the hero scrolls away, with 12px backdrop blur behind its pills.
- Keep `feed-tile` gutters at 2px and round only the outer top corners of the grid to `{rounded.xl}`.

### Don't
- Don't fill a button solid `{colors.primary}` with white text; the system never does.
- Don't set the landing in DM Sans or the app in JetBrains Mono, except `code-chip`.
- Don't reuse one tray color for two actions; `button-tray-login` stays plum and `button-tray-explore` wine.
- Don't add shadows to landing pills or tiles; depth there is outline and blur only.
- Don't promote colors from feed images or project illustrations into the palette.
- Don't round feed tiles beyond `{rounded.xs}` or space them wider than 2px.
- Don't underline `filter-tab-active`; the Updates tabs change opacity only.
- Don't put the landing copy wider than its 768px column.
