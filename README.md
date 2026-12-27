# CMOS gate lab

**[Run the simulation](https://hrr-lab.github.io/cmos-gate-lab.html)** · [Portfolio](https://hrr-lab.github.io/#work) · [GitHub profile](https://github.com/HRR-Lab)

Change the inputs and load capacitance to see which transistor paths conduct and how the output settles.

Hasan’s UIU coursework covered inverter, NAND and NOR layouts in Cadence Virtuoso. This companion models switch connectivity and ideal RC settling. The original layouts, device models and verification reports are not included. It cannot establish DRC, LVS or fabricated device performance.

| A | B | INV(A) | NAND | NOR |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 |

## Model

A pMOS switch closes on zero and an nMOS switch closes on one. Each closed switch contributes 1 kΩ. Series paths add resistance and parallel paths add conductance. The model rejects floating and conflicting outputs.

With the output initially at the opposite rail, the time constant is R × C and the half-voltage time is ln(2) × R × C. At 20 fF, NAND with both inputs high has two series nMOS devices and reaches 0.5 V in 27.73 ps. NOR under the same inputs uses two parallel devices and takes 6.93 ps.

Tests cover all input pairs, the initial and settled voltages, the halfway point and load scaling. The plot ignores internal capacitances, leakage and input slew.

## Run and test locally

Download the repository and open `index.html` beside `model.js` in a browser. Change the controls and use Reset to restore the example. No package installation is needed.

Run `node test.cjs` from this directory with Node.js 18 or newer. A failed assertion exits with a nonzero status.

## Files and provenance

- `model.js` contains the calculation logic shared by the browser and tests.
- `index.html` renders the interactive diagram.
- `test.cjs` checks the model using Node’s built-in assertions.

This is an AI-assisted educational reconstruction based on the published project description. The hosted copy embeds the same JavaScript so it can run as a single page.

## Inspect the data

Use **Download CSV** to export 641 voltage samples for the selected input and load. The browser generates the file locally.
