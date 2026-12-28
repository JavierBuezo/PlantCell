# Beta testing / Pruebas beta

**Release:** 1.0-beta.1. Formative use, not automatic assessment. / Uso formativo, no evaluación automática.

| Scenario | Expected result |
|---|---|
| Open cell → each organelle | Correct lab and bank; return button works before or after a batch |
| Add glucose to mitochondrion | Rejected, no change to requirements |
| Load 2 pyruvates + 5 O₂ and run | CO₂, carrier and ATP synthesis visualised; output ≈25 cellular ATP and 6 CO₂ |
| Pause and resume / 2× | Progress freezes and resumes; no duplicate products |
| Start chloroplast with light off | Progress remains at zero, no O₂ output |
| Turn light on, turn off during light phase | Resumes / stalls appropriately; 3 O₂ and 1 G3P at end |
| Switch languages during batch | UI switches without losing state |
| Recycle reserve gases, then clear inputs before running | Reserved gases restored |
| Recycle both gases in completed batches | Final mission complete |
| Replay or restart | No duplicate output; replay preserves reserve, restart resets game |
| Drag vs click, keyboard-only, phone width | Same input rules, accessible buttons, scrollable membrane view |

Record browser/version, device, language, steps, expected vs actual, screenshot (if useful), and whether the issue prevents progress. Test with real students before classroom deployment.

## Release verification · 28/12/2026

- Automated model tests: 5 successful, including input validation, O₂/CO₂ recycling, light gate, pause, replay, and mission logic.
- Public Chrome session: completed all four missions using the visible controls; verified invalid glucose, bilingual switching mid-run, pause/resume and 2×, dark start at 0% progress, recycled gases, cumulative reserve, replay, mute and full reset; also verified free play, drag-and-drop input and clearing the input. No application-origin errors were observed in the retrieved console log.
- Inspected rendered cell and both membrane diagrams visually. Actual audio audibility, physical touch devices, browser diversity, independent student testing and quantitative learning outcomes still need validation.
