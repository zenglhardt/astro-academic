---
title: Notes
description: Selected lectures and working notes on vector analysis, operational calculus, and distortionless transmission lines.
---

A short collection of working notes from the granite desk in Torquay. This page also demonstrates how any Markdown file added to `src/content/pages/` automatically becomes a top-level route when linked in `site.config.ts`.

### 1. Vector Analysis Without Quaternions

Maxwell's twenty component equations compress into four compact vector relations governing the electric displacement **D**, magnetic flux density **B**, electric field **E**, and magnetic field intensity **H**:

- **Gauss's law:** `∇ · D = ρ`
- **No magnetic monopoles:** `∇ · B = 0`
- **Faraday's law of induction:** `∇ × E = −∂B/∂t`
- **Ampère–Maxwell law:** `∇ × H = J + ∂D/∂t`

Unlike quaternions, vector divergence and curl keep the physical geometry of flux and circulation immediately visible.

### 2. A Practical Primer on Operational Calculus

To study how a telegraph circuit responds when a battery key is closed at `t = 0`, define the unit step function **H(t)** (equal to `0` for `t < 0` and `1` for `t ≥ 0`) and replace time differentiation with the algebraic symbol `p = d/dt`. Algebraic manipulation of `p` — including fractional powers such as `p^(1/2)` for diffusive cables — yields transient solutions directly.

### 3. Inductance Is Your Friend

For a transmission line with per-unit-length resistance `R`, inductance `L`, shunt conductance `G`, and capacitance `C`, high-frequency distortion vanishes whenever `RC = LG`. Adding inductance to a submarine cable feels counterintuitive at first, yet it keeps pulse shapes crisp across thousands of kilometers.

*Template tip: Rename this file (for example to `teaching.md`, `projects.md`, or `group.md`) or delete `src/content/pages/notes.md` and remove its entry from `nav` in `site.config.ts`.*
