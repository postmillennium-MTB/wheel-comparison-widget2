# Rear Wheel Comparison: 148 vs 157 — v2

**Interactive browser widget comparing 148 mm (Boost) and 157 mm (Super Boost) rear axle standards using Mode Matrix structural analysis.**

Live widget: [postmillenniumrenaissance.com/wheel-compare](https://www.postmillenniumrenaissance.com/wheel-compare/) (embedded there from this repo's `main` branch)

---

## What this tool does

This widget lets you select a real hub from each axle standard, choose wheel size and spoke gauge, and see how the two builds compare across five measures: lateral strength, radial strength, lateral stiffness, tension balance, and buckling margin. All five are computed from the geometry you enter — not looked up from a table.

The result the widget is built around — lateral strength, F_lat — is surfaced as a single headline verdict at the top of the comparison column ("157x12 wheel wins," followed by the percentage), with the raw kgf for both builds shown underneath it. Every other metric lives in the cards below, available but deliberately secondary; the point of the tool is that one number, and the layout says so.

A **"Compare two at random"** button sits above the headline. It rolls one wheel size (25% chance each, applied to both sides so the size itself isn't a variable) and one hub per side from the full catalogue, resetting everything else — spoke gauge, spoke count, tension, rim properties — to default first, so the roll is always an apples-to-apples comparison of hub geometry alone.

The intended audience is two groups who often want the same answer for different reasons: wheel builders and bike engineers who want to check the math, and riders trying to understand whether the 157 standard offers a meaningful structural advantage for their specific hub and build.

---

## Interface

**Headline verdict.** The card at the top of the comparison column is the tool's focal point: which axle standard wins on lateral strength, by how much, and the two raw kgf values it's built from. Its color tracks whichever side won (amber for 148, blue for 157), and it restates the exact wheel size, spoke count, and DS tension it was computed under, so a screenshot of just that card is self-explanatory without the rest of the page.

**Card headers.** Each side's config card leads with the numeric axle standard ("148x12" / "157x12") set large and centered, with the marketing nickname ("Boost axle" / "Super Boost axle") in smaller type beneath it. The nickname carries a hover tooltip with its trademark trivia — "Boost is a marketing nickname from Trek, circa 2014/2015" and "Super Boost is a marketing nickname from Pivot, circa 2016" — so the jargon stays in the UI but is explained on demand rather than assumed.

**Simplified mode.** The toggle at the top right strips the page back to what a reader asks first: which two hubs, and how much stronger one is than the other. It hides the shared build settings, both sides' config cards, the headline verdict card, every detail card, the bottom-line paragraph, and the method note. What it shows, top to bottom on a phone: two framed rows, one per hub (amber first, blue second), each with its own picker, the axle standard that hub belongs to (`148x12` or `157x12`), and a bar and kgf figure for its lateral strength on one shared scale; the answer in a frame of its own, set as one sentence on three lines (`157x12` / `is 20 percent stronger` / `than 148x12`), always leading with the stronger build; the condition strip (`29" · 32H · 120 kgf DS · same rim both sides · drive-side bracing 4.63° (148x12) vs 5.55° (157x12)`); and the wheel, drawn from the real flange geometry, with a small "Wheel shows" switch under it (`148x12`, `157x12`, or `Both`, which draws the two wheels side by side with one shared camera, so dragging either turns both). The answer is on a phone's first screen and the wheel is the picture of it, not the way in. Nothing leaves the DOM — every hidden control stays wired and keeps feeding the engine, so switching back shows a fully current full view, and the hub you pick in either view is the same state. The mode rides in the shareable link as `sm=148`, `sm=157` or `sm=both`, naming which row the wheel was showing (or both) (the first or the second; the numbers are the historical names of the two slots, not the standards they hold, so a 148-vs-148 comparison still has an `sm=157` second row), so a simplified comparison can be sent as one. On a laptop the title and header buttons are centred over the stage, which is capped narrower than the page. A one-line credit to [Matt Ford](https://dashdotrobot.com/), whose Mode Matrix method the whole tool runs on, sits at the foot of the stage.

**Either side can hold either standard.** The big `148x12` / `157x12` label at the top of each side card is a button, not a caption — click it and that side switches standards, landing on the same position in the other catalogue so you get a comparable hub rather than the top of the list. Both hub dropdowns also list all 30 hubs grouped by standard, so picking across the groups does the same thing; that is how a wheelbuilder thinks about it anyway, since you choose a hub and its standard follows. This is what makes a 148-vs-148 (or 157-vs-157) comparison possible.

Both hub rows are always on screen, so choosing a pair is two ordinary pickers and never a mode. Each picker lists the whole catalogue under `148x12` and `157x12` headings, and choosing a hub from the other group is what changes that row's standard, so a same-standard comparison (148 against 148, or 157 against 157) is set up the same way as any other; the label above each picker follows the hub chosen in it. The sentence names each side by its axle standard, and by the hub's own name when both sides hold the same one, because then the standard names nothing. It never says "weaker": 52.5 kgf against 43.9 kgf is 20% stronger measured from the weaker hub and 16% weaker measured from the stronger one, and a reader shown both words keeps the wrong figure. The wheel turns to the hub just changed, and the switch under it flips between the two. The reasoning, with the alternatives considered, is in `docs/adr/001-compact-comparison-model.md`, and the requirements are in `docs/specs/001-compact-mode-redesign/prd.md`.

A side's standard is *derived* from the hub it is holding rather than stored next to it, so the two can never disagree, and shared links keep working unchanged — they already carried hub ids. When both sides land on the same standard, every piece of copy that would have named it (the hero badge, the six per-metric verdicts, the bottom line, the hero subtitle, simplified mode's comparison line) names the hub instead, because at that point the standard no longer distinguishes anything.

One naming wart worth knowing: the `148`/`157` in element ids and in `ST.hub148` / `ST.hub157` is historical. Those now identify the two comparison *slots* — amber and blue — not the standards they hold. Renaming 28 ids on a live tool was judged riskier than documenting the convention.

**The wheel spins.** Continuously, one revolution every 14 seconds — slow enough to read as a machine idling rather than something demanding attention. A single `requestAnimationFrame` loop drives the spin and the geometry tween together; two loops would double the paint rate and let them tear. The loop is parked whenever it would be wasted work: the mode is closed, the tab is backgrounded, or the stage has scrolled off screen (`IntersectionObserver`). Under `prefers-reduced-motion: reduce` it never starts — a permanent animation is precisely what that setting exists to stop. The bracing-angle annotation stays at twelve o'clock while the spokes turn under it: it marks where the angle is measured, so pinning it keeps the number readable instead of carrying it around the rim.

**One wheel, not two.** This is deliberate, and it is the opposite of what a comparison tool would suggest. Two wheels side by side at honest scale look identical: the difference between a 148 and a 157 build is roughly one degree of bracing angle (4.63° vs 5.55° for the two Chris King hubs at 29"/32H), which is imperceptible on a 600 mm wheel. A side-by-side picture would therefore argue *against* the strength gap printed underneath it (20% for this pair), and the only way to make the two look different is to inflate the drawing past the angle being quoted. Switching one wheel between the standards puts the same change on the channel the eye is actually sensitive to — motion — and the geometry, the bracing angle, the headline number, and the series color all tween together over 380 ms off one clock. `prefers-reduced-motion: reduce` skips the tween and lands on the final state.

**The wheel drawing** is ported from the PMR homepage's PLATE I: a wireframe wheel on a canvas with no library, N spokes, two flanges and a rim, rotated by a plain 3×3 and projected. Two things differ from the homepage version. First, the model: the homepage has no hub catalogue, so it derives both flange offsets from one spacing number using a fixed NDS ratio and a single PCD, whereas here each hub's real `nds`, `ds`, `pds` and `pnds` drive the drawing, the two flanges get their own radii, and the rim radius is the real ERD/2 — so changing wheel size changes the picture the way it changes the physics. Second, the drag: on the homepage, dragging spreads the hub, because spacing is the free variable there; here spacing is fixed by the hub you picked, so dragging it would contradict the number on screen. Drag orbits the camera instead, which is the gesture worth having anyway — a bracing angle is invisible head-on, and turning the wheel is what brings it into view. The homepage's `VIS_SPREAD = 1.8` drawing exaggeration carries over, and as there it is drawing-only: every quoted angle uses the true offsets.

One thing the drawing invites readers to over-conclude, and which the catalogue does not support: symmetry alone does not make a wheel strong. The most symmetric 148 in the list (KOM Xeno 148x12, 77.2% balance) is also the softest laterally (K_lat 105.9 N/mm), because it buys that symmetry with a narrow 54.0 mm flange spread and a 46 mm PCD — against DMR Zone Centerlock 148x12's 55.6% balance and K_lat 133.7 N/mm (29", 32H, 2.0 mm, 100 kgf DS, as in the catalogue table below). Flange spread and PCD set how much lateral stiffness is available; symmetry decides how much of it survives to the non-drive side. The tagline "symmetry = strength" is a slogan, not the model.

**Explore why in the Lab.** Both views carry a link that opens the Wheel Strength Lab (`/wheel-lab/`) on the same build: two hubs, wheel size, drive-side tension and spoke count travel in the URL in the format wheel-physics-core's `js/build-link.js` defines, and the Lab's "Quick compare" link hands a build back the same way. Tension is snapped to the destination's range (Lab 80–125 kgf, widget 95–125 kgf).

**ISO 4210-7 note.** The lateral-strength card and the lateral-strength charts carry a one-line note: the bicycle safety standard's static test pushes a mountain-bike rim sideways with 370 N (37.7 kgf) and checks it is not left permanently bent. F_lat is an earlier, elastic limit (the first spoke going slack), so an F_lat below 37.7 kgf does not mean the wheel fails ISO.

**Compare two at random.** Rerolls if it happens to land on the exact setup already on screen. The resulting comparison updates the shareable link like any manual change, so an interesting random pairing can be copied and sent as-is.

**Secondary cards.** Lateral strength, radial strength, lateral stiffness, and tension balance are all expanded by default. **Buckling margin is collapsed by default** — it's the metric readers reach for least often, so it starts out of the way and opens on tap.

**Narrow screens open with the detail cards collapsed.** Below 640px (the width at which the four metric cards already drop to one column) every detail card except lateral strength starts closed (buckling margin and the "Two standards, one bike" note are closed at every width). Each card's header line still carries its one-sentence verdict — and on a phone it wraps onto its own line instead of being cut off — so a visitor scans verdicts rather than scrolling card bodies. Collapsed rather than a swipeable row, deliberately: a horizontal scroller inside an iframe competes with the page's own vertical scroll, and a card that is merely closed is still one tap from its full content. The list is `COLLAPSE_ON_NARROW` in the script.

### Why the numbers differ

Three cards below the metric cards explain the headline rather than restate it. All three are presentation over the same `calc()` the cards use; there is no second physics path, and the first card's ends reproduce the two lateral-strength figures on the cards to floating-point precision.

**Where the gap comes from.** Splits the lateral-strength gap between the two builds into what each group of hub parameters contributes, starting from the weaker build and ending at the stronger one. The factors are *flange spread* (total width between the flanges), *offset split* (how that width divides between drive and non-drive side, which is what sets the NDS/DS tension ratio), and *flange diameters*; a fourth, *wheel size, tension and spokes*, appears only when the two cards differ in more than the hub. A factor that does not differ is left out. The split is a Shapley value: each factor is switched from the weaker hub's value to the stronger one's with the other factors in every possible state, and the effects are averaged. That makes the answer independent of which change you imagine happening first (a one-at-a-time swap would credit whichever came first with the interaction), and the bars sum exactly to the gap. For the default Chris King pair at 29"/32H/120 kgf, flange spread accounts for about 5.9 kgf and the offset split about 0.7 of the 6.6 kgf gap; the diameters are identical, so that factor does not appear. The factors are a registry (`DECOMP_FACTORS`), so adding one is one entry.

**Whole catalogue: spread vs strength.** All 30 hubs on one plot — flange spread against lateral strength — computed on the left card's wheel size, tension and spoke gauges so that only the hub varies (the right card's differing settings are not applied, and the card says so when they differ). 148 hubs are circles and 157 hubs are diamonds, in the same amber and blue the rest of the tool uses; marker size is tension balance, so the second big lever is visible without a second chart. The two hubs on your cards are ringed and named. The dashed line is a least-squares trend across all hubs, and the sentence under the chart reports the average for each standard, and the two hubs furthest from the trend by name. Hover, tap or use the arrow keys to read any hub; the pointer snaps to the nearest hub rather than needing a dead-centre hit on a 4px dot. A table view lists every hub.

**X-axis switch: flange spread or tension balance.** A two-button switch above the scatter swaps the X axis between flange spread and tension balance; F_lat stays on Y. Tension balance is the engine's `ratio` (T_NDS / T_DS × 100), the same figure as the "Tension balance NDS / DS" card and the Wheel Lab's TENSION BALANCE tab, so no second definition exists. Whichever variable is not on X becomes marker size, the trend line is refitted to the X shown, and the two hubs furthest from the line are named against the new trend. There is no "X explains N% of strength" summary: an r-squared across 30 catalogue hubs at one set of settings describes this sample, not how much each variable causes, and spread and balance each travel with other hub geometry (flange diameters, offset split), so the line overstated what the fit shows. On a switch every hub glides to its new spot over 7 seconds, eased in and out, while the old X axis fades out and the new one fades in; the trend line and names fade back in at the end, and hover keeps tracking hubs mid-move. Under `prefers-reduced-motion` the chart redraws at once.

**Tension sweep.** Lateral strength for both builds from 90 to 140 kgf DS, every other setting as on the cards. Each line turns dashed, and a tinted band begins, at the tension where that build passes the 70% buckling-usage comfort margin the buckling card already uses. A dot marks where each card currently sits. Two things show up that a single number hides: the stronger build's percentage lead is not constant (for the Chris King pair it is small, from about +14% at 90 kgf to +16% at 140), and absolute lateral strength can *fall* as tension rises once a build gets close to its buckling tension, because tension softening of the rim eventually outpaces the extra spoke preload. With the stock rim no catalogue hub gets that close between 90 and 140 kgf, so for the default rim the lines keep rising. The note under the chart states both for whatever pair is on screen.

### Input handling

Everything that feeds the engine is validated. The tension, mode-count and spoke-count menus are built from the same constants (`TDS_OPTIONS`, `MODE_OPTIONS`, `SPOKE_COUNT_OPTIONS`) that the shared-link parser checks against, so a value cannot exist in the menu yet be refused by a link, or the reverse. The four free-typed rim numbers are clamped to a wide fence (`RIM_LIMITS`) and a blank or non-numeric field falls back to its default; the field is rewritten to the value that was actually used. A malformed hash — a stray `%`, a truncated paste, unknown keys — is decoded defensively and each value is validated individually, so a bad link opens the tool on defaults instead of a blank page. The fence is a "this is not a bicycle rim" guard, not a physical-validity guarantee: a large wheel, a soft rim or high tension can push a build past its buckling tension.

### Past buckling

The engine is untouched, and what it computes is true to the model right up to a build's critical tension: lateral stiffness falls to zero there, so lateral strength does too. Beyond it the stiffness goes negative — an unstable wheel, not a weaker one — and near a pole of the Fourier sum F_lat swings through values like −362 kgf and back to a positive number that means nothing (with the stock rim no catalogue hub reaches its buckling tension at any tension the menus offer; a much softer rim typed into the rim fields can). So the tool stops drawing and ranking where the formula stops describing a wheel, and says so rather than hiding it:

- **Notice.** A banner above the page, in both views, names any build past buckling and its critical tension.
- **Headline, bottom line and simplified sentence.** No verdict is issued ("No valid comparison"). Without this a buckled build's negative figure was read by the gap arithmetic as "a dead heat".
- **Tension sweep.** A build's curve is carried down to zero at its buckling tension (dashed, as it is a limit rather than a computed point), a dotted line marks that tension, and nothing is drawn beyond it. The y-range is set by the usable points only. The quoted lead is given out to the last tension where both builds are under the 85% "over" mark, with a note that it grows without bound after that as the weaker build's strength heads to zero.
- **Spread vs strength.** A hub past buckling under the left card's settings is left off the plot and the trend and named in the note.
- **Where the gap comes from.** If any build in the split — either end or an in-between hybrid — is past buckling the split is replaced by an explanation, since a gap measured against a meaningless number cannot be apportioned.

The individual metric cards still print the raw engine figures for a buckled build, with the notice above them.

**Simplified is the default on a narrow screen.** On a bare visit — no hash at all — the tool opens simplified below 700px and full at or above it. The trigger is width rather than device class on purpose: "is this a phone" is not answerable in a browser (an iPhone in landscape and an iPad in portrait are the same number of pixels), whereas "is there room for the full layout" is exactly the question that matters, and it also catches a laptop with a half-width browser window. 700px puts every phone in portrait into simplified and leaves tablets and up on the full view; the PMR page frames this tool at `width:100%`, so the measurement is the real viewport either way.

Any URL carrying state overrides the rule outright — a shared full-mode link opens full on a phone, because reproducing what the sender saw is the whole point of "Share link". The auto-applied mode is also not written into the address bar until the reader touches something, so a phone visitor who copies the link does not silently pass on a decision they never made. When the mode was applied by the rule rather than chosen, a "Show the full breakdown" link sits at the foot of the stage; without it a first-time mobile visitor would see a wheel, a number and a sentence and reasonably conclude that is the whole tool. Choosing the mode by hand retires the hint.

**`#simple` opens simplified mode.** There are two kinds of link into this tool. "Share link" produces the long one — a `key=value` hash that reproduces one exact comparison, hub by hub. `#simple` is the short one: it just names a mode and leaves everything else at its defaults, which is what you want in a link, a QR code, or an iframe `src` when all you need is for the tool to open simplified. It is recognised at load and on `hashchange`, so typing it onto the end of an already-open page works too (`history.replaceState`, which the long form uses, does not fire `hashchange`, so the two never fight). Case-insensitive. A visitor who arrives on `#simple` keeps that URL until they change something — expanding it into a 130-character state blob the moment the page painted would quietly replace the link they were handed. The first interaction unlocks it and normal link-sharing resumes. `#sm=148` / `#sm=157` still open simplified mode with the wheel on the first or second row.

**Shareable link.** "Share link" (the paper-plane button; it opens the device's share sheet where the browser offers one, otherwise copies the link) packs every current setting — both hubs, wheel sizes, spoke gauges, and any advanced rim/tension overrides — into the URL hash, so a copied link reproduces the exact comparison for whoever opens it.

**My wheel.** A reader can save one build (a hub from the list, its wheel size, tension and spoke count) as "My wheel"; it is kept in their own browser only, opens again on their next visit, and is shared with the Wheel Strength Lab, which reads the same record. A link that carries a build always opens as sent; the saved wheel then stays one tap away ("Show my wheel"), and "Forget" removes it. The record format is wheel-physics-core's `js/my-wheel.js`, pasted as `<script id="my-wheel">`. Because this widget is served from `postmillennium-mtb.github.io` inside the PMR page (a different origin from the Lab), it asks that page to store the record over `postMessage` when framed there, and falls back to its own storage anywhere else. Only listed hubs can be saved; there is no custom hub entry. Nothing is sent to any server. On a phone in simplified mode the save prompt is hidden until a wheel is saved, to keep the answer on the first screen.

**Copy result.** The clipboard button copies the comparison on screen as a few plain-text lines, for places that show no link preview, such as a Pinkbike comment: lateral strength and lateral stiffness on separate, labelled lines (they are different properties and can disagree), the build, a credit to Ford's Mode Matrix method, and the share link. The wording is wheel-physics-core's `js/share-text.js`, pasted as `<script id="share-text">` the same way as `build-link.js`, so a result reads the same from the Lab. A build past its buckling tension gets no strength percentage, matching the cards. Example:

```
Lateral STRENGTH (sideways load before the first spoke goes slack): CK Centerlock 157x12 is 20% stronger than CK Centerlock 148x12 (52.5 vs 43.9 kgf).
Lateral STIFFNESS (sideways load per mm of flex, a different property): CK Centerlock 157x12 is 24% stiffer than CK Centerlock 148x12 (162 vs 130 N/mm).
Build: 29", 32 spokes, 120 kgf drive-side spoke tension.
Model: Matthew Ford's Mode Matrix method (Ford 2018, PhD thesis, Northwestern).
https://www.postmillenniumrenaissance.com/wheel-compare/#...
```

**DS tension is set per side, not shared.** It used to be one control for both wheels. That broke once wheel size became independently selectable per side (26–32"): buckling tension drops as a wheel gets larger, so one shared absolute tension was a different fraction of "how close to buckling" on each side whenever the two sizes differed — silently making the larger wheel look stronger or weaker depending on where that shared value happened to fall on its curve, for reasons that had nothing to do with the hubs being compared. Each side defaults to 120 kgf at every wheel size and can be moved independently. Until December 2026, 32" defaulted to 100 kgf, because on the placeholder rim 120 kgf put most of the catalogue near its modeled buckling limit at that size. On the measured TK540 rim a 32", 32H build at 120 kgf sits at 46% of its buckling tension at most, and every catalogue hub is stronger at 120 kgf than at 100 (the CK Centerlock 148x12 at 39.8 vs 34.4 kgf), so the lower default only made 32" wheels look weaker. The one 32" rim specification found, Nextie's Alpha 32 (2026), calls for 110 to 130 kgf. Changing a side's wheel size still resets its tension to that size's default unless you've set that side's tension by hand, in which case your choice is kept.

---

### Look: panels, texture and themes

**DMC-12 (the default).** Brushed stainless and neon, with the panels made to read as panels. The page ground is `#d9dde6`, a cool steel with a whisper of violet; the panels stay white, so panel against page is 1.36:1, up from 1.08:1 when the ground was a near-white `#f7f5f8` and a faint pink hairline was the only edge. Three further changes carry the rest. Panels and controls get real outlines: a panel outline (`--edge`, 1.9:1 against the page) and a stronger control outline (`--edge-strong`, 3.6:1 against white, the 3:1 WCAG 1.4.11 asks of the boundary of a control; selects, number fields and buttons were 1.3:1 before). Panels get a soft lift shadow (`--lift`). And the small gray text that carries most of the labels is darker: `--faint` goes from `#8a93a0` (3.1:1 on white, under the 4.5:1 AA line for 11px type) to `#636c7a` (5.3:1), `--muted` from `#5b6573` to `#4a5462`. Amber, blue, the status colors and the pink accent are unchanged: the side colors carry meaning and the contrast change must not touch them.

**Carpet texture.** The weave behind the panels is US Design Patent 25,495 (Crowe, 1896, "Carpet", expired and in the public domain), the same alpha mask the MTB Patent Atlas header uses (`images/pmr-carpet-1896-mask.png`, byte-identical to that repo's file; provenance in `images/pmr-carpet-1896-SOURCE.md`). Because the mask is ink-opaque and paper-transparent, the color is just a background color: the Atlas fills it white at 8% over a dark header, and here it is the neon accent at 23% over steel. It is a fixed layer beneath the page content (`body::before`, z-index 0 under `.wrap` at 1), so it shows only in the gaps around the panels and never behind text on a panel. Two guards: a theme turns it on by setting `--carpet-mask` and `--carpet-display`, and a theme that does not set them has no such layer at all; and under `forced-colors` it is dropped. Text that sits directly on the page, over the weave, uses its own tokens (`--on-ground-muted`, `--on-ground-accent`, `--on-ground-link`), a notch darker than the in-panel ones, so it stays above 4.5:1 even where the ink is at full strength (4.76:1 and 4.83:1). The tint and strength are `--carpet-color` and `--carpet-alpha`; above about 27% alpha even the darker text drops under 4.5:1.

**Four colour schemes**, cycled by the colour button: DMC-12 (the default), MGB, TR6 and DB5, each named for a car and each set up the same way (page ground, panel and control outlines, lift, text on the page, the two side colours and the carpet weave). **MGB** is British Racing Green, with the brass of the MG badge worked into the weave at 40%, light panels, and ochre for the 148 side. **TR6** is a sage ground with a deeper brass weave at 40% and tan leather for the 148 side, which keeps the page from reading yellow. **DB5** is California Sage, the Aston Martin's grey-green, as a mid-tone ground with a Silver Birch weave, Dubonnet red for the 148 side and Midnight Blue for the 157 side; red against blue stays distinguishable for colour-blind readers where green against ochre does not. The two side colours in every scheme were checked by number on 2026-12-22 (OKLab ΔE×100 at least 15 for normal vision and 8 under simulated deuteranopia, protanopia and tritanopia; side colours at least 3:1 on the panel, side text colours at least 4.5:1). Three shades changed then: DMC-12's amber went from #e69f00 to #c28600 (it was 2.3:1 on white, too faint for chart dots and lines), TR6's tan from #a8541e to #be5f22 and its text shade from #7d3a10 to #964613 (the tan and the green were too close under protanopia, ΔE 6.0), and DB5's two text shades to #7a1928 / #1a3260 (protanopia ΔE 7.9 to 10.3). The page text on each ground was checked above 4.5:1 on the weave's strongest pixel; the dark MGB ground uses light text, and the header buttons and footer links get a light focus ring there (`--on-ground-focus`). The DMC-12 block is also on `:root`, so a theme that omits a token falls through to DMC-12 rather than to a neutral default: any new theme must restate every token, not just the colors it wants to change. Links saved with `th=mgb` open the new MGB.

## Theory and source code

### The Ford (2018) Mode Matrix method

The physics engine is a direct JavaScript port of **Matt Ford's open-source `bike-wheel-calc` library**, available at [github.com/dashdotrobot/bike-wheel-calc](https://github.com/dashdotrobot/bike-wheel-calc).

Ford's method treats the bicycle wheel as a curved beam (the rim) supported by an elastic foundation (the spoke bed). Deflection under an arbitrary load is solved by expanding the response into Fourier modes — mathematically, a sum over "shapes" the rim can deform into — and computing how stiff the wheel is against each shape. The total compliance at any point is the sum of compliances across all modes. The more modes included, the more accurate the result; the widget defaults to N = 24, at which point the answer has converged to better than 0.1%.

The core reference is:

> Ford, M.T. (2018). *Reinventing the Wheel: Stress Analysis, Stability, and Optimization of the Bicycle Wheel.* PhD thesis, Northwestern University. Available via: [github.com/dashdotrobot/phd-thesis](https://github.com/dashdotrobot/phd-thesis)

### Where this widget's copy of the engine comes from

This widget is a single **HTML** file — the whole thing (markup, styling,
and the physics math itself) ships as one page with no server behind it.
The math it runs is **JS** (JavaScript — the programming language a web
page runs inside the visitor's own browser). But the math wasn't written
from scratch in JavaScript: it's a port of Ford's original Python, and
keeping that port honest is a separate repo's job, not this one's.

**[wheel-physics-core](https://github.com/postmillennium-MTB/wheel-physics-core)**
holds both halves side by side: Ford's original `bike-wheel-calc` library,
copied over unmodified and still in Python, and a JS port of it written to
match. Every time that JS port changes, an automated check called **CI**
(Continuous Integration — a script that runs on its own the moment code is
pushed, rather than only when someone remembers to run it by hand)
recomputes the same hub geometries both ways — once through the real
Python, once through the JS — and fails loudly the moment they disagree.
That check is what "validated" means throughout this document: not
eyeballed once, but re-proven automatically on every single change to the
engine, forever, not just at the two dated snapshots below.

This widget's own `<script id="engine">` block (in `index.html`) is a
copy of that already-checked JS file, taken at wheel-physics-core commit
`1e81384` (2026-10-24, discrete-spoke strength and buckling) and last
re-synced at `4aff90a` (2026-12-11, rim radius ERD/2 + 3.5 mm), with Ford's
license notice added from `05179df` (2026-12-22, no numbers changed). Later core
additions (taco estimate, per-spoke and torque output, insight outputs) are
used only by the Lab and are not in this copy; they left the outputs this
widget shows unchanged. `.github/workflows/core-sync.yml` checks the copy
on every push to `main`, every pull request and once a week:
`tools/check-core-sync.mjs` runs
the widget's engine and the core's current `js/engine.js` on all 30
catalogue hubs at 26 builds and fails if any number the widget uses
differs (to 1e-9, relative). It also requires the pasted
`<script id="build-link">` to equal the core's `js/build-link.js`, and the
engine block to carry the core's license notice. When it fails, re-sync the
copy from the core. The same workflow runs `tools/check-readme-numbers.mjs`,
which recomputes the figures quoted in this README with the page's own
engine. To run it locally:
`node tools/check-core-sync.mjs <path to a wheel-physics-core checkout>`. The Python itself never runs
when someone opens this page — only the pre-checked JavaScript does; the
Python's only job is sitting in wheel-physics-core as the thing the JS gets
checked against, ahead of time, before a copy of it ever ships here.
`MTB-wheel-lab` (PMR's other wheel tool) pulls the exact same JS from the
exact same source, which is what keeps the two tools' numbers from quietly
drifting apart the way they once had.

### Exact library functions reproduced

The computed metrics correspond to specific functions in the Ford library:

| Widget metric | Library function | Key settings |
|---|---|---|
| Tension ratio NDS/DS | `BicycleWheel.apply_tension(T_right=T_DS)` | Equilibrium balance |
| Lateral stiffness K_lat | `theory.calc_lat_stiff()` | N=24, smeared spokes, tension softening, no radial coupling, r0=False |
| Radial stiffness K_rad | `theory.calc_rad_stiff()` | Same settings |
| Critical buckling tension T_c | `theory.calc_buckling_tension_modematrix()` | N=24, fully-discrete spokes, coupled, r0=False |
| Strength F_lat, F_rad | built from `ModeMatrix` and `Spoke.calc_tension_change` (the library has no strength function) | N=24, fully-discrete spokes, coupled, tension=True, r0=False |

"Smeared spokes" (the Smith–Pippard approximation) replaces the discrete spoke pattern with a continuous elastic foundation of equivalent stiffness. The two stiffness figures still use it. Strength and buckling tension use Ford's fully-discrete model instead, where each spoke sits at its own rim angle with its own direction, and lateral and radial deflection are coupled. That is the model the strength figures depend on most: in the October 2026 check (wheel-physics-core, `validation/strength/`), the smeared shortcut differed from it by −49% to +16% on lateral strength, with the large errors close to buckling. Discrete buckling tension runs 4–11% below the smeared linear estimate the widget used before.

### Model assumptions and their implications

Every analytical model makes simplifying assumptions. The ones that matter most for this widget are listed here explicitly, with their practical consequences.

**Rim radius.** Spoke geometry and the rim beam both sit at R = ERD/2 + 3.5 mm, which is 306 mm on the 29" ERD of 605 mm. That is the rim radius Matthew Ford's own [wheel simulator](https://bicyclewheel.info/wheel-simulator/) uses for a 622 mm rim, and close to the 304 mm of his thesis research wheel, a 700C Sun-Ringle CR18 measured at the bottom of the rim section (Ford 2018, Appendix B, Table B.1). In Ford's model the spokes attach at the same radius as the rim beam, so one number sets both. Until December 2026 the widget used ERD/2 + 11 mm (313.5 mm at 29"), described as the rim's structural centroid "per Ford §3.2". That section of the thesis is his acoustic test procedure and gives no such figure, and 313.5 mm sits outside a 29" rim's 311 mm bead seat, where no part of the rim's cross-section can be. The change raised every K_lat by about 8%, every T_c by about 5% and every F_lat by 3 to 4%; tension balance and the gaps between the two standards barely moved (the default pair's lateral-strength lead stayed at 20%). The 3.5 mm is fixed for all rims in the widget, as the 11 mm was.

**Effective rim diameter (ERD) by wheel size.** The widget holds one ERD per wheel size, taken from manufacturer spec pages. The numbers set the spoke length and bracing angle. A rim of the same nominal size can differ by several mm, and 5 mm of ERD moves F_lat by about 1% and K_lat by about 2.6% (29 in, 28 spokes, 120 kgf; wheel-physics-core's input check). Until November 2026 the table was 534 / 559 / 600 / 667 mm with no source.

| Wheel size | ERD (mm) | Source |
|---|---|---|
| 26" | 538 | DT Swiss FR 560 TR Disc, manufacturer spec: [dtswiss.com](https://www.dtswiss.com/en/components/rims-mtb/free-ride/fr-560) |
| 27.5" | 567 | Tenet Coven AL: [ridetenet.com](https://www.ridetenet.com/products/coven-al-rim) |
| 29" | 605 | Tenet Coven AL: [ridetenet.com](https://www.ridetenet.com/products/coven-al-rim) |
| 32" | 649 | Reserve 30\|XC: [reservewheels.com](https://reservewheels.com/products/30-xc) |

**Smeared spokes (stiffness only).** K_lat and K_rad use the continuous spoke foundation, which is accurate when the circumferential spoke spacing is small relative to the rim's characteristic deformation length. Strength and buckling tension do not; see above.

**No spoke offset.** The model assumes the spoke nipple sits at the rim's shear center (b = 0). For most double-wall MTB rims, the offset is small and its effect on overall stiffness is negligible.

**No warping stiffness.** The rim's warping constant I_warp is set to zero, consistent with the library's default for thin-walled closed sections where warping is suppressed.

**No shear center offset (y0 = 0).** The rim is treated as having its shear center at the centroid. For symmetric rims this is exact; for C-channel profiles it introduces a small error.

**3-cross lacing, fixed.** Lacing pattern is not currently a user parameter. The crossing angle is computed as (2π / (Ns/2)) × 3 for both sides.

**Steel spokes, E = 210 GPa.** Titanium or carbon spokes would require a different Young's modulus. The widget does not support non-steel spokes.

**3-cross lacing only.** Every build is laced 3-cross on both sides; the engine fixes it and there is no lacing control. Many MTB rear wheels are laced 2-cross on one or both sides. On the default CK Centerlock pair (29", 32H, 120 kgf), 2-cross reads about 9% higher in lateral stiffness and about 2.5–2.7% higher in lateral strength, with tension balance almost unchanged (wheel-physics-core `validation/audit-check-2026-12-25/`).

**Straight-gauge spokes only.** Each spoke's diameter is constant along its full length. Real butted spokes (e.g. 2.0–1.5–2.0) have thicker ends than their nominal middle gauge, giving them higher effective axial stiffness than a straight-gauge spoke of the same nominal diameter. This mainly affects F_lat at thin gauges — see the caution under "Lateral strength F_lat" below.

---

## What each metric means

### Tension balance (NDS/DS ratio)

The most fundamental constraint on a dished rear wheel. Because the rim sits closer to the non-drive-side (NDS) flange on a cassette hub, the NDS spokes run at a steeper lateral angle. To keep the rim centered axially, the NDS spokes must therefore carry less tension than the drive-side (DS) spokes — the ratio is set by geometry alone, not by the builder.

**How it is calculated.** The widget applies the tension equilibrium condition from Ford §2.3: axial force balance requires T_NDS / T_DS = sin(α_DS) / sin(α_NDS), where α is the lateral angle of each spoke. This is identical to `BicycleWheel.apply_tension(T_right=T_DS)` in the library, and it agrees with the library to floating-point precision.

**What the number means.** A ratio of 66% means the NDS spokes carry 66 kgf for every 100 kgf on the DS. Wider axles (157 vs 148) push the flanges further apart and typically improve the ratio, because the NDS offset increases relative to the DS offset. Larger flange diameters can raise it further.

**Editorial note on thresholds.** The widget displays the ratio without a pass/fail line. Dished MTB rear wheels in this dataset land between 56–83% under standard conditions. The often-cited "80% target" appears in wheel building guides as a quality aspiration, not a structural requirement from Ford's analysis, and most production Boost hubs do not reach it. Labeling builds below 80% as "failing" would flag the majority of wheels in common use; this widget instead lets the numbers speak.

### Does the ratio change with wheel size (27.5" vs 29")?

Yes, but only very slightly — wheel size is a minor, second-order effect on this particular metric. Running the actual engine across all four wheel sizes on a few different hubs:

| Hub | 26" | 27.5" | 29" | 32" | spread |
|---|---|---|---|---|---|
| CK Centerlock 157x12 | 71.87% | 71.83% | 71.78% | 71.74% | 0.13 pp |
| Project 321 G3 157x12 | 83.25% | 83.22% | 83.19% | 83.16% | 0.09 pp |
| DMR Zone Centerlock 148x12 | 55.66% | 55.62% | 55.58% | 55.53% | 0.13 pp |

(32H, 2.0 mm spokes, 100 kgf DS, sourced ERDs (538 / 567 / 605 / 649 mm), re-run 2026-12-11 with the
rim radius at ERD/2 + 3.5 mm; the CK row on 2026-12-23 with its current dimensions.
Project 321 G3 157x12 reads higher than the 81.6% this table
showed before the October 2026 correction to that hub's offsets.)

So going from 27.5" to 29" moves the ratio by roughly 0.04 percentage points — essentially nothing next to the tens-of-points spread you see just from switching hubs. The mechanism is real (larger wheel radius → both spoke bracing angles shrink slightly, and they don't shrink at exactly the same rate when the two flanges differ in offset or PCD, so the ratio drifts a hair), but it's swamped by hub geometry.

Worth noting: wheel size matters much more for the other three metrics — K_lat, F_lat, buckling tension — because those depend on absolute spoke length and rim stiffness, not just the angle ratio. The line below about "hub geometry and wheel size matter as much as axle width" is about K_lat, a stiffness, not tension balance.

### Lateral stiffness K_lat (N/mm)

How hard it is to push the rim sideways at the contact patch with a unit force. Higher is stiffer. Under the Mode Matrix method, the value accounts for both the rim's resistance to bending and torsion and the spoke bed's resistance to lateral displacement. The tension-softening effect — whereby pre-tension in the spokes actually reduces lateral stiffness slightly via hoop compression — is included.

Across the 30 hubs in this dataset at standard build conditions (29 in, 32H, 2.0 mm spokes, 100 kgf DS tension, DT Swiss TK540 rim), K_lat ranges from **105.9 to 144.8 N/mm for 148** builds and **122.1 to 177.7 N/mm for 157** builds. The variation within each standard is as large as the difference between standards — meaning hub geometry and wheel size matter as much as the axle width.

### Lateral strength F_lat (kgf)

The sideways load at the rim contact patch at which the first spoke on the low-tension side reaches zero pre-tension. This is the onset of spoke slack, not wheel collapse. Beyond this point, the slack spoke can no longer resist rim motion; repeated loading in this regime leads to fatigue and eventual wheel failure.

**This is not a library output.** The Ford library computes stiffnesses and buckling loads; it does not define a "lateral strength" in this sense. The widget builds it from the library's own routines, in Ford's fully-discrete model:

1. Assemble the wheel's stiffness matrix with `ModeMatrix` (rim plus every spoke at its own rim angle, lateral and radial coupled, spoke tension included).
2. Apply a 1 N sideways point load at a spoke's rim point and solve for the rim's deflection.
3. Get every spoke's tension change from that deflection, `ΔT = −(EA/L)·(n·d)` (`Spoke.calc_tension_change`).
4. F_lat = the smallest load that brings any spoke to zero tension, `min(T / |ΔT|)`, over loads at each of the four spokes in one lacing period, in both directions.

The side whose spoke goes slack first is reported on the widget. wheel-physics-core runs the same steps in Ford's Python and checks the widget's engine against it to floating-point precision. This is a linear model up to first slack. The actual load at which a spoke first goes slack in a real wheel may differ due to spoke bedding, nipple friction, and local load concentration. Use it as a relative comparison between the two builds, not as an absolute failure prediction.

**Thinner NDS spokes.** Before October 2026 the widget used a smeared shortcut, `F_lat = K_lat × T·L / (EA·|n_u|)` for the governing spoke, which made F_lat rise without limit as the NDS spoke got thinner. Ford's discrete model shows a much smaller rise. For the CK 148 at the standard build below (29", 32H, 100 kgf DS), thinning the NDS spokes from 2.0 to 1.5 mm takes F_lat from 37.6 to 40.5 kgf, and to 43.3 kgf at 1.2 mm, while K_lat falls from 133.6 to 97.9 to 80.5 N/mm: the wheel gets 27 to 40% less stiff while its first-slack strength rises 8 to 15%. (On the earlier 50 / 150 / 22 placeholder rim, see "Rim defaults" below, F_lat fell slightly instead, 21.5 to 21.1 to 19.3 kgf, because that rim put the wheel close to buckling.) The model still assumes straight-gauge spokes (a butted spoke's thicker ends make it stiffer than its middle gauge suggests), and it has no yield or fatigue term: at fixed tension, thinning a spoke raises its stress roughly as `1/d²`.

### Radial strength F_rad (kgf)

The downward load at the contact patch at which the first spoke reaches zero pre-tension. Computed the same way as F_lat, with a radial point load in place of the sideways one.

### Buckling tension T_c (kgf)

The spoke tension at which the rim becomes elastically unstable — it would buckle laterally ("taco") rather than simply deflect. Ford §5 derives this from the tension at which the wheel's stiffness matrix becomes singular. The widget uses the library's discrete-spoke version (`calc_buckling_tension_modematrix(smeared_spokes=False, coupling=True)`), so it comes from the same matrices as the strength figures; until October 2026 it used the smeared linear approximation (`calc_buckling_tension(approx='linear')`), which reads 4–11% higher.

The table shows two representations of T_c:

- **T_c avg** — the critical average radial spoke tension, which is the quantity directly computed by the Ford method. This is the natural output of the library.
- **T_c as DS** — the equivalent DS tension at the buckling point, derived by scaling: T_c(DS) = T_c(avg) × (T_DS / T_avg). This is the number a builder can compare to their tensiometer.

**The "Used" column** is current average tension ÷ T_c avg, expressed as a percentage. The ✓ / ! / ✕ thresholds (below 70% / 70–85% / above 85%) are this widget's editorial choice for a comfort margin. They are not thresholds defined in Ford's analysis. The critical buckling tension is always a theoretical maximum under idealized conditions; real wheels should be built well below it.

---

## Hub geometry data

### Source and confidence

Hub flange dimensions — center-to-flange offsets (DS and NDS) and flange pitch circle diameters — are compiled from **manufacturer documentation and published specifications**. All values are in millimeters.

### Primary source documents

The documents behind every entry in this catalogue. They are the maker's own for 27 of the 30 hubs. Hadley has no website of its own, so its two hubs come from Balle Racing, the shop that sells them online. The DT Swiss 350 148 comes from a published hub chart. DMR no longer lists the Zone 148, so its link is a dealer's page. The Wheel Strength Lab's HUB SPECS tab shows the same links hub by hub, and wheel-physics-core's `validation/hub-double-check-2026-12-22/` compares every hub with its first source and, for 23 of them, a second one.

| Source | Covers | Link |
|---|---|---|
| KOM, *2023v8.0 Hub Spoke Offset, Pitch Circle Diameter and Spoke Seat Offset for KOM Xeno Hubs* | Both KOM Xeno entries | [PDF](https://a57737a1-faee-44f3-9d3e-369eef96078a.filesusr.com/ugd/f3b2d6_b44b975756194f24bea35c5b5da6b68a.pdf?index=true) |
| Hope Technology, *Pro5 PCD — J-Bend, 2025* | Both Hope Pro5 entries, and the 2026-09 correction below | [PDF](https://www.hopetech.com/webtop/modules/_repository/1/documents/Pro5_PCD_J_Bend_2025.pdf) |
| DT Swiss, 350 hub data via the DT spoke calculator | DT Swiss 350 157 entry (the version from 2021) | [spokes-calculator.dtswiss.com](https://spokes-calculator.dtswiss.com) |
| Velodrop, *DT Swiss MTB Classic Hub Dimensions*, "2021+" row | DT Swiss 350 148 entry (the version from 2021) | [chart](https://velodrop.com/resources/hubs/dt-swiss-mtb-classic-hub-dimensions/); same figures at [Fair Wheel Bikes](https://www.fairwheelbikes.com/dt-swiss-350-j-bend-boost-disc-rear-hub.html) |
| DMR Bikes, Zone rear hub product pages | Both DMR Zone entries | [157 Super Boost](https://dmrbikes.com/products/dmr-zone-super-boost-rear-hub); for the 148, [Winstanleys Bikes](https://winstanleysbikes.co.uk/dmr-zone-rear-hub) |
| OneUp Components, rear hub product pages | OneUp 148 entry / OneUp 157 entry | [148x12](https://www.oneupcomponents.com/products/rear-hub) · [157x12](https://www.oneupcomponents.com/products/rear-hub-157x12) |
| e*thirteen, *Sidekick Hub Dimensions for Wheelbuilding* | Both e*thirteen Sidekick entries | [support.ethirteen.com](https://support.ethirteen.com/hc/en-us/articles/29875435477787-Sidekick-Hub-Dimensions-for-Wheelbuilding) |
| Chris King, *Boost Gen4 Hubsets* manual | Both CK Centerlock entries; see "Chris King publishes two sets" below | [PDF, page 21 (157) and 22 (148)](https://cdn.shopify.com/s/files/1/2920/2114/files/Chrisking_Boost_manual_r2.pdf?v=1738712697#page=21), from the [support page](https://chrisking.com/pages/support) |
| Onyx, rear hub product pages (Center Lock versions) | All three Onyx entries | [MFU 148](https://onyxrp.com/store/mtb-hubs/onyx-mtb-mfu-boost-cl-ms-148-12-thru-bolt-rear-hub/) · [MFU 157](https://onyxrp.com/store/mtb-hubs/downhill-superboost-bike-hubs/onyx-mtb-mfu-cl-ms-157-12-thru-bolt-rear-hub/) · [Vesper 157](https://onyxrp.com/store/mtb-hubs/downhill-superboost-bike-hubs/onyx-vesper-mtb-dh-cl-ms-157-12-thru-bolt-rear-hub/) |
| Spank, *Hex-Drive Hubs Dimensions* | Both Spank Hex J-Type entries | [PDF](https://cdn.shopify.com/s/files/1/2363/5997/files/SPANK_IND_-_HEX_DRIVE_HUBS_Dimensions.pdf?v=1616377620), from the [product page](https://spank-ind.com/products/spank-hex-j-type-rear-hub) |
| Project 321, *G3 & RG3 Hub Dimension Chart* | Both Project 321 G3 entries | [PDF](https://cdn.shopify.com/s/files/1/0692/1273/3715/files/G3-RG3-Hub-Dimensions.pdf?v=1773754986), from the [technical guides](https://project321.com/pages/technical-guides) |
| Industry Nine, *Mountain 6 Bolt Rear* | Both I9 Hydra 6-Bolt entries | [PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/6bmtnrr-112022.pdf), from [Hydra support](https://industrynine.com/pages/support-hydra) |
| Industry Nine, *Mountain Centerlock Rear* | Both I9 Hydra Centerlock entries, and the 2026-12 correction below | [PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/clmtnrr.pdf), from [Hydra support](https://industrynine.com/pages/support-hydra) |
| Industry Nine, *1/1 Mountain 6 Bolt Rear* | I9 1/1 148 entry | [PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/1-1mtn6brr.pdf), from [1/1 support](https://industrynine.com/pages/support-1-1) |
| Erase, *Geometry Chart*, V2 J-Bend MTB IS | Both Erase entries, and the 2026-12 correction below | [erasecomponents.com](https://www.erasecomponents.com/geometrychart) |
| Balle Racing, Hadley's retail site | Both Hadley entries | [148 Center Lock](https://www.balleracing.com/hadley-148mm-x-12mm-boost-rear-hubs/silver-boost-center-lock-148mm-x-12mm-shimano-hg) · [157 6-bolt](https://www.balleracing.com/hadley-157mm-x-12mm-thru-axle-rear-hubs/hadley-rear-silver-157mm-x-12mm-thru-axle-hub) |

The KOM link is a direct file URL from KOM's site and carries a generated filename, so it is the kind of link that rots; the document is identified above by its full title and version (2023v8.0) so it stays findable if the URL moves. The Shopify PDF links (Spank, Project 321, Industry Nine) can move the same way, so each row also links the maker's page that lists the file.

No measurements in this dataset were taken with calipers by the widget author. Hub geometry is inherently difficult to measure and varies slightly between production batches. If you have caliper measurements from a specific hub and they differ from the values here, the measured values should be considered more reliable. The widget accepts any geometry values via the advanced panel if you want to compare directly.

**Correction (2026-12), Industry Nine and Erase.** Sixteen entries had no source recorded. On 2026-12-22 each was compared with the document listed above (wheel-physics-core's `validation/hub-source-check-2026-12-22/`): 13 matched exactly and three did not, so those three now use the maker's figures, in this widget, the Wheel Strength Lab and wheel-physics-core together. The I9 Hydra Centerlock 157x12 had a drive-side offset of 28 mm; Industry Nine's sheet gives 29. The two Erase hubs had their flange diameters the wrong way round; Erase's chart gives 50 mm on the drive side and 56 mm on the non-drive side. At the default build (29", 32H, 2.0 mm, 120 kgf DS) the I9 goes from 49.1 to 51.4 kgf lateral strength (+4.6%) and from 171.2 to 174.1 N/mm lateral stiffness (+1.7%). The Erase hubs change by less than 1% in both.

**Disc mounts in the Onyx and Hadley entries.** The makers sell some of these hubs in more than one disc version with different flange figures. The three Onyx entries are the Center Lock versions; the Hadley 148 is the Center Lock version and the Hadley 157 the 6-bolt one.

**Chris King publishes two sets of figures for the 157.** The CK Centerlock 157x12 entry uses the ones in Chris King's *Boost Gen4 Hubsets* manual ([page 21](https://cdn.shopify.com/s/files/1/2920/2114/files/Chrisking_Boost_manual_r2.pdf?v=1738712697#page=21)): 28.8 mm drive side, 40.3 mm non-drive side. Four shops and a hub chart give the same. Chris King's [product page](https://chrisking.com/products/superboost-centerlock-rear) says 28.6 and 42.6 mm instead; this widget used those from 2026-12-21 to 2026-12-23. The flange diameter is 57.4 mm in both. At the default build (29", 32H, 2.0 mm, 120 kgf DS) the product page's figures would give 50.5 kgf lateral strength in place of 52.5 and 172.2 N/mm lateral stiffness in place of 161.8. The 148x12 entry matches both the manual (page 22) and its product page. The evidence for each set is in wheel-physics-core's `validation/hub-double-check-2026-12-22/`. No hub was measured, so a caliper reading of this one would be especially useful.

**DT Swiss: both entries are the version made from 2021 on.** DT changed the 350's flanges in 2021. The 6-bolt 148 went from 58 / 52 mm (non-drive / drive) and 36.6 / 23.3 mm offsets to 60 / 50.5 and 36.6 / 23.4; the 157 went from 58 / 52 and 41.0 / 26.7 to 60 / 50.5 and 41.1 / 27.9. Until 2026-12-23 the 148 entry here was the older version, so the pair compared two generations of the hub. The older 148 differs by less than half a percent in lateral strength and in lateral stiffness.

The 157 comes from DT's own spoke calculator, which is where DT publishes this data. Left maps to the non-drive side and right to the drive side, and DT's data carries its own confirmation of that: alongside the two flange offsets it gives a "mid-flange offset" of −6.6 mm toward the left for the 157. The midpoint between flanges computes to (41.1 − 27.9) / 2 = 6.60 mm toward the left from the stored values, matching DT's figure. That only works if the offsets are measured from hub centre, which is what this model needs, so the mapping is confirmed by the source rather than assumed from it. The 148's 2021 figures come from a hub chart and a shop listing that agree on all four numbers, and a second shop that gives the same flange diameters.

**Both entries are the 6-bolt variant, and the name says so for a reason.** DT's Center Lock 350 has different flange diameters from the 6-bolt at the same axle width — the same trap that produced the Hope Pro5 error recorded below, where the right axle width was read off the wrong row. Any future DT addition needs the right disc interface and the right generation as well as the right width.

**Why this pair matters beyond its numbers.** Until these were added, every hub in this catalogue was a premium aftermarket or boutique product. The DT Swiss 350 is the highest-volume hub in mountain biking and is what a large share of readers are actually riding. Its presence makes the ranges below less a description of what specialist hubs do and more a description of the field.

**Addition (2026-09), KOM.** The two KOM Xeno rear hubs were taken from KOM's own technical document *"2023v8.0 Hub Spoke Offset, Pitch Circle Diameter and Spoke Seat Offset for KOM Xeno Hubs"* ([PDF](https://a57737a1-faee-44f3-9d3e-369eef96078a.filesusr.com/ugd/f3b2d6_b44b975756194f24bea35c5b5da6b68a.pdf?index=true)), which lists "Spoke PCD Left & Right", "Flange Offset Left" and "Flange Offset Right" per model. Left maps to the non-drive side and right to the drive side; the document's own front-hub rows confirm that reading, since they place the left flange *closer* to centre (23.5 mm vs 34.0 mm), which is only correct if left is the disc side. KOM publishes identical geometry for the 28-hole and 32-hole versions of each model, so one catalogue entry covers both — spoke count is a separate control in the widget and is not baked into the hub entry.

**These two hubs are straight-pull.** KOM states that every Xeno version uses straight-pull spokes, and the document is explicitly written for straight-pull spoke calculators. Every other hub in this catalogue is J-bend. The model does not distinguish between the two: a spoke is a line from a point on the flange pitch circle to a point on the rim, so the stiffness, tension and buckling figures for the KOM rows are computed on the same basis as every other row and are directly comparable. What the model does not capture is where the two differ in practice — fatigue life at the spoke-hub interface, which is the J-bend elbow's characteristic failure point and does not exist on a straight-pull hub. Read the KOM rows as geometry, not as a verdict on durability.

The same document lists a "Spoke Offset Left & Right" of 0.5 mm, its spoke *seat* offset. This model has no input for it: the Mode Matrix treats each spoke as attaching at a point on the flange pitch circle, so a 0.5 mm lateral offset of the seat from the flange plane is not represented. At that magnitude the effect is far below the batch-to-batch variation in the rest of this dataset, but it is unmodelled rather than accounted for, and is recorded here as such.

**Addition (2026-09), Hope 150 converted to 157.** Hope's PRO5 Rear 150 6 Bolt accepts a normal wide-range cassette and converts to 157x12 with 3.5 mm endcaps per side, so it is listed on the 157 side. Its geometry is entered unchanged from Hope's 150 row (28.0 / 26.8, PCD 57 / 59): symmetric endcaps widen the axle without moving the shell relative to hub centre, and the rim still centres on that same point, so the flange offsets the model needs are the ones Hope publishes for the 150. Nothing about the conversion needs to be recomputed.

What the conversion *does* change is the cassette's position relative to the frame. Symmetric caps leave the cassette where it sat on the 150, so a converted hub does not inherit a native Super Boost chainline, and frame and drivetrain clearance should be checked against the specific bike rather than assumed from the axle width. That is a fitment question, not a structural one, and it sits outside what this widget computes — but it is the reason a converted 150 and a native 157 SB were two different rows here rather than interchangeable ones.

**Removal (2026-09).** The Hope Pro5 150→157 conversion entry described above has been removed from the catalogue. At 95.8% NDS/DS ratio it sat well clear of every other 157 in this dataset (next-highest is 83.2%, Project 321 G3 157x12) — not because it is an exceptionally well-balanced conventional 157 build, but because a 150 shell converted with endcaps is barely dished to begin with, which is a different thing to measure than the rest of this table compares. Left in, it skewed the 157 side's range and made the tension-balance comparison read as a recommendation for a build that isn't really a "157" in the sense the rest of the catalogue means. The sourcing and correction history above is kept as a record of the work already done on this hub, in case it's ever reintroduced with that context attached.

**Addition (2026-09), OneUp.** The two OneUp Components rear hubs were added from OneUp's own published product-page dimensions ([148x12](https://www.oneupcomponents.com/products/rear-hub), [157x12](https://www.oneupcomponents.com/products/rear-hub-157x12)), which are given in spoke-calculator form (PCD-L / Flange Dist-L / PCD-R / Flange Dist-R). Left maps to non-drive side, right to drive side, and "PCD" is the flange pitch circle diameter this dataset calls `pds`/`pnds`. One thing to note when reading these two rows: OneUp's published NDS offset is *smaller* on the 157 (35.0 mm) than on the 148 (38.0 mm), which is the reverse of the pattern in every other hub pair here. That is what the manufacturer publishes and it is recorded unaltered, but it means the OneUp 157's advantage over the OneUp 148 shows up as tension balance (74.3% vs 60.7%) rather than as lateral stiffness, where it is actually the lower of the two. Caliper measurements confirming or contradicting these figures are welcome.

**Addition (2026-09), e\*thirteen.** Two entries came from e\*thirteen's own support-article dimension table, *"Sidekick Hub Dimensions for Wheelbuilding"*: **Sidekick Rear MTB Hub V2 148x12 Boost** (part numbers HB5UKA-204 through -209) and **Sidekick Pro Rear MTB Hub V2 157x12 Superboost** (HB5UKA-222, -223, -226, -227). The same article also lists a non-Pro "Sidekick Rear MTB Hub V2 157x12 Superboost" (HB5UKA-210 through -215) with identical published geometry to the Pro version — it was left out simply because it wasn't the one asked for, not for any data reason, and it can be added later without new sourcing work if wanted.

The article's table gives "Flange Diameter Left/Right" and "Center to Flange Left/Right" per model, with no column stating which side is drive vs non-drive. Left is entered as non-drive and right as drive, and the table's own front-hub rows confirm it, as KOM's do: they put the left flange closer to centre (22.5 mm vs 36 mm), which is only correct if left is the disc side.

Both Sidekick entries share one flange diameter, 60 mm on both sides — geometry contributes to the tension-balance ratio only through the two *offsets* on these hubs, not through a pitch-circle difference the way it does on, say, DT Swiss or Project 321.

**Known correction (v2).** The Hope Pro5 150/157 geometry in v1 of this widget was incorrect (nds = 28.0 mm, sourced in error). The corrected value (nds = 39.6 mm) is used in v2. This correction substantially changes the results for this hub: with the wrong geometry, the 148 version appeared stiffer than the 157, which created an interesting counter-narrative; with the correct geometry, the 157 is stiffer as expected from physics. The v1 repo and its validation artifacts should not be used as reference.

**Root cause of that correction, identified 2026-09.** Hope's own PCD chart (*Pro5 PCD — J-Bend, 2025*, [PDF](https://www.hopetech.com/webtop/modules/_repository/1/documents/Pro5_PCD_J_Bend_2025.pdf)) shows where the v1 number came from:

| Hope row | PCD NDS / DS | Flange offset NDS / DS |
|---|---|---|
| PRO5 Rear 150 6 Bolt | 57 / 59 | **28.0** / 26.8 |
| PRO5 Rear 157 SB 6 Bolt | 57 / 59 | **39.6** / 27.0 |

The v1 value sat on the *150* row, not the *157 SB* row. Hope ships those as two separate hubs with materially different geometry, and the v1 entry name — "Hope Pro5 150/157" — is what invited the slip. The entry was renamed "Hope Pro5 157 SB 6 bolt" for that reason, and is now "Hope Pro5 6-Bolt 157x12" after the 2026-11 rename of every hub to the 148x12 / 157x12 style.

**The 150 row is not irrelevant to the 157 side, though — which is the subtler half of this.** Hope's 150 shell converts to 157x12 with 3.5 mm endcaps per side, so it is a real 157x12 option, and it was added to the catalogue in its own right as "Hope Pro5 150 6 bolt (157 conv)" (since removed as an outlier — see "Removal (2026-09)" above). The v1 error was therefore not "used a 150 hub, which has no business here"; it was collapsing two genuinely different 157-capable Hope hubs into one entry and attaching the wrong geometry to the wrong name. Both belonged, as separate rows with separate numbers. A catalogue name that merges two axle standards is a latent sourcing bug precisely because the merge hides a real distinction rather than inventing a fake one.

While checking this, the Pro5 **148** entry was verified against the same chart and is correct as stored (35.0 / 22.6, PCD 57 / 59). Its NDS PCD is 57 because this is the 6-bolt version; Hope's *centerlock* Pro5 148 uses 51. Any future Hope addition needs the right disc-interface row, not just the right axle width.

### What is in the catalogue, and what is deliberately not

The catalogue holds rear hubs whose freehub takes a current wide-range MTB cassette — HG, XD or Microspline, 11- or 12-speed. That is the inclusion rule, and it exists so that every pairing the widget can produce is a choice a rider could actually make. A hub that reaches one of the two axle widths through the manufacturer's own endcaps counts as that width under this rule — Hope's 150 shell converted to 157x12 was catalogued on that basis before being pulled as an outlier (see "Removal (2026-09)" below). The *DH* version of that same shell is excluded below regardless, on the cassette rule. Front hubs are out of scope entirely; the tool compares rear axle standards, and the manufacturer documents cited above list front hubs alongside rear ones, so this is worth stating rather than assuming.

**Downhill-driver hubs are excluded on purpose.** Several manufacturers publish a DH version of a rear hub that takes only a 7- or 8-speed downhill cassette. These are not omissions and should not be added:

| Hub | Flange offset NDS / DS | PCD NDS / DS | Tension ratio | K_lat |
|---|---|---|---|---|
| KOM Xeno Rear Downhill 157 | 35.0 / 34.0 | 46.0 / 46.0 | 97.2% | 156.5 |
| Hope PRO5 Rear 150 DH 6 Bolt | 33.0 / 33.0 | 60.0 / 64.0 | 100.2% | 148.0 |
| Hope PRO5 Rear 148 DH 6 Bolt | 28.5 / 28.5 | 60.0 / 64.0 | 100.2% | 114.9 |

Computed at the same standard build conditions as the catalogue table below, from the manufacturer documents already cited. The two Hope rows exceed 100% because their flange offsets are equal while the drive-side PCD is the larger of the two (64 vs 60), which leaves the non-drive spokes at fractionally the shallower angle — a hair past undished, in the direction opposite to every other rear hub here.

Their geometry is genuinely remarkable — a DH driver is short, which frees the drive-side flange to move outboard until the wheel is nearly undished, and the tension balance that follows is far beyond anything else here. That is exactly why they are a trap in this particular tool. Dropped into the same list, they would top the tension-balance column and win random pairings against hubs they are not an alternative to: no one choosing between a 148 and a 157 trail build can run a 7-speed cassette. The comparison would read as a recommendation while describing an unavailable option.

The numbers are recorded here so the research is not lost and nobody re-derives it. If DH builds are ever brought into scope, they belong in their own group with their own baseline, not mixed into this one.

### Hub catalogue (standard build conditions: 29 in (ERD 605 mm), 32H, 2.0 mm, 100 kgf DS, measured DT Swiss TK540 rim)

| Hub | Std | NDS/DS ratio | K_lat (N/mm) | K_rad (N/mm) | T_c avg (kgf) | Baseline |
|---|---|---|---|---|---|---|
| Onyx MFU 148x12 | 148 | 62.4% | 132.2 | 5248 | 309.7 | PASS |
| Spank Hex J-Type 148x12 | 148 | 68.1% | 139.9 | 5257 | 330.2 | PASS |
| CK Centerlock 148x12 | 148 | 66.4% | 133.6 | 5257 | 316.2 | PASS |
| Project 321 G3 148x12 | 148 | 69.1% | 109.9 | 5270 | 272.2 | PASS |
| I9 Hydra Mountain 6-Bolt 148x12 | 148 | 66.2% | 144.2 | 5253 | 337.1 | PASS |
| I9 Hydra Centerlock 148x12 | 148 | 62.2% | 144.8 | 5247 | 334.7 | PASS |
| I9 1/1 Mountain 6-Bolt 148x12 | 148 | 62.5% | 134.4 | 5258 | 314.6 | PASS |
| Hope Pro5 6-Bolt 148x12 | 148 | 64.9% | 124.3 | 5263 | 297.0 | PASS |
| Erase MTB IS V2 148x12 | 148 | 65.9% | 143.3 | 5246 | 334.8 | PASS |
| Hadley 148x12 | 148 | 62.2% | 133.7 | 5255 | 313.0 | PASS |
| OneUp 148x12 | 148 | 60.7% | 137.5 | 5246 | 318.4 | PASS |
| KOM Xeno 148x12 | 148 | 77.2% | 105.9 | 5256 | 268.4 | PASS |
| DMR Zone Centerlock 148x12 | 148 | 55.6% | 133.7 | 5256 | 306.1 | PASS |
| DT Swiss 350 6-Bolt 148x12 | 148 | 63.9% | 133.4 | 5254 | 313.5 | PASS |
| e*thirteen Sidekick 148x12 | 148 | 55.6% | 134.4 | 5260 | 307.7 | PASS |
| Onyx 157x12 | 157 | 66.6% | 164.9 | 5230 | 379.1 | PASS |
| Onyx Vesper 157x12 | 157 | 65.8% | 162.3 | 5226 | 372.9 | PASS |
| Spank Hex J-Type 157x12 | 157 | 75.2% | 164.5 | 5243 | 386.2 | PASS |
| CK Centerlock 157x12 | 157 | 71.8% | 165.5 | 5239 | 385.3 | PASS |
| Project 321 G3 157x12 | 157 | 83.2% | 122.1 | 5263 | 303.3 | PASS |
| I9 Hydra 6-Bolt 157x12 | 157 | 71.1% | 169.6 | 5238 | 393.6 | PASS |
| I9 Hydra Centerlock 157x12 | 157 | 68.2% | 177.7 | 5228 | 407.7 | PASS |
| Hope Pro5 6-Bolt 157x12 | 157 | 68.6% | 156.9 | 5245 | 365.0 | PASS |
| Erase MTB IS V2 157x12 | 157 | 69.6% | 177.2 | 5227 | 407.7 | PASS |
| Hadley 157x12 | 157 | 66.6% | 167.6 | 5240 | 385.2 | PASS |
| OneUp 157x12 | 157 | 74.3% | 132.2 | 5248 | 318.6 | PASS |
| KOM Xeno 157x12 | 157 | 80.2% | 137.0 | 5239 | 331.5 | PASS |
| DMR Zone Centerlock 157x12 | 157 | 61.3% | 157.6 | 5242 | 359.2 | PASS |
| DT Swiss 350 6-Bolt 157x12 | 157 | 67.9% | 166.4 | 5236 | 383.7 | PASS |
| e*thirteen Sidekick Pro 157x12 | 157 | 60.4% | 167.0 | 5242 | 377.4 | PASS |

The catalogue numbers were re-run on 2026-12-11 at ERD 605 mm with the rim radius at ERD/2 + 3.5 mm (see "Rim radius" above). This replaces a table that listed the 148 hubs twice, once at ERD 600 and once at ERD 605. The I9 Hydra Centerlock 157x12 and both Erase rows were re-run on 2026-12-22 with the corrected dimensions, and the CK Centerlock 157x12 and DT Swiss 350 148 rows on 2026-12-23. "Baseline" PASS is from wheel-physics-core's latest baseline file (2026-12-23), which checks the same engine against Ford's library, and `tools/check-core-sync.mjs` checks this widget's copy against that engine at all four ERDs above.

"PASS" means the engine this widget ships matched Matthew Ford's `bike-wheel-calc` Python library to floating-point noise for that hub's geometry. wheel-physics-core's CI re-runs that check on every change to its engine: all 30 hubs at four build setups, including this one, covering tension ratio, both stiffnesses, both buckling tensions and both strength figures. The table was re-run on 2026-11-10 for the measured TK540 rim: every K_lat rose by 62 to 87% and every T_c avg by 2.0 to 2.2&times;, while the ratio column, which depends only on hub and spoke geometry, did not change.

T_c avg is the discrete-spoke buckling tension (see "Buckling tension T_c" above). Before October 2026 this column showed the smeared linear estimate, which is 4–11% higher.

### Notable results worth examining

**Project 321 G3 148x12 vs 157x12.** Both versions of this hub use an unusually narrow NDS offset (32 mm) for their respective standards. The 157 version reaches the highest tension ratio of any *conventionally dished* 157 here (83.2%) but the lowest lateral stiffness in the 157 group (122.1 N/mm) — because while the ratio is excellent, the narrow NDS offset means the NDS spoke angle is steep and the absolute stiffness contribution is reduced. This is a good illustration of why no single metric tells the full story.

**I9 Hydra Centerlock 157x12.** The highest lateral stiffness in the dataset (177.7 N/mm, just ahead of the Erase MTB IS V2 157x12 at 177.2 and well ahead of the I9 Hydra 6-Bolt 157x12 at 169.6) and, level with the Erase, the highest buckling tension (407.7 kgf; the I9 6-bolt is next at 393.6), owing to a notably wide NDS offset (43 mm) that gives the NDS spokes excellent lateral bracing geometry.

**KOM Xeno 148x12 — the clearest tension-balance-versus-stiffness trade in the dataset.** This hub posts the best tension balance of any 148 in the catalogue by a wide margin (77.2%, against a 148 median near 65%) and simultaneously the lowest lateral stiffness of any hub here, either standard (105.9 N/mm). Both come from the same two geometry choices: a 46 mm flange PCD, the smallest in the dataset, and a flange spacing of 54 mm that sits the two flanges unusually close together. The small PCD shortens the lever the spokes act on and steepens their angle at the rim, which costs bracing stiffness; the narrow, comparatively even flange spacing is what keeps the two sides' tensions close. A builder reading only the tension-ratio column would rank this hub first among 148s, and a builder reading only the stiffness column would rank it last. Neither column is wrong, and this is the sharpest illustration in the catalogue of why the widget shows four metrics instead of a score.

**DT Swiss 350 — a bigger flange on the side that needs it.** Almost every hub here uses a drive-side flange as large as or larger than the non-drive side: of the other 28 entries, 13 have the larger flange on the drive side, 11 run them equal, and only the OneUp and Erase pairs go the other way. DT joins them, and does it at both widths: 60 mm non-drive against 50.5 mm drive on the 148 and the 157 alike. A larger non-drive flange lengthens the lever those spokes pull on, which is the side a dished rear wheel has least to work with. The 157 lands at 166.4 N/mm on a 67.9% balance, a stronger combination than most of the group, without resorting to the deep dish of the DMR.

**DMR Zone, both standards — among the most dished hubs here, and what that does and does not buy.** The Zone 148 ties the e\*thirteen Sidekick 148x12 for the lowest tension balance in the catalogue (55.6%; the two share the same 38.0 / 21.0 offsets), and the Zone 157 is second-lowest of the 157s (61.3%, above only the e\*thirteen Sidekick Pro 157x12 at 60.4%, and below 12 of the 15 148s). DMR runs the same idea at both widths: a 56 mm PCD with the flanges set wide and well off-centre — 38.0 NDS against 21.0 DS at 148, 41.0 against 25.0 at 157.

What that buys is less than it might appear. Both land mid-pack for lateral stiffness, not at the top: the 148 is 9th of 15 (133.7 N/mm, level with the Hadley) and the 157 is 11th of 15 (157.6 N/mm). So the deep dish is not purchasing class-leading stiffness — the I9 Hydra Centerlock 148x12 is stiffer (144.8 N/mm) while carrying a far healthier 62.2% balance.

The broader pattern in the 148 group is close to monotonic in the other direction. Ranked by stiffness, the top five run 61–68% balance and the bottom two run 69–77%: Project 321 (109.9 N/mm, 69.1%) and the KOM Xeno (105.9 N/mm, 77.2%) sit last on stiffness and first on balance. Across this catalogue the two metrics trade against each other far more often than they move together — which is the case for showing four numbers rather than one score.

**Axle standard is not the only driver.** The 148 range (105.9–144.8 N/mm) and 157 range (122.1–177.7 N/mm) overlap — the three softest 157s (Project 321 G3, OneUp, KOM Xeno) sit inside the 148 range. A well-specified 148 build with a high-quality hub and large-flanged hubs can outperform a poorly specified 157 build. What the 157 standard enables is a structural ceiling that is simply not available at 148 mm — the best 157 hubs reach about 23% higher lateral stiffness than the best 148 hubs in this dataset.

---

## Rim defaults (DT Swiss TK540, measured by Matthew Ford)

Both wheels use the DT Swiss TK540 as measured by Matthew Ford with the acoustic method in Ford, Peng and Balogun (2018), "Acoustic modal testing of bicycle rims" (archived in wheel-physics-core as `papers/ford-peng-balogun-2018-acoustic-modal-testing.pdf`). The values come from Ford's [rim stiffness library](https://bicyclewheel.info/rim-stiffness/):

| Parameter | Symbol | Default | Range across Ford's 11 measured rims |
|---|---|---|---|
| Lateral bending stiffness | EI_lat | 260 N·m² | 130–260 N·m² |
| Radial (in-plane) bending stiffness | EI_rad | 211 N·m² | 89–330 N·m² |
| Torsional stiffness | GJ | 75 N·m² | 15–190 N·m² |
| Axial (hoop) stiffness | EA_rim | 7.2 MN | not measured; from the rim's 550 g mass, as Ford's wheel-app does (E·m / 2πrρ, alloy) |

Ford measured ten other rims the same way, all in the same library: Alex ALX-295, X404 and Y2000 (26" and 700C), DT Swiss R460, H Plus Son TB14, Mavic A119, Stan's Grail MK3, and Sun-Ringle CR18 (20" and 700C). His paper reports the method agreeing with direct mechanical tests to within 8% (radial) and 11% (lateral and torsional). None of the eleven is a wide modern MTB rim; the TK540 is used because it is a current DT Swiss rim in the middle of the measured range.

The rim is held constant on purpose: both wheels always share it, which isolates the effect of hub geometry and axle width, the comparison the widget is designed to make. The four values can still be typed into "Build & rim settings" for experiments, and a copied link keeps whatever values were in those fields.

**Before November 2026** the defaults were EI_lat 50, EI_rad 150, GJ 22 N·m² and EA 11.5 MN, labelled "DT Swiss TK540" but not the TK540's measured values and with no traceable source. That EI_lat was below every rim Ford measured. On the default build (CK Centerlock pair, 29", 32H, 120 kgf DS) the measured rim takes lateral strength from 22.4 to 43.0 kgf (148) and 28.6 to 51.4 kgf (157), and the 157's lead from 28% to 20%.

At these values EI_lat matters more than GJ for lateral stiffness: +10% EI_lat raises K_lat about 1.6%, +10% GJ about 0.8% (CK Centerlock 148x12, catalogue conditions). (This README used to say GJ was the more influential of the two; the engine does not bear that out at either the old or the new defaults.)

---

## Validation

### Approach

**As of the engine sync noted in "Where this widget's copy of the engine
comes from" above, this section is history, not the live process.** The
two dated runs immediately below were real, and their numbers stand — but
at the time, checking the port meant manually extracting the engine from
this repo's own `index.html` and running it against the Python library by
hand, here, in this repo. That local, by-hand process has since been
retired in favor of an automated one that runs in wheel-physics-core
instead — see "Re-running the validation" below for what replaced it.

The widget's physics engine is a direct JavaScript port of Ford's Python library. To confirm the port is correct, the engine was extracted from the shipped `index.html` and run against the Python library across the full 20-hub catalogue, using the same inputs, and the outputs were compared numerically.

### Results

All 20 hubs passed. Worst-case absolute percentage difference across all hubs and all four metrics: **1.13 × 10⁻¹³ %** — well below any meaningful threshold, and consistent with floating-point arithmetic operating on identical formulas.

The validation results are stored in [`validation_baseline_v4_2026-06-11.csv`](./validation_baseline_v4_2026-06-11.csv), which contains the side-by-side library and widget outputs for every hub, with the diff column confirming the match.

**Re-run, 2026-08-20.** The same congruence check was re-run two months later — `bikewheelcalc` source fetched fresh from GitHub, engine re-extracted from the then-current `index.html` — after several UI-only changes had been made to the widget (card header layout, advanced-settings copy). All 20 hubs still passed at the same floating-point-noise level (worst case **1.13 × 10⁻¹³ %**), confirming the engine had not drifted from the Ford library across those changes. Results are in [`validation_baseline_v4_2026-08-20.csv`](./validation_baseline_v4_2026-08-20.csv); the June file is kept alongside it rather than overwritten, so the history of passing baselines is auditable over time.

**Re-run, 2026-11-11, with the measured TK540 rim as default.** All 30 catalogue hubs passed against Ford's `bike-wheel-calc` (worst difference 1.6 × 10⁻¹⁰ %), at the June build (ERD 600, 32 spokes, 2.0 mm, 100 kgf DS), now including the strength figures F_lat and F_rad. The June and August files used the old placeholder rim (EI_lat 50 / EI_rad 150 / GJ 22 N·m²), so this file is **not** expected to match them: K_lat (lateral stiffness) is a median 67% higher and K_rad (radial stiffness) 8% higher on the 20 hubs both files share, and T_c is about twice as high because of the rim, partly offset by the move to discrete-spoke buckling. Causes and the per-hub comparison are in [`validation_baseline_v4_2026-11-11_NOTES.md`](./validation_baseline_v4_2026-11-11_NOTES.md); the data is in [`validation_baseline_v4_2026-11-11.csv`](./validation_baseline_v4_2026-11-11.csv). Re-create it with `tools/make-validation-baseline.mjs`, `tools/make_validation_baseline.py` and `tools/compare-baselines.py`.

### What the validation does and does not establish

The validation confirms that the JavaScript engine faithfully reproduces Matt Ford's Python library under the same model assumptions. It does **not** independently validate Ford's model against physical measurements on real wheels — that is the work Ford's thesis itself undertakes, and readers interested in the theoretical foundations and experimental comparisons should consult the original work.

The two runs above predate the strength figures being checked. Since October 2026 the strength metrics (F_lat, F_rad) are checked too: the library has no strength function, so wheel-physics-core's `validation/reference.py` builds first spoke slack from the library's own `ModeMatrix` and `Spoke.calc_tension_change`, and the engine has to match it to floating-point precision (see "Lateral strength F_lat" above).

### Re-running the validation

This repo no longer carries its own copy of that check. If you want to
modify the engine's math, do it in
**[wheel-physics-core](https://github.com/postmillennium-MTB/wheel-physics-core)**,
not here — that repo's `validation/` folder has the up-to-date
instructions (Python 3 + Node.js; Ford's library is vendored there
directly, so there's no separate install step), and its CI runs the check
automatically on every push, so a passing result isn't something anyone
has to remember to go check by hand — it's already been checked before the
change is even merged. Once it passes there, sync the validated engine
into this widget's `<script id="engine">` block.

---

## Differences from v1

| Item | v1 | v2 |
|---|---|---|
| Engine | Rewritten engine (incomplete port); did not match its own validation baseline | Direct port of Ford library; matches to floating-point precision |
| Hub geometry: Hope Pro5 157 | nds = 28.0 mm (incorrect) | nds = 39.6 mm (corrected) |
| Strength model (F_lat) | NDS slack load computed with Ns/2 factor (unconservative by ~16×) | First spoke slack in Ford's discrete-spoke Mode Matrix, checked against his library (since Oct 2026; before that, a first-slack shortcut on K_lat) |
| Verdict statements | Inverted in the case where 148 wins (named wrong hub as winner) | Fixed; winner always named with positive adjective, verified both directions |
| Mobile layout | Fixed three-column grid, no responsive breakpoints | Mobile-first; stacks to single column below 560 px |
| Colorblindness | Status communicated by red/amber/green only | Okabe–Ito colorblind-safe palette; status always paired with symbol + word |
| Tension ratio threshold | ≥ 80% shown as target, triggering amber/red on most hubs | No pass/fail line; displayed with context note on typical real-world range |
| Validation CSV | Dated 2025-05-26; produced by a different version of the engine than was deployed | Generated from the shipped `index.html` on 2026-06-11; always current |

---

## What this widget does not do

**It does not model real-world loading.** A rim load in service is not a single point force at the contact patch — it is distributed, dynamic, and varies with terrain, rider weight, and speed. First-spoke-slack is a meaningful structural threshold, but it is not the same as a fatigue limit or a field failure prediction.

**It does not account for spoke fatigue.** Spokes fail in fatigue at the nipple or J-bend, at loads well below their tensile strength. The model does not include any fatigue life prediction.

**It does not model rim asymmetry or offset drilling.** Some rims use offset spoke holes (e.g., DT Swiss asymmetric rims) to improve the tension balance. The model treats the rim as symmetric; the asymmetry's effect on spoke geometry would need to be folded into the hub offset values manually.

**It does not compare weight, bearing quality, engagement, or cost.** Those are real decision factors in hub selection that are completely outside the scope of this tool.

---

## Files in this repository

| File | Description |
|---|---|
| `index.html` | The complete widget — all HTML, CSS, and JavaScript in a single file. The physics engine is in the `<script id="engine">` tag. |
| `validation_baseline_v4_2026-06-11.csv` | Congruence test results: widget vs `bike-wheel-calc` library, all 20 hubs, four metrics each. All rows PASS. |
| `validation_baseline_v4_2026-08-20.csv` | Re-run of the same congruence check, ~2 months later, after UI-only changes. All rows PASS, matching the June baseline to floating-point precision — confirms no engine drift. |
| `validation_baseline_v4_2026-11-11.csv` | Re-run, all 30 hubs, **measured TK540 default rim** (June/August files used the old rim, so differences are expected). Adds F_lat and F_rad columns. All rows PASS. |
| `validation_baseline_v4_2026-11-11_NOTES.md` | What changed versus June and why, with the per-hub comparison. |
| `tools/make-validation-baseline.mjs`, `tools/make_validation_baseline.py`, `tools/compare-baselines.py` | Generate and compare dated baselines (widget engine vs Ford's library via wheel-physics-core's validation helpers). |
| `images/pmr-carpet-1896-mask.png` | The carpet-weave mask for the DMC-12 page texture: US Design Patent 25,495 (Crowe, 1896, public domain), the same file the MTB Patent Atlas header uses. Loaded only by themes that turn the texture on. |
| `images/pmr-carpet-1896-SOURCE.md` | Provenance of the mask: patent number, public-domain basis, and how the asset was made. |
| `tools/check-core-sync.mjs` | Checks the pasted engine, build-link, share-text and my-wheel copies against wheel-physics-core (run by `.github/workflows/core-sync.yml`). |
| `tools/check-readme-numbers.mjs` | Recomputes the figures quoted in this README and fails when the text no longer matches (same workflow). |
| `CHANGELOG.md` | What changed and when. |
| `README.md` | This document. |

---

## License and attribution

The physics engine is a port of Matt Ford's `bike-wheel-calc`, which is licensed under the MIT License; its copyright and permission notice travels with the engine, at the top of the `<script id="engine">` block. The original library and its documentation are available at [github.com/dashdotrobot/bike-wheel-calc](https://github.com/dashdotrobot/bike-wheel-calc).

Widget UI, hub data compilation, strength metric formulas, and this README: © 2026 Post Millennium Renaissance. All rights reserved. Patent documents and third-party images are not covered. See [LICENSE](LICENSE).

The carpet texture behind the panels is US Design Patent 25,495 (E. A. Crowe, 1896), expired and in the public domain; see `images/pmr-carpet-1896-SOURCE.md`.

---

## Contact and corrections

Hub geometry corrections, methodology questions, or requests to add hubs: open an issue in this repository or reach out via Pinkbike.

If you have caliper measurements for a hub already in the catalogue and they differ from the values listed, please open an issue with the source of the values (manufacturer drawing, personal measurement, etc.) — corrections with documented sources are prioritized.
