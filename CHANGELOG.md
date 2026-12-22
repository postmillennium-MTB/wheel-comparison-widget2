# Changelog

Wheel-strength figures come from Matthew Ford's Mode Matrix method (Ford 2018,
PhD thesis, Northwestern) via wheel-physics-core. Newest first.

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
