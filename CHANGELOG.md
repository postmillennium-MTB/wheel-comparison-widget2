# Changelog

Wheel-strength figures come from Matthew Ford's Mode Matrix method (Ford 2018,
PhD thesis, Northwestern) via wheel-physics-core. Newest first.

## 2026-12-29

- Rights notice added: the page footer, a comment at the top of the page,
  `LICENSE` and the README now say Post Millennium Renaissance's own work here is
  all rights reserved. Matthew Ford's MIT notice in the engine block is
  unchanged. No numbers changed.

## 2026-12-25

- "Share link" and "Copy result" now give the page's current address,
  `postmillenniumrenaissance.com/wheel-compare/#...`, instead of
  `/wheel-comparison-widget2#...`, the address before the page moved on
  2026-12-22. The old address still redirects with the build intact, so links
  already shared keep working. The pasted `js/build-link.js` is re-synced with
  wheel-physics-core's (same change there). Found in wheel-physics-core
  `validation/tool-check-2026-12-25/`.
- README notes that every build is laced 3-cross (no lacing control). From an
  outside review checked in wheel-physics-core `validation/audit-check-2026-12-25/`.
  That review also found the Lab opened 32" wheels at 100 kgf while this widget
  opens at 120; the Lab is being changed to 120 (MTB-wheel-lab #59), which makes
  the "matches MTB-wheel-lab's default" comment in `index.html` true again.

## 2026-12-23

- CK Centerlock 157x12 back to 28.8 / 40.3 mm DS / NDS (28.6 / 42.6 since
  2026-12-21). Chris King's Gen 4 manual, four shops and a hub chart give these
  figures; its product page gives the others. The default pair now reads 43.9
  vs 52.5 kgf lateral strength, a 19.6% lead (was 50.5 and 15.0%), and 130.2 vs
  161.8 N/mm lateral stiffness, a 24.3% lead (was 172.2 and 32.3%).
- DT Swiss 350 6-Bolt 148x12 is now the version made from 2021 on, like the
  157: 23.4 / 36.6 mm, flanges 50.5 / 60 DS / NDS (was 23.3 / 36.6, 52 / 58).
  Lateral strength and stiffness change by less than half a percent.
- README: all 30 hubs read again at their sources. Hadley has no website of its
  own, so Balle Racing is its first source; a link for the DMR Zone 148; and
  the e*thirteen side mapping confirmed from the table's front hubs.

## 2026-12-22

- Three hubs corrected to their makers' sheets. I9 Hydra Centerlock 157x12:
  drive-side offset 29 mm (was 28). Erase MTB IS V2 148x12 and 157x12: flange
  diameters 50 mm drive side / 56 mm non-drive side (they were the wrong way
  round). At the default build the I9 gains 4.6% lateral strength and 1.7%
  lateral stiffness, and the I9 Centerlock pair's 157 lead in strength goes
  from 15.5% to 20.8%; the Erase hubs change by less than 1%. The default
  Chris King pair is unchanged.
- README: a source and link for the 16 hubs that had none recorded, and the
  catalogue figures for the three corrected hubs re-run.
- Matt Ford credit replaced with Jon's new wording (his role, the 2018 thesis,
  what the strength figures mean, a readme link) in the Method note and the
  one-wheel view's footer.
- The engine block now carries Matthew Ford's MIT notice. No numbers changed.
- README: corrected figures that predated the measured rim or the Chris King
  157 dimensions (drive-side bracing angle 5.52°, the 15% examples, tension
  balance range 56–83%), the list of measures and the thesis link.
- New check: the figures quoted in the README are recomputed from the page's
  engine on every push to `main`, every pull request and weekly.
