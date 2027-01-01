---
name: klarvo-style-guide
description: How everything Klarvo makes should look, feel and behave, in any medium. Use before designing, building, writing or reviewing anything for Klarvo, such as an app, website, slide, chart, film, post, document, print or product screen. Also use when speech-to-text writes Klarvo as Clavo, Claver or Klavo.
---

# Klarvo style guide

Klarvo plans missions that remove dead satellites and rocket stages from orbit: which ones, in what order, and with how much fuel.

This is a general outline of how anything new should look and feel. **The pictures show the rules at work. They are not layouts to copy.** Take the feeling and the rules, then design what the new thing needs.

## Look at these pictures first

Text alone is not enough. Open these with your image or file tool before you design. If you cannot open images, ask for them to be attached, and say so.

1. `boards/01-at-a-glance.jpg`: the whole style on one page
2. `boards/02-logo.jpg`: the right logo, and the wrong one
3. `film-stills/02-hero-number-over-earth.jpg`, `08-day-counter-and-timeline.jpg`, `13-curves-with-limit.jpg`: **the films are the reference for taste.** When anything is unclear, do what the film does
4. `boards/07-right-and-wrong.jpg`: the usual mistakes
5. The closest match to your task in `examples/` and `website/`

If pictures and text disagree, the text wins. What the Klarvo team says now beats both.

## The feeling

You are in orbit, looking back at Earth. It is quiet, dark and very clear. Something huge and complicated has been worked out for you, and you see only the answer.

- **Calm.** Large dark empty space. One thing speaks at a time.
- **Precise.** Real numbers with units, thin lines, exact alignment.
- **Real.** A believable Earth, believable metal, real data. Nothing that looks like science fiction.
- **Honest.** Says what is simulated, what is not known, and where the plan adds nothing.
- **Human.** Plain words anyone understands, next to numbers an engineer respects.

It should sit comfortably beside SpaceX, Tesla and Linear. It should never look like a game cockpit, a crypto site, a generic AI startup page or a corporate template.

## Seven rules that decide everything

1. **One idea per view.** Name the one thing the person must take away. Make it the biggest or brightest thing. Everything else gets quieter.
2. **Teal means "Klarvo's plan".** Chosen objects, the route, the result of planning, the logo. Never decoration, never a button colour, never a link colour.
3. **White is what matters now, silver explains it, slate is for the fine print.** Order comes from brightness and size, not from boxes.
4. **Every dot is data.** Dots are Klarvo's signature. They are real objects, kilograms, attempts or money. Say what one dot is. Never scatter dots as decoration. The faint stars in space are the only exception.
5. **Space before boxes.** Group with distance, then with a hairline. Use a card only when something truly floats above something else.
6. **Put it where it happens.** Labels sit on the thing they name. Numbers sit next to what they measure. No legends if a label fits.
7. **Nothing fake.** No invented telemetry, customers, quotes, logos or figures. If data is missing, show that it is missing.

## Designing something that is not shown here

1. Write one sentence: who looks at it, and what should they know or do after five seconds?
2. Choose the one hero: a number, a picture of space, a route, a chart or a single action.
3. Put it on the dark ground with a lot of empty space around it.
4. Add the quiet explanation in silver. Add the fine print in slate only if it is needed.
5. Ask whether anything here is Klarvo's plan. Only that turns teal. If nothing is, teal appears only in the logo.
6. Remove things until removing one more would hurt.
7. Run the checklist at the end.

If a choice is still open, take the calmer, darker, larger and simpler one.

## Logo

A tilted orbit with a gap, the Earth as a dot in the centre, and a white spacecraft sitting in the gap. The word is always lowercase in the logo: **klarvo**. In normal text write **Klarvo**.

| File in `logo/svg/` (PNG in `logo/png/`) | Use |
|---|---|
| `klarvo-horizontal-on-dark` | Default. Corners, navigation, footers |
| `klarvo-stacked-on-dark` | Big moments: title, end card, splash |
| `klarvo-mark-on-dark` | Tight spaces where the name is already visible |
| `...-on-light` | White paper and light documents |
| `...-white`, `...-black` | One-colour print, engraving, partner rows |
| `klarvo-app-icon` | App icon, favicon, profile picture |

- Always use the files. **Never redraw, retype or generate the logo**, not even "nearly the same".
- Clear space: at least the height of the letter "k" on every side.
- Smallest size: mark 24 px wide, horizontal logo 90 px wide. In print 8 mm and 25 mm.
- One logo per view. Small in the corner, or large and alone.
- Place it on calm dark areas, never on bright clouds or land.
- No glow, shadow, outline, gradient, rotation, stretching or other colours.
- **Wrong logo:** a bright cyan thick ring crossed by an orbit, with a black dot. It is an old file. If you find it, do not use it. The blue square with a "K" is wrong too.

## Colour

| Name | Hex | Only for |
|---|---|---|
| Space | `#05080F` | Page, app and space background |
| Ground | `#0B1220` | Slides, closing bands |
| Card | `#16213A` | A surface, only when one is needed |
| Line | `#2A3A55` | 1 px hairlines and borders |
| White | `#F8FAFC` | What matters now |
| Silver | `#A3ACBE` | Explanations, and everything not chosen |
| Slate | `#8290A8` | Axes, dates, sources |
| Teal | `#5FB3C4` | Klarvo's plan, and the logo |
| Teal deep | `#007C99` | Solid fills of the plan, and teal on white paper |
| Red | `#D2605C` | Failed, refused, over the limit |

- Rough balance: 85% dark, 10% white and silver, 4% teal, 1% red or none.
- **Never use gold, amber, yellow or orange**, not even for warnings. Also no green for success, purple, pink, or bright cyan.
- The only other colours are the natural ones in the Earth picture: ocean blue, cloud white, land.
- No colour gradients as decoration. Soft dark fades that keep text readable over a picture are fine.
- Never let colour carry the meaning alone. Add a word or a number.
- Body text needs a contrast of at least 4.5 to 1. On white paper use teal deep, because light teal is too weak there.

Values for code: `tokens/tokens.json` and `tokens/klarvo.css`.

## Type

**Inter** for everything, in two weights: Medium 500 and SemiBold 600. Nothing lighter, nothing heavier. The files are in `fonts/` (free, SIL Open Font License). If Inter is not available, use Arial or Helvetica. The letters in the logo are outlines, not Inter.

| Role | Film and slides, 1920 wide | Website | App | Style |
|---|---|---|---|---|
| Hero number | 150 to 220 px | 48 to 88 px | 60 to 88 px | 600, spacing -0.045em, line 0.95 |
| Main heading | 58 to 100 px | 44 to 96 px | 34 to 44 px | 600, spacing -0.03 to -0.045em |
| Section heading | 36 to 46 px | 34 to 64 px | 20 to 26 px | 600 |
| Body | 32 to 34 px | 17 to 21 px | 16 to 19 px | 500, line 1.5 |
| Fine print | 24 px at least | 14 px | 14 to 15 px | 500, slate or silver |

- Sentence case everywhere. No all-caps, no wide letter spacing, no monospace "mission control" text.
- Numbers use equal-width figures (`font-variant-numeric: tabular-nums`).
- The unit is smaller than its number and sits right next to it: 1,137 kg.
- Left aligned. Centre only the end card, film captions and single-message screens.
- No small label above a heading. Lines stay short, about 60 characters.

## Layout

- Spacing in steps of 4 px. Be generous: if it feels slightly too empty, it is probably right.
- Slides and film, 1920 x 1080: margins 120 px left and right, 90 px top. Heading top left. Logo small bottom left. A thin progress ring bottom right.
- Website: content up to 1360 px wide, side gutter 20 to 72 px, 96 to 184 px between sections.
- The usual balance is words on the left third and Earth or the chart on the right, partly cut off by the edge.
- Corners: 12 px for rows and fields, 14 px for media, fully round for the one main button.
- No shadows. Depth comes from the picture, darkness and a hairline.
- Avoid rows of equal cards, icon plus heading plus text in three columns, and boxes inside boxes.
- On a phone: one column, the same order, the Earth below or behind the words, never under small text.

## Pictures

Space is photographed, not drawn.

- **Earth:** realistic, with clouds, a thin blue edge of air and a real night side. Large and partly out of frame. Europe and Africa or Asia in view, without borders or labels.
- **Light:** one sun. Hard light on one side, deep shadow on the other.
- **Spacecraft:** white, silver and black. **Solar panels are black, never blue.** Real hardware shapes: foil, struts, nozzles. No glowing parts.
- **Sunrise over the edge of the Earth:** the one allowed bright light effect. Keep it for openings and endings.
- **Camera:** wide and calm, or very close. Nothing tilted for drama.
- Text and bright clouds never overlap. Move the picture, do not add a box behind the words.
- Note it when it applies: "Illustration", "Spacecraft not to scale".
- No stock photos of people at screens, astronauts for decoration, nebulas, star fields in colour, planets other than Earth, or AI pictures with invented hardware.

Ready backgrounds without words are in `plates/`. Credit when you publish them: "Earth: NASA Blue Marble. Clouds and city lights: Solar System Scope, CC BY 4.0." With the real objects shown, add: "Objects: GCAT by J. McDowell, CC BY. Orbits: public tracking data, CelesTrak."

**Icons:** use a word first. If you need an icon, use a simple 2 px line in white or silver, without a circle or box around it. No emoji.

## Charts and numbers

- Start with the sentence the chart should prove, and use it as the heading.
- Everything not chosen is silver. Klarvo's result is teal. Failure is red.
- Prefer marks made of dots, and say what one dot is: "1 dot = 1 kg".
- Thin axis in line colour, few ticks, no frame, no background, no 3D, no pie charts.
- Write the name and the value on the mark. Show a limit as a white line with its value.
- Dim what is not being discussed to about 40%. Do not remove it.
- Always give units, and round the same way everywhere.
- Show uncertainty and bad results at the same size as the good ones.
- Put the source or the limit of the claim in one quiet line below.

## How it behaves (UX)

- **Answer first.** Show the result, then how it was found, then the controls to change it.
- **Few choices, good defaults.** Three options at most, with the best one already selected.
- **One main action per screen**, as a white pill. The second action is a quiet underlined link. A destructive action is never the white pill.
- **Selected** means a thin light border and a faint fill. **Done** is teal only if it is part of the plan.
- **Show cause and effect.** When someone moves a day, a mass or a limit, the picture and the numbers change at once, together.
- **Direct handling.** Drag the day, pick the object in the picture, and the list follows.
- **Everyday words:** "how much fuel", not "delta-v budget". Experts get the exact term one level deeper.
- **Every state is designed.** Empty says what to do first. Working says what is happening and how long it takes. Errors say what is wrong, by how much and how to fix it. Offline says how old the data is.
- **No surprises.** Nothing starts, sends, deletes or plays sound by itself.
- Works by keyboard, with a clear white focus ring. Touch targets are at least 44 px.

See `boards/06-components.jpg` and the four app pictures `examples/11-app-planner.jpg`, `12-app-objects.jpg`, `13-app-phone.jpg` and `14-app-states.jpg`.

## Motion

Things move like objects in orbit: heavy, smooth and certain.

- 0.9 to 1.6 seconds for pictures and charts, 0.15 to 0.25 seconds for buttons and hovers.
- Curves: `cubic-bezier(.16,1,.3,1)` to arrive, `cubic-bezier(.65,0,.35,1)` to travel.
- One thing moves at a time where the eye must read. After a number lands, hold still for at least one second.
- Dots travel on curved paths and become the next chart. Charts build in order: axis, reference, data, then one note.
- In film, a thing appears on the word that names it. Spoken words turn from slate to white.
- No bounce, shake, glitch, flicker, scan lines, pulsing, neon or endless loops. No fade-in of everything on scroll.
- If the person has asked for reduced motion, show the final state at once.

## Words

Short, plain and sure of themselves, without selling. Like a good engineer talking to a smart friend.

| Write | Not |
|---|---|
| We plan how to clean up space. | Revolutionizing orbital sustainability with AI |
| Which ones, in what order, and with how much fuel. | End-to-end multi-target mission optimization |
| We do not have a customer yet. | Trusted by leading space agencies |
| 200 kg over your limit | Error: constraint violation |
| Watch the 40-second film | Learn more |

- The line under the logo is always: **We plan how to clean up space.**
- Useful pair: "Your spacecraft, our plan."
- Simple verbs. No buzzwords, no exclamation marks in products, no long dashes, no arrows in links.
- Full dates: 31 Mar 2028. Thousands with a comma: 1,137 kg.

### Facts and honesty

- Say "simulated" when it is. Nothing has been proven in flight.
- The risk score is "our own scale, not a collision probability".
- Never invent customers, partners, results or endorsements. Use partner logos only with their permission.
- Do not write which countries own the objects, and never say an object is cleared for removal.
- **Numbers in these pictures show the style.** Check each one with the Klarvo team before you publish it.

## On white paper

Dark is the default. Use white only for documents people print or read for a long time. Ink `#0B1220`, soft text `#4A5568`, lines `#D5DDE8`, teal deep for the plan, and the `on-light` logo. Keep the same type, space and honesty. See `examples/19-light-document.jpg`.

## Check before you hand it over

- [ ] Can a stranger say the main point after five seconds?
- [ ] Is there one clear hero, and is everything else quieter?
- [ ] Is every teal thing part of Klarvo's plan or the logo?
- [ ] No gold, amber, yellow, green or bright cyan anywhere?
- [ ] Is the logo one of the supplied files, with space around it?
- [ ] Inter 500 and 600 only, in sentence case, with units on all numbers?
- [ ] Could a box, line, label or icon be removed? Then remove it.
- [ ] Is every word readable over the picture, also on a phone?
- [ ] Are the panels black, and is the Earth realistic?
- [ ] Is every number real, and is it clear what is simulated?
- [ ] Put it next to three film stills. Does it look like the same company?

If one answer is no, fix it before you show it. When you deliver, say which choices you made that this guide does not cover.

## What is in this folder

- `boards/`: the rules as pictures
- `film-stills/`: real frames from the Klarvo films, the reference for taste
- `website/`: the real Klarvo website, desktop and phone
- `examples/`: the style used on slides, apps, posts, print and paper
- `plates/`: clean backgrounds without words
- `logo/`, `fonts/`, `tokens/`: files to use directly
- `source/`: HTML of the boards and examples. `charts.js` makes dot bars
