---
name: Froid
description: Moving air as marbled ink on royal blue, for a field service app by TeraObjects
colors:
  blue: "#295bce"
  blue-deep: "#1e40af"
  gold: "#ffc400"
  navy: "#020024"
  ink: "#0b0b3b"
  ink-soft: "#3b3f66"
  white: "#ffffff"
  line: "#cdd8f2"
  tint-section: "#eaf0fc"
  tint-screen: "#f3f7ff"
  tint-step: "#e6edfb"
  tint-choice: "#c9d8f8"
  tint-done: "#c3d3f7"
  tint-hover: "#aec3f3"
  field-border: "#6d7aa8"
  notice: "#fff0bd"
typography:
  display:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 5.1vw, 4.75rem)"
    fontWeight: 760
    lineHeight: 1.03
    letterSpacing: "-0.028em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 3.5vw, 3.25rem)"
    fontWeight: 760
    lineHeight: 1.03
    letterSpacing: "-0.028em"
    fontVariation: "'wdth' 116"
  title:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.3
    fontVariation: "'wdth' 108"
  lead:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 660
    lineHeight: 1.6
  label:
    fontFamily: "Mona Sans Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 640
    lineHeight: 1.6
rounded:
  control: "9px"
  task: "12px"
  surface: "16px"
  device-screen: "34px"
  device: "46px"
  pill: "999px"
spacing:
  segment: "6px"
  page-pad: "clamp(1.25rem, 4vw, 4rem)"
  column-gap: "clamp(2rem, 6vw, 6rem)"
  section: "clamp(4.5rem, 9vw, 8.5rem)"
  panel: "clamp(1.35rem, 3vw, 2.25rem)"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.6rem"
  button-gold-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
  button-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.6rem"
  button-blue-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
  status-open:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.7rem"
  status-complete:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.7rem"
  segment:
    backgroundColor: "{colors.tint-step}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.5rem"
  segment-done:
    backgroundColor: "{colors.tint-done}"
  segment-hover:
    backgroundColor: "{colors.tint-hover}"
  segment-selected:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
  choice:
    backgroundColor: "{colors.tint-choice}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.7rem 0.9rem"
  panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
    padding: "{spacing.panel}"
---

# Design System: Froid

## Overview

**Creative North Star: "Ink in Moving Air"**

Froid's world is suminagashi marbling read as airflow. White, navy and yellow ink moves over royal blue, pushed by a real-looking wall AC unit and settling into ringed contours. The picture is tied to the product: warm yellow air turns to cold white air as a service ticket moves to a signed report.

The marbling is loud, so the rest is plain. Reading sections are white, type is one wide, heavy family, and content sits in open columns divided by hairlines. Full-width blocks of blue, gold or navy interrupt the white. Panels are kept for things a visitor can operate or a result they produced.

Motion belongs to the air and to state. The home hero runs live: gold warm dust and white and pale-blue snowflakes leave the AC unit. Inner page heads and closing sections carry marbled ink stills. Interface changes are color fades on one ease-out curve, with no scroll reveals.

**Key Characteristics:**
- Marbled ink in four brand colors only
- One variable typeface, wide and heavy for headings
- Flat color bands, white reading space, hairline lists
- Pill buttons and soft-cornered working panels
- Product-like controls that the visitor can operate

## Colors

A saturated royal blue world with white for reading, one hot yellow and a near-black navy. Blue, white, gold and navy are a binding brand commitment.

### Primary
- **Royal Blue** (#295bce): the ground the ink floats on. Hero, page heads, blue sections, selected controls and the main button on white.
- **Deep Royal** (#1e40af): text links on white and the hover state of links.

### Secondary
- **Warm Yellow** (#ffc400): warm air, open tickets, the demo button on blue or navy, play buttons, globe markers and arcs, and text selection. Also a full section ground with navy text.

### Neutral
- **Night Navy** (#020024): closing section, phone body, dark ink, and text on yellow.
- **Ink Navy** (#0b0b3b): default text on white.
- **Soft Ink** (#3b3f66): secondary text and notes.
- **White** (#ffffff): page ground, working panels, cold air and text on blue or navy.
- **Ice tints**: section ground (#eaf0fc), phone screen (#f3f7ff), idle segment (#e6edfb), choice (#c9d8f8), done or checked (#c3d3f7), hover (#aec3f3).
- **Frost Line** (#cdd8f2): hairlines on white.
- **Field Border** (#6d7aa8): input and signature outlines.
- **Pale Notice** (#fff0bd): form error ground, with navy text.

### Named Rules
**The Warm and Cold Rule.** In the air, yellow is warm and white is cold. On a ticket status, yellow is still open; blue, or white on a blue ground, is complete.

**The Four Inks Rule.** Marbling uses royal blue, white, warm yellow and night navy. No other hue enters the ink. Supplied logos and photographs keep their own colors.

**The Navy on Yellow Rule.** Text and icons on yellow are always night navy.

## Typography

**Display Font:** Mona Sans Variable (with system-ui, sans-serif)
**Body Font:** Mona Sans Variable (with system-ui, sans-serif)

**Character:** One self-hosted family with its width axis loaded. Headings are stretched and heavy, like lettering on equipment; body text returns to normal width and weight.

### Hierarchy
- **Display** (760, clamp(2.35rem, 5.1vw, 4.75rem), 1.03): page headings, width 116%, tracking -0.028em, balanced wrapping.
- **Headline** (760, clamp(1.85rem, 3.5vw, 3.25rem), 1.03): section headings, same width and tracking. The opening statement and the closing section run larger, up to 4.1rem and 4.25rem.
- **Title** (700, 1.3125rem, 1.3): group names in lists and panel headings. List group names use width 108%; nearby sizes run from 1.25rem to 1.375rem.
- **Lead** (400, clamp(1.125rem, 1.5vw, 1.3rem), 1.55): the paragraph under a heading, at most 36em wide.
- **Body** (400, 1.0625rem, 1.6): running text, kept to about 34em in copy columns.
- **Action** (660, 1.0625rem): buttons and standalone links. Navigation is 560 and form labels 620.
- **Label** (640, 0.875rem): status pills. Ticket controls and notes use the same size. Sentence case.

### Named Rules
**The One Family Rule.** Hierarchy comes from Mona Sans width, weight and size. There is no second typeface.

**The Steady Figures Rule.** Dates, durations and counters use tabular numerals.

## Layout

Content sits in a centered container up to 1440px wide with fluid side padding (clamp(1.25rem, 4vw, 4rem)). Sections share one vertical rhythm (clamp(4.5rem, 9vw, 8.5rem)), and columns share one wide gap (clamp(2rem, 6vw, 6rem)). Color bands run full width.

Two-column splits are often uneven. Long lists put the group name in a narrow left column and items on the right, divided by hairlines. Cut-out people and phones stand on the bottom edge of their section, cancelling its padding. On inner page heads and closes, copy stays left and the ink enters from the right.

The header is a sticky white bar, 72px high. Below 1100px the ink stills become corner pieces. Below 900px the menu collapses and main splits stack. Below 820px the hero stacks, with the AC unit above the copy and ticket below. Below 640px lists, footer and text widths become a single column, and ink gets its own space above or below the copy.

## Elevation & Depth

The page is flat. Depth comes from color bands, from ink flowing behind content, and from the lit 3D unit. White panels on an ice ground have no shadow. Only objects floating over the page cast one: the ticket, the phone and the open mobile menu. All shadows are navy, soft, and fall straight down.

### Shadow Vocabulary
- **Ticket** (`box-shadow: 0 24px 48px -16px rgb(2 0 36 / 0.5)`): the sample ticket over live air.
- **Device** (`box-shadow: 0 32px 56px -20px rgb(2 0 36 / 0.6)`): the working phone on blue.
- **Menu** (`box-shadow: 0 24px 32px -16px rgb(2 0 36 / 0.35)`): the open mobile menu.

### Named Rules
**The Floating Object Rule.** A shadow means the object floats over something. Sections, photos, forms and result panels stay flat.

## Shapes

Actions and statuses are full pills (999px). Photos, videos and working panels have soft corners (16px). Inputs, segments and choices are tighter (9px); task rows and the signature area sit between (12px). The phone uses nested curves (46px body, 34px screen). Play buttons and steppers are circles; country choices on the globe are pills. Section edges are straight, and edge-to-edge photos are square. The ink supplies the organic contours.

## Components

### Buttons
Solid, rounded and plain spoken.
- **Shape:** full pill (999px), at least 52px high; 46px in the desktop header.
- **Gold:** navy text on warm yellow, for the demo action on blue and navy. Hover turns white.
- **Blue:** white text on royal blue, for actions on white, ice and the phone screen. Hover turns navy.
- **Transition:** color only, 0.25s, cubic-bezier(0.16, 1, 0.3, 1).
- **Focus:** 3px outline, offset 3px. Blue on light grounds, white on blue and navy, navy inside the hero ticket.
- **Text link:** weight 660 with a 2px underline; deep royal on white, white on blue with a yellow underline on hover.

### Chips
- **Status pill:** yellow with navy text while a job is open. Complete is blue with white text on a white panel, or white with deep royal text on blue.
- **Segments and choices:** ice-blue blocks (9px radius, 6px gap), at least 50px high. Hover deepens the tint; selected is royal blue with white text.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** white on ice, or white over live air.
- **Shadow Strategy:** flat unless floating; see Elevation & Depth.
- **Border:** none.
- **Internal Padding:** clamp(1.35rem, 3vw, 2.25rem); the demo form grows to 2.5rem.
- **Use:** the ticket, forms and generated results. Feature lists stay open on the page.

### Inputs / Fields
- **Style:** white, 1.5px field border, 9px radius, at least 50px high, with a visible label above.
- **Focus:** royal blue outline; demo form borders also turn blue.
- **Error:** a pale yellow message block with navy text and a way forward.
- **Disabled actions:** on the phone, pale blue-grey with soft ink text. While the demo form sends, soft ink ground.

### Navigation
White sticky bar, TeraObjects logo left, text links and one blue demo button right. Hover and current page are blue with a 2px underline. Below 900px, an outlined "Menu" pill opens a full-width white sheet with 1.25rem links; its label becomes "Close", and Escape closes it.

### Hairline Index
Grouped lists with a bold name on the left, plain items on the right and a 1px frost line between groups. It carries features without cards or icons.

### Live Air
A WebGL particle scene with a 3D wall unit and a temperature readout in Mona Sans. Three ticket stages drive it: 31 degrees with slow gold dust, 28 degrees with a mix of dust and snowflakes, and 24 degrees with fast white and pale-blue snowflakes. It plays through once at 3.2 seconds a stage, then the visitor controls it. The pointer pushes the particles.

Particles dim behind the headline so white text stays readable. A "Pause the air" control is always present while the scene is live. With reduced motion it starts paused at the cold stage. It stops off screen, lowers its resolution on slow graphics, and falls back to a marbled still without WebGL support.

### Webinar Page
`/webinar` is a standalone campaign page with its own slim header: TeraObjects logo and one button. The hero is flat gold with navy type and the host cut out at the right. The gold drips into a navy section where a team-size slider and five pre-ticked leaks drive one large gold loss figure. Figures are always labelled as estimates. A blue panel carries the date, the LinkedIn button and a two-field form. Until the event ends, the rest of the site advertises it: a gold notice bar, a gold header button that stays in view, a full gold section with the drip edge after the home hero, and a shorter gold band before the close on the Froid, MainMan and Customers pages. All of it links to `/webinar` and removes itself afterwards.

### Motion Components
Ported to plain CSS from Magic UI and React Bits, in `src/components/`. Each has one job and a reduced-motion state.
- **Marquee** (Magic UI Marquee, React Bits Logo Loop): the clients row. Logos are grey until hovered, fade out at both edges and pause on hover. With reduced motion they wrap into a still row.
- **Text Reveal** (Magic UI): the home page statement lights up word by word as it scrolls to the middle of the screen.
- **Ticker** (React Bits Scroll Velocity): the navy band of product words speeds up, or turns round, with the scroll.
- **Border Beam** (Magic UI): a gold-to-blue light travels round the hero ticket and the demo form.
- **Spot** (Magic UI Magic Card): a pale blue light follows the pointer across the demo form.
- **Scroll Progress** (Magic UI): a 3px gold bar along the bottom of the header.

### Working Phone
A navy device with an ice-tinted screen that runs a sample service call. The office log beside it updates with each step, and new rows flash softly for 0.5s. Samples are labelled as samples.

## Do's and Don'ts

### Do:
- **Do** keep ink to royal blue, white, warm yellow and night navy.
- **Do** keep a quiet area under any text placed over ink.
- **Do** set headings in Mona Sans at width 116% and weight 760.
- **Do** use gold buttons on blue or navy, and blue buttons on light grounds.
- **Do** give moving air a pause control, a reduced-motion state and a still fallback.
- **Do** use hairline lists for features and panels for things people operate.
- **Do** keep touch controls at least 44px high.
- **Do** show client logos in grey until hovered; supplied logos may not match the palette.

### Don't:
- **Don't** put white text on yellow.
- **Don't** show completed work in yellow.
- **Don't** add shadows to sections, photos, forms or result panels.
- **Don't** add a second typeface.
- **Don't** recolor the Froid, MainMan or TeraObjects logos.
