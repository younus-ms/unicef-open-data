# Project log — UNICEF open data app (Open Data, one source)

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct (todo: one full bilingual analysis-and-simulation app per source; UNICEF Open Data as one source; shape fixed by the WHO pilot).
**Delivered:** `UNICEF-Children.html` + source + README (AR/EN) + this log + CODE-GUIDE, in the folder «يونيسف — UNICEF Open Data» inside «Open Data».

## 1. Source check (before building)
- `https://data.unicef.org/open-data/` answered on 26 Dec 2026. It states that UNICEF's global indicators are published through the Helix project as SDMX services, and gives the REST entry point `https://sdmx.data.unicef.org/sdmx/v2/data/` plus the query builder `https://sdmx.data.unicef.org/webservice/data.html`.
- The API answered: 46 dataflows (`/sdmx/v2/structure/dataflow/UNICEF/all/latest`), 834 indicator codes in `CL_UNICEF_INDICATOR`, and CSV data per dataflow. Reachable and open; no fallback needed.
- **Licence as stated on that page:** the datasets are CC BY 3.0 IGO; site content is CC BY-NC 3.0 IGO. Both are stated verbatim inside the app, with a note that commercial use of the numbers is allowed with attribution while the site's own text and images are not.
- Data were pulled as SDMX-CSV per dataflow for the six countries from 1990: `dataflow/UNICEF/{FLOW}/1.0/EGY+SAU+MAR+JOR+TUR+ZAF?startPeriod=1990&format=csv`. Eight dataflows were kept: CME, MNCH, NUTRITION, IMMUNISATION, WASH_HOUSEHOLDS, PT, PT_CM, DM.

## 2. Indicator set (26)
Survival: under-five mortality, neonatal mortality, stillbirth rate, maternal mortality ratio, skilled birth attendance, antenatal care 4+, caesarean rate.
Nutrition: stunting, wasting, overweight, exclusive breastfeeding, anaemia in women 15–49.
Services: DTP3, measles 1, measles 2, RMNCH coverage index.
Water and sanitation: at least basic water, at least basic sanitation, safely managed sanitation.
Protection: birth registration, marriage before 18, child labour.
Population: under-18 population, total population, births, life expectancy.
Countries: Egypt plus Saudi Arabia, Morocco, Jordan, Türkiye, South Africa — the same peer set as the WHO and World Bank pilots.

## 3. Data problems caught before delivery (all fixed)
1. **Dimension trap (the one the brief warned about).** Nutrition rows carry `AGE`, `WEALTH_QUINTILE`, `RESIDENCE`, `MATERNAL_EDU_LVL` and `HEAD_OF_HOUSE`. For Morocco 1992 the national total and six other breakdowns share the same country-year; taking "the last row" would have stored an age band (48–53 months, 1.02%) as the national wasting figure (2.64%). `build_snapshot.py` now applies an explicit filter on every dimension and **exits with an error if more than one row survives per country-year**. The same rule was applied to CME (wealth quintiles), MNCH (age and wealth), WASH (residence) and PT (age, education, number of children).
2. **A missing series, not a missing country.** `WS_PPL_W-B` (basic drinking water) does not exist for Saudi Arabia or Türkiye, so a six-country comparison would have silently dropped two of them. Switched to `WS_PPL_W-ALB` (at least basic), which exists for all six for 2000–2024, and the sources screen states the difference between the two definitions.
3. **Units.** Population and births arrive in thousands (`UNIT_MULTIPLIER = 3`). Used raw, Egypt's under-18 population would have read 43,582 "million". The build converts explicitly (population to millions, births to thousands) and records the multiplier in the snapshot.
4. **Second measles dose has no single age.** `IM_MCV2` is reported at age 2, 4 or 6 depending on the national schedule; filtering one age would drop countries. It is stored without an age filter, with the caveat stated on the sources screen and in the analysis that uses it.
5. **Modelled stunting has no wealth split.** The annual JME stunting series has no quintile dimension, so the inequality analysis uses the survey twin (`NT_ANT_HAZ_NE2`) and says so in its assumption line.

## 4. Build
- Single self-contained HTML (434 KB): shell + engine + 58 analyses + snapshot embedded as JSON.
- Same visual system as the approved WHO pilot (same CSS, cards, analysis cards, explanation blocks), with the accent colour and copy changed for UNICEF.
- Bilingual AR/EN with a configurable default language (localStorage), full RTL.
- Every screen, chart, table, control and indicator carries a collapsed «شرح مبسط» / “Plain explanation”.
- Missing years are gaps in the line chart and named in the table; survey indicators are marked as surveys.
- Simulation: additive for population, births and life expectancy, compound for rates and percentages, with the formula printed and a reverse calculation for a target.
- CSV export on every screen plus a quintile export function.
- Built-in self-test (`?selftest=1`) and a figure dump for the verifier (`?check=1`).

## 5. Checks performed
1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 58 analyses rendered with an explanation each; every indicator exercised in series, comparison and simulation; every country chip toggled; every start year, horizon, rate and target changed; every CSV button clicked; both languages and the default-language selector switched. 132 steps per run, 172 controls per language.
2. **Independent figure check:** 155 figures — every indicator for all six countries at its latest year, plus three derived figures (under-five deaths per year, poorest/richest quintile ratio, children's share of the population) — recomputed from the raw CSVs by `verify.py` with its own parser and filters, then compared with what the rendered page prints. **155/155 match.** The visible overview cards were also checked to carry the same numbers.
3. **Visual check:** 12 screenshots (6 screens × AR/EN) inspected. Fixed after inspection: the overview sentence that named the smallest decline as the largest (sort direction on negative changes), a "0.0" axis tick, a five-year table that ended at 2039 instead of the horizon, and an English-only indicator label on the Arabic series screen. Upstream survey sources shown as bare internal IDs (`MNCH_SRC_1166…`) were replaced with a readable label.
4. **Text check:** every figure inside every analysis is computed at render time from the snapshot, and conclusions interpolate those computed values, so no conclusion can drift from the data. No causal claim is made anywhere.

## 6. Known limits (stated in the app too)
- Many UNICEF values are modelled estimates (child and maternal mortality, stunting, overweight, anaemia, coverage index), not complete counts.
- Survey indicators have 3–7 year gaps and no annual trend; any "trend" in protection data rests on two or three points.
- The latest year differs by indicator: 2025 for immunisation, 2024 for child mortality, stunting and water, 2023 for maternal mortality, 2021 for the latest Egyptian health survey in the snapshot.
- Population, births and life expectancy come from the UN World Population Prospects 2024 as carried in UNICEF's warehouse, not from a UNICEF survey.
- No subnational data, no cause-of-death detail, no service-quality or cost data.
- The maternal mortality series jumps in 2020–2021 and falls sharply after; the app reports the series as published and flags the break rather than smoothing it.

## 7. Files
`UNICEF-Children.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (parts, ana, shell, build.py), `build_snapshot.py`, `raw/` (8 CSVs as downloaded), `data/snapshot.json`, `data/verification.json`, `verify.py`, and the source zip.

## 9. Upgrade — 26 December 2026, evening (analyses 59–104)

Requested by Mohamed through Instinct: the standard for this project set went up. Every app needs at least 100 numbered analyses, more simulations, and a re-verification, keeping the existing work.

**What changed**
- Analyses went from **58 to 104** (+46). The original 58 are untouched and keep their numbers 1–58; the new ones run 59–104 in seven new sections: turning points and breaks (59–66), gaps along the service cascade (67–74), Egypt among the six countries (75–82), mothers and newborns (83–88), simulations with a reverse calculation (89–96), limits of the data itself (97–100), and children in absolute numbers (101–104).
- Every new analysis prints its figures, the formula with the real numbers substituted, an explicit assumption, and a conclusion drawn from the numbers (a comparison, a break, a ratio or a size), not a description of them.
- Eight simulations print the measured value, the projection at the historical rate, and the rate a stated target requires (C-section 15% by 2035, stunting 10% by 2030, under-five mortality 12 by 2035, maternal mortality 10 by 2030, closing the vaccine gap, water back to 99% by 2030, safe sanitation 75% by 2035, full birth registration).
- New mechanism: `chkf(id, value, dec)` records each figure's value and the exact text the page prints, and `?check=1` now emits them after running every analysis, so the verifier can compare new figures without sharing code with the app.

**What the new analyses found in the data (all real, all in the cards)**
- Maternal mortality is not a smooth decline: 19.1 per 100,000 in 2019, 41.7 in 2021 (2.18×), 16.95 in 2023. The 2021→2023 fall runs at 36.2% a year against 5.2% a year over 2000–2019, about seven times the historical pace — a size that looks like an estimation revision, not a change in deaths, and analysis 100 says so.
- The caesarean share is 72.2% (2021), 4.8× the upper bound of the WHO 10–15% range, and about 1.38 million operations above that bound on 2023 births. Its own historical growth rate would hit the 100% ceiling around 2024.5, so that rate cannot continue; reaching 15% by 2035 needs −10.62% a year, the opposite direction (analysis 89).
- Life expectancy lost 2.24 years between 2019 and 2021 and recovered 2.66 by 2023; births peaked at 2,807 thousand in 2015, fell 16.4% to 2,347 thousand in 2021, then rebounded 2.5%.
- Basic water is the only WASH series falling (99.0% in 2000 to 97.3% in 2024) while basic sanitation rose 5.1 points; the gap between them closed from 7.0 to 0.2 points. Safely managed sanitation is 57.3%, a 40-point gap to basic water.
- Egypt is 5th of six on under-five mortality (22.4, median 14.3), 1st on caesarean share (20.7 points above the next), 40% of the six countries' births and 39% of their under-18 population.
- The stunting model sits 1.3 points below the unweighted average of the measured quintiles in the same survey year (20.5% vs 21.8% in 2014); the annual series is modelled, not measured.
- Three protection indicators (birth registration, marriage before 18, child labour) hold exactly one observation each, so no trend exists for them in this data.

**Checks re-run**
- `verify.py` extended to recompute 40 of the new figures from the raw CSVs with its own code. **195 figures checked, 195 matched** — 203 checks counting the eight visible overview cards (was 155).
- Self-test in headless Chrome: 6 screens, 104 analyses, 218 controls per language, **0 JS errors** in Arabic and English.
- Visual review: new cards captured in both languages and inspected; fixed a year printed with a thousands separator ("2,014" for 2013.55, "2,025" for 2025.0), a vaccine-gap card that mixed coverage from 2025 with births from 2023, a counterfactual that used 2024 mortality with 2023 births, a maternal-versus-child pace comparison that used different end years, and a birth-rate card that divided by ten twice.

**Files replaced in the folder:** `UNICEF-Children.html` and `UNICEF-Children-source.zip`, same names, folder kept private; `README.md`, `LOG.md` and `CODE-GUIDE.md` updated in place. Nothing outside the folder was touched.

## 8. Next
- Mohamed to open the file and confirm the shape; if approved, the same treatment applies to the next source in the hundred.
- Candidate additions for a later version: education indicators from `EDUCATION_UIS_SDG` (administrative series are longer than the DHS ones in `EDUCATION`), hygiene coverage (only three of the six countries have it), and child poverty from `CHLD_PVTY`.
