# Data Sources & Statutory Audit Log (`src/data/`)

> **Last Verified:** December 10, 2026  
> **Scope:** Authoritative California AB 1755 / SB 26 manufacturer opt-in registry, Song-Beverly statutory citations, state-certified arbitration programs, NHTSA recall/TSB campaigns for 34 high-defect vehicle hubs (expanded with live NHTSA Recalls API verification on December 10, 2026), illustrative OEM benchmarks, and realistic sample Repair Order case packs.  
> **Compliance Note:** This dataset powers informational self-help software and deterministic statutory calculators — it is **not legal advice**. Because the California Department of Consumer Affairs (DCA) Arbitration Certification Program (ACP) updates the AB 1755 opt-in registry annually by December 15 (CCP § 871.30), always verify live DCA ACP contact details prior to sending any statutory pre-suit notice.

---

## 1. California Statutory Citations

| Statute | Subject Matter | Key Deterministic Rules |
| :--- | :--- | :--- |
| **CA Civ. Code § 1793.2(d)(2)** | Song-Beverly Consumer Warranty Act (New Motor Vehicle Restitution / Replacement) | Establishes consumer buyback / replacement remedy, statutory mileage offset formula (`miles_at_first_repair / 120,000 × cash_price`), collateral charges (registration, taxes), and incidental damages. |
| **CA Civ. Code § 1793.22(b)** | Tanner Consumer Protection Act Presumption | Rebuttable presumption within first **18 months or 18,000 miles** if: **(1)** 2+ repair attempts for a defect likely to cause death or serious bodily injury; **(2)** 4+ attempts for the same general nonconformity; or **(3)** 30+ cumulative calendar days out of service. |
| **CA Civ. Code § 1793.22(c)** | Third-Party Dispute Resolution Prior Resort | Prior resort to a CA DCA-certified arbitration program is **not** required to file suit, but is required to assert the § 1793.22(b) statutory presumption if the manufacturer gave timely written notice of the certified program. Arbitrator awards are non-binding on the consumer if rejected, and binding on the manufacturer (30-day compliance) if accepted. |
| **CA Civ. Code § 1794(c), (e)** | Civil Penalties & Attorney's Fees | Up to 2× actual damages civil penalty for willful failure to comply (§ 1794(c)); mandatory prevailing-consumer attorney's fees; qualified certified arbitration program shields against non-willful § 1794(e) penalties. |
| **CA Code Civ. Proc. §§ 871.20–871.30** | AB 1755 (eff. Jan 1, 2025) as amended by SB 26 (signed Apr 2, 2025) | Establishes the optional manufacturer opt-in procedural track administered by the CA DCA Arbitration Certification Program. |
| **CA Code Civ. Proc. § 871.21** | Opt-In Statute of Limitations | For opted-in manufacturers: action must be filed within **1 year** after expiration of the express warranty and no later than **6 years** from original vehicle delivery, subject to statutory tolling (days out of service for repair; up to 60 days after pre-suit written notice). |
| **CA Code Civ. Proc. § 871.24** | Pre-Suit Written Notice (30/60-Day Windows) | For opted-in manufacturers: consumer must send written pre-suit notice (certified/registered mail or designated email) at least **30 days** before suing for civil penalties; OEM has **30 days** to offer statutory repurchase/replacement and **60 days** from notice receipt to complete performance. |
| **CA Code Civ. Proc. § 871.26** | Expedited Discovery & Mandatory Mediation | Establishes early initial disclosures, limited depositions, and mandatory mediation timelines for litigation against opted-in manufacturers. |
| **CA Code Civ. Proc. § 871.30** | Manufacturer Opt-In Election & DCA Registry | Elections are **irrevocable for 5 consecutive calendar years**. Initial SB 26 window (30 days from Apr 2, 2025) covered 2025 and prior years; subsequent elections are due Oct 31 and published by CA DCA ACP by **December 15** each year. |
| **CA Comm. Code § 2725** | Traditional Song-Beverly SOL (Non-Opt-In Manufacturers) | Standard **4-year** statute of limitations from claim accrual applies to non-opted-in manufacturers (e.g., Toyota, Honda, Tesla, BMW, Volkswagen, Mazda, Rivian, Volvo). |

---

## 2. Official CA DCA ACP & Arbitration Sources (`src/data/ab1755-registry.json`)

- **California Department of Consumer Affairs — Arbitration Certification Program (ACP) Portal:**  
  `https://www.dca.ca.gov/acp/`
- **California DCA ACP — Manufacturers Who Opted In to AB 1755 / SB 26:**  
  `https://www.dca.ca.gov/acp/manuflist.shtml`
- **California DCA ACP — State-Certified Arbitration Programs (BBB AUTO LINE & CDSP):**  
  - **BBB AUTO LINE** (`https://bbbprograms.org/programs/all-programs/bbb-autoline`): Certified in CA for Ford/Lincoln, General Motors (Chevrolet, GMC, Cadillac, Buick), Hyundai/Genesis, Kia, Nissan/Infiniti, Volkswagen/Audi, Mazda, Rivian, and Subaru (state-by-state list includes CA).
  - **California Dispute Settlement Program (CDSP)**, administered by **National Center for Dispute Settlement (NCDS)** (`https://www.ncdsusa.org/`): Certified in CA for FCA US / Stellantis (Jeep, Ram, Dodge, Chrysler), Honda/Acura, Toyota/Lexus, BMW, Mercedes-Benz, and Tesla.
  - **Volvo Car USA:** State-by-state BBB AUTO LINE coverage does not include California; marked `arbitrationProgramName: null` pending verification in vehicle warranty booklet / live DCA ACP roster.

### Summary of Verified Opt-In Counts (28 Automakers Audited)
- **Opted-In (`ab1755_opt_in`): 17 brands across 10 corporate filings**
  - General Motors LLC (Apr 23, 2025): Chevrolet, GMC, Cadillac, Buick (`CALIFORNIAWARRANTYNOTICE@GM.COM`)
  - Ford Motor Company (Apr 25, 2025): Ford, Lincoln (`LLNOTICE@FORD.COM`)
  - FCA US LLC / Stellantis (Apr 25, 2025): Jeep, Ram, Dodge, Chrysler (`WARRANTYNOTICE@STELLANTIS.COM`)
  - Hyundai Motor America (Apr 28, 2025): Hyundai (`CAWRITTENNOTICE@HMAUSA.COM`)
  - Genesis Motor America (Apr 28, 2025): Genesis (`CAWRITTENNOTICEGMA@GMA.COM`)
  - Nissan North America, Inc. (Apr 28, 2025): Nissan (`customerrequests@nissan-usa.com`), Infiniti (`customerrequests@infiniti.com`)
  - Subaru of America, Inc. (Apr 29, 2025): Subaru (`CAWRITTENNOTICE@SUBARU.COM`)
  - Mercedes-Benz USA, LLC (Apr 30, 2025): Mercedes-Benz (`CA_RETENTION_MAILBOX@MBUSA.COM`)
  - Kia America, Inc. (May 1, 2025): Kia (`CUSTOMERCARESUPPORT@KIAUSA.COM`)
- **Non-Opted-In (`traditional_song_beverly`): 11 brands**
  - Honda, Acura, Toyota, Lexus, Tesla, Volkswagen, Audi, BMW, Mazda, Rivian, Volvo.
  - All 28 records include `"Verify current DCA ACP registry prior to mailing."` in `notes` so no user relies on a stale notice address after annual DCA updates.

---

## 3. NHTSA Recalls, ODI Investigations & OEM TSBs (`src/data/high-defect-models.json`)

All recall and TSB identifiers were verified against NHTSA recall/communications filings (`https://www.nhtsa.gov/recalls`):

1. **Hyundai Ioniq 5 (`hyundai-ioniq-5-iccu`):**
   - NHTSA Recall `24V-204` / Hyundai Campaign `257` (Mar 28, 2024) — ICCU software update & fuse inspection.
   - NHTSA Recall `24V-868` / Hyundai Campaign `272` (Nov 18, 2024) — Expanded ICCU inspection, software, and hardware/fuse replacement (~145,351 vehicles).
   - Hyundai 15-Year / 180,000-Mile ICCU Extended Warranty (Apr 2026).
2. **Kia EV6 (`kia-ev6-iccu`):**
   - NHTSA Recall `24V-200` / Kia Campaign `SC302` (Mar 14, 2024) — ICCU software update & fuse inspection.
   - NHTSA Recall `24V-867` / Kia Campaign `SC327` (Nov 17, 2024) — Expanded ICCU inspection & hardware/fuse replacement (~62,872 vehicles).
3. **Jeep Wrangler 4xe (`jeep-wrangler-4xe`):**
   - NHTSA Recall `22V-865` / FCA Campaign `ZB7` (Nov 23, 2022) — Loss of motive power / unexpected engine shutdown.
   - NHTSA Recall `23V-787` / FCA Campaign `B9A` (Nov 16, 2023) — HV battery fire risk (2021–2023).
   - NHTSA Recall `24V-720` / FCA Campaign `95B` (Sep 26, 2024) — Expanded HV battery cell separator fire risk (~154,032 vehicles).
   - NHTSA Recall `25V-741` / FCA Campaign `68C` (Oct 30, 2025) — Expanded 2020–2025 Wrangler 4xe & Grand Cherokee 4xe HV battery fire recall (~320,065 vehicles; supersedes ineffective B9A/95B software fixes; Park Outside & Do Not Charge).
4. **Ford F-150 10R80 (`ford-f150-10r80-transmission`):**
   - Ford TSB `22-2428` (Nov 18, 2022) — 10R80 harsh/delayed shift & CDF drum/valve body.
   - Ford TSB `23-2250` (Aug 14, 2023) — 10R60/10R80/10R80 MHT diagnostic procedure groups & CDF clutch drum overhaul.
   - Ford TSB `24-2101` (Apr 4, 2024) — Updated 10R80 harsh/delayed shift, sticking valve body & CDF drum axial movement procedure.
5. **GM 6.2L L87 V8 (`gm-62l-v8-lifters-bearings`):**
   - GM `PIP5808` / TSBs `21-NA-118` & `22-NA-036` — Gen V V8 DFM valve lifter collapse, bent pushrods, misfires.
   - NHTSA Recall `25V-274` / GM Campaign `N252494000` (Apr 24, 2025) — 2021–2024 6.2L L87 V8 crankshaft/connecting rod bearing failure (~597,600 vehicles).
   - NHTSA ODI Engineering Analysis `EA26005` (Aug 20, 2026) — Post-remedy & expanded 2021–2026 L87 engine failure investigation (~997,743 vehicles).
6. **Rivian R1T / R1S (`rivian-r1s-r1t-downtime`):**
   - NHTSA Recall `22V-744` / Rivian `FSAM-997` (Oct 11, 2022) — Front upper control arm & steering knuckle fastener torque.
   - NHTSA Recall `25V-537` / Rivian `FSAM-1723` (Aug 20, 2025) — 2025 R1T/R1S HVDB improper grounding / loss of drive power.
   - NHTSA Recall `26V-003` / Rivian `FSAM-1794` (Jan 5, 2026) — 2022–2025 R1T/R1S rear toe link improper reassembly (~19,641 vehicles).
   - NHTSA ODI Preliminary Evaluation `PE26004` (May 28, 2026) — Rear suspension toe-link bolt fracture investigation (~114,922 vehicles).
7. **Toyota Tacoma (`toyota-tacoma-transmission`):**
   - Toyota TSB `T-SB-0076-24` (Sep 9, 2024) — 2024 Tacoma 8-speed automatic transmission MIL ON (`P07407F`, `P079571`, `P08BA71`, `P271371`, `P280771`, `P281671`) transmission & torque converter replacement.
   - Toyota TSB `T-SB-0094-24` (Oct 14, 2024) — Superseding bulletin expanding replacement coverage to 2024 Tacoma Hybrid (i-FORCE MAX).
8. **Tesla Model Y (`tesla-model-y-suspension-phantom-braking`):**
   - NHTSA Recall `20V-709` (Nov 17, 2020) — 2020 Model Y front upper control arm fastener torque / steering knuckle separation risk.
   - NHTSA Recall `21V-835` (Oct 27, 2021) — Front suspension lateral link fasteners loosening / wheel alignment shift.
   - NHTSA ODI Preliminary Evaluation `PE22-002` (Feb 17, 2022) — Unexpected highway brake activation ("phantom braking") on 2021–2022 Model 3 & Model Y.
   - NHTSA Recall `23V-838` (Dec 12, 2023) — Autopilot / Autosteer driver-engagement controls recall (OTA `2023.44.30`).
   - NHTSA Recall `25V-002` (Jan 6, 2025) — 2023–2025 Tesla computer circuit board short-circuit causing loss of rearview camera display.
9. **Tesla Model 3 (`tesla-model-3-heat-pump-fsd`):**
   - NHTSA Recall `22V-063` (Feb 4, 2022) — Heat pump Electronic Expansion Valve (EXV) software fault causing loss of cabin heat and windshield defrosting.
   - NHTSA Recall `23V-085` (Feb 16, 2023) — Full Self-Driving (FSD) Beta intersection & speed-zone traffic-law compliance recall.
   - NHTSA Recall `23V-838` (Dec 12, 2023) — Autopilot / Autosteer driver-monitoring controls recall (>2M vehicles).
   - NHTSA ODI Recall Query `RQ24-009` (Apr 25, 2024) — Post-remedy effectiveness review of Autopilot Recall `23V-838`.
   - NHTSA ODI Preliminary Evaluation `PE24-031` (Oct 17, 2024) — FSD crashes in reduced roadway visibility conditions.
10. **Ford Bronco (`ford-bronco-27l-engine-hardtop`):**
    - NHTSA ODI Engineering Analysis `EA23-002` (Sep 29, 2023) — Catastrophic 2.7L / 3.0L EcoBoost V6 intake valve fractures (upgraded from `PE22007`).
    - Ford General Service Bulletin `GSB 23-7174` (Jan 5, 2024) — Molded-In-Color (MIC) hardtop roof delamination, cracking & surface inspection bulletin.
    - NHTSA Recall `24V-635` / Ford Campaign `24S55` (Aug 23, 2024) — 2021–2022 2.7L/3.0L EcoBoost V6 intake valve fracture & engine replacement (~90,736 vehicles).
    - NHTSA Recall `26V-299` / Ford Campaign `26S32` (May 12, 2026) — 2021–2022 Bronco MIC hardtop PMMA outer skin delamination & roof panel detachment risk (~16,200 vehicles).
11. **Ford Mustang Mach-E (`ford-mustang-mach-e-hvbjb`):**
    - NHTSA Recall `22V-412` / Ford Campaign `22S41` (Jun 21, 2022) — High-Voltage Battery Junction Box (HVBJB) contactor overheating initial PCM/BECM software update.
    - NHTSA ODI Recall Query `RQ23-004` (Aug 17, 2023) — Investigation of continued post-remedy HVBJB failures following `22V-412`.
    - NHTSA Recall `23V-687` / Ford Campaign `23S56` (Oct 13, 2023) — Redesigned HVBJB physical hardware replacement for overheating contactors.
    - NHTSA Recall `25V-404` / Ford Campaign `25S65` (Jun 16, 2025) — 12V battery discharge electronic door-latch entrapment risk recall.
12. **Jeep Grand Cherokee 4xe (`jeep-grand-cherokee-4xe-hv-battery`):**
    - NHTSA Recall `24V-720` / FCA Campaign `95B` (Sep 26, 2024) — 2022–2024 Grand Cherokee 4xe & Wrangler 4xe HV battery cell separator fire risk.
    - NHTSA Recall `25V-576` / FCA Campaign `73C` (Sep 4, 2025) — 2022–2026 Grand Cherokee 4xe hybrid control processor / BPCM reset causing sudden loss of drive power.
    - NHTSA Recall `25V-741` / FCA Campaign `68C` (Oct 30, 2025) — Expanded 2022–2026 Grand Cherokee 4xe & Wrangler 4xe HV battery fire recall (~320,065 vehicles; Park Outside & Do Not Charge; supersedes ineffective `95B` fix).
13. **Ram 1500 (`ram-1500-etorque-electrical`):**
    - NHTSA Recall `23V-265` / FCA Campaign `37A` (Apr 13, 2023) — 2021 Ram 1500 5.7L HEMI eTorque PCM software over-rich fuel mixture causing sudden engine stall (~131,700 trucks).
    - NHTSA ODI Preliminary Evaluation `PE24-018` (Jul 19, 2024) — 2022 Ram 1500 eTorque & Jeep Wagoneer sudden engine shutdown and unintended AutoPark engagement.
    - NHTSA Recall `24V-653` / FCA Campaign `68A` (Sep 5, 2024) — 2019 & 2021–2024 Ram 1500 ABS control module software fault disabling Electronic Stability Control (ESC).
14. **Chrysler Pacifica Hybrid (`chrysler-pacifica-hybrid-transmission`):**
    - NHTSA Recall `22V-077` (Feb 10, 2022) — 2017–2018 Pacifica Hybrid HV battery internal fire risk recall.
    - NHTSA Recall `23V-010` / FCA Campaign `03A` (Jan 17, 2023) — 2017–2023 Pacifica Hybrid internal transmission wiring connector short causing sudden loss of motive power.
    - NHTSA Recall `24V-536` (Jul 18, 2024) — Expanded Pacifica Hybrid HV battery fire recall for vehicles previously remedied under `22V-077`.
    - NHTSA Recall `26V-362` / FCA Campaign `52D` (Jun 4, 2026) — 2020–2022 Pacifica Hybrid LG Energy Solution HV battery cell thermal runaway & fire risk (~17,277 vehicles).
15. **Chevrolet Blazer EV (`chevrolet-blazer-ev-software-charging`):**
    - GM Voluntary Stop-Sale & Software Update (Dec 22, 2023 – Mar 8, 2024) — 10-week stop-sale for 2024 Blazer EV infotainment crashes, multi-module faults & DC fast-charging handshake failures.
    - NHTSA Recall `25V-433` / GM Campaign `N252503010` (Jun 25, 2025) — 2024–2025 Blazer EV rear parking brake wiring harness chafing/corrosion causing unintended actuation or rollaway risk.
    - NHTSA Recall `26V-031` / GM Campaign `N252532830` (Jan 22, 2026) — Follow-up rear parking brake wiring harness inspection & replacement campaign.
    - NHTSA Recall `26V-717` / GM Campaign `N262570900` (Oct 29, 2026) — 2024–2027 Blazer EV Brake System Control Module (BSCM) software glitch causing temporary low-speed loss of braking.
16. **Chevrolet Bolt EV / EUV (`chevrolet-bolt-ev-battery-propulsion`):**
    - NHTSA Recall `20V-701` (Nov 13, 2020) — 2017–2019 Bolt EV LG HV battery cell defect & fire risk recall (90% charge cap).
    - NHTSA Recall `21V-650` / GM Campaign `N212345944` (Aug 23, 2021) — Expanded 2017–2022 Bolt EV & 2022 Bolt EUV HV battery fire recall — module/pack replacement & 6,214-mile 80%-cap diagnostic software.
    - GM TSB `24-NA-035` (Jun 28, 2024) — Bolt EV / EUV charge limit stuck at 80% after completing 6,214-mile monitoring period.
    - NHTSA Recall `24V-812` / GM Campaign `N242470160` (Oct 31, 2024) — Follow-up recall where `21V-650` advanced diagnostic software failed to install properly.
17. **Hyundai Ioniq 6 (`hyundai-ioniq-6-iccu`):**
    - NHTSA Recall `24V-204` / Hyundai Campaign `257` (Mar 15, 2024) — 2023–2024 Ioniq 6 ICCU software update & fuse inspection — loss of drive power.
    - NHTSA Recall `24V-868` / Hyundai Campaign `272` (Nov 18, 2024) — Expanded 2023–2025 Ioniq 6 ICCU inspection, updated software & hardware/fuse replacement (superseding Campaign `257`).
    - Hyundai 15-Year / 180,000-Mile ICCU Extended Warranty (Apr 2026).
18. **Kia EV9 (`kia-ev9-iccu-charging`):**
    - Kia Service Action `SA568` / TSB `ELE337` (Apr 22, 2024) — 2024 EV9 ICCU software logic update addressing 12V auxiliary battery charging interruptions.
    - Kia Service Action `SA570` / TSB `ELE339` (Jul 2024) — 2024 EV9 ICCU thermal miscalculation during AC charging — VCU/water pump logic & ICCU inspection.
    - NHTSA Recall `24V-757` / Kia Campaign `SC326` (Oct 9, 2024) — 2024–2025 EV9 blank instrument cluster display software error (FMVSS 101).
    - NHTSA Recall `26V-046` / Kia Campaign `SC361` (Jan 25, 2026) — Expanded 2024–2026 EV9 instrument panel blank-screen software recall.
    - NHTSA Recall `26V-431` / Kia Campaign `SC375` (Jul 1, 2026) — 2024 EV9 HV battery misaligned electrode fire risk (80% charge cap, Park Outside & full HV battery assembly replacement).
19. **Honda Prologue (`honda-prologue-cv-axle-hv-battery`):**
    - NHTSA Recall `24V-540` / Honda Campaign `PIY` (Jul 18, 2024) — 2024 Prologue right front lower control link fracture risk.
    - Honda TSB `25-043` (May 23, 2025) — 2024–2025 Prologue "Service High Voltage System" warning & charging interruption — BECM software update & reset procedure.
    - NHTSA Recall `26V-112` / Honda Campaign `TNL` / `XNK` (Feb 26, 2026) — 2024 Prologue Radio Control Module software error causing blank instrument cluster & rearview camera displays.
    - NHTSA Recall `26V-306` / Honda Campaign `DO5` / `RO6` (May 14, 2026) — 2024–2025 Prologue rearview camera housing water intrusion & corrosion (~44,199 Prologues).
20. **Toyota Tundra (`toyota-tundra-v35a-engine`):**
    - NHTSA Recall `24V-381` / Toyota Campaign `24TA07` (May 30, 2024) — 2022–2023 Tundra V35A-FTS twin-turbo V6 machining debris & No. 1 main bearing failure (~102,092 vehicles).
    - NHTSA Recall `25V-767` (Nov 6, 2025) — Expanded 2022–2024 Tundra & Lexus LX/GX V35A-FTS main bearing debris recall (~126,691 additional vehicles).
    - NHTSA Recall `26V-320` (May 20, 2026) — Further expansion adding 43,566 Model Year 2024 Alabama-built Tundra trucks for main bearing seizure risk.
21. **Nissan Rogue (`nissan-rogue-vc-turbo-engine`):**
    - NHTSA ODI Preliminary Evaluation `PE23-023` (Dec 13, 2023) — 1.5L / 2.0L VC-Turbo engine bearing & L-link failures causing sudden loss of motive power.
    - NHTSA Recall `25V-437` (Jun 27, 2025) — 2021–2024 Rogue 1.5L VC-Turbo main / A- / C- / L-link bearing manufacturing defect causing engine seizure.
    - NHTSA Recall `26V-080` (Feb 12, 2026) — Amended 2023–2025 Rogue 1.5L VC-Turbo high engine oil temperature lubrication breakdown & bearing seizure recall.
22. **Volkswagen ID.4 (`volkswagen-id4-software-door-handles`):**
    - NHTSA Recall `24V-344` / VW Campaign `919A` (May 16, 2024) — 2021–2023 ID.4 infotainment & instrument panel software failure causing blank speedometer & rearview camera screens.
    - NHTSA Recall `24V-651` / VW Campaign `57J9` (Sep 4, 2024) — 2021–2024 ID.4 door handle water ingress causing unexpected door opening while driving (superseding `23V-213` / `23V-312`).
    - NHTSA Recall `25V-125` / VW Campaign `93CJ` (Feb 27, 2025) — On-Board Charger (OCDC) failure preventing 12V battery charging & causing loss of drive power.
    - NHTSA Recall `26V-030` / VW Campaign `93EA` (Jan 20, 2026) — 2023–2025 ID.4 HV battery self-discharge anomaly detection software update.
    - NHTSA Recall `26V-630` / VW Campaign `93EX` (Sep 30, 2026) — 2023–2026 ID.4 traction battery fire-risk recall with temporary 80% maximum charging limit.

#### Live NHTSA Recalls API Verification Expansion (December 10, 2026 — Hubs 23–34)

Verified directly against `https://api.nhtsa.gov/recalls/recallsByVehicle` on **December 10, 2026**:

23. **Tesla Cybertruck (`tesla-cybertruck-accelerator-drive-inverter`):**
    - NHTSA Recalls `24V-276` (Apr 17, 2024, accelerator pedal pad entrapment), `24V-456` (Jun 19, 2024, front wiper motor controller), `24V-832` (Nov 5, 2024, drive inverter loss of drive power), `25V-170` (Mar 19, 2025, light-bar/trim delamination), and `26V-255` (Apr 22, 2026, wheel hub brake rotor stud hole cracking).
24. **Cadillac LYRIQ (`cadillac-lyriq-brake-software-charging`):**
    - NHTSA Recalls `24V-320` (May 9, 2024, rear drive unit wiring insulation), `24V-589` (Aug 8, 2024, AWD ABS brake pressure release), `25V-356` (May 29, 2025, blank driver video display), `25V-483` (Jul 24, 2025, loose HV battery floor bolts), and `26V-717` (Oct 29, 2026, BSCM braking software defect).
25. **Lucid Air (`lucid-air-power-loss-hv-heater`):**
    - NHTSA Recalls `24V-495` (Jun 29, 2024, HV coolant heater defroster failure), `24V-497` (Jul 1, 2024, HVIL contactor disconnect in motion), `24V-836` (Nov 5, 2024, rear subframe wiring harness RDU power loss), `26V-193` (Mar 27, 2026, half-shaft bolt disconnect following `25V-669`), `26V-309` (May 13, 2026, Gen 4 inverter power loss), and `26V-540` (Aug 21, 2026, exterior lighting overcurrent fire risk).
26. **Honda CR-V / CR-V Hybrid (`honda-crv-steering-fuel-pump`):**
    - NHTSA Recalls `23V-588` (Aug 17, 2023, Hybrid e-CVT power loss), `23V-858` (Dec 19, 2023, fuel pump impeller stall), `24V-744` (Oct 4, 2024, steering gearbox worm wheel sticky steering), `24V-745` (Oct 4, 2024, Hybrid HV battery busbar), `24V-763` (Oct 15, 2024, Hybrid high-pressure fuel pump leak), and `25V-378` (Jun 6, 2025, Hybrid fuel feed hose leak).
27. **BMW i4 / iX (`bmw-i4-ix-hv-battery-software`):**
    - NHTSA Recalls `22V-944` (Dec 20, 2022, HV battery ECU software shutdown), `23V-295` (Apr 26, 2023, cell monitoring circuit fault), `23V-449` (Jun 28, 2023, Combined Charging Unit power interruption), `25V-470` (Jul 16, 2025, HV battery cell module assembly stress), and `25V-395` (Jul 23, 2025, electric drive motor HV shutdown software).
28. **Mercedes-Benz EQE / EQS (`mercedes-benz-eqe-eqs-propulsion-bms`):**
    - NHTSA Recalls `23V-309` (May 2, 2023, HV battery monitoring software), `23V-405` (Jun 5, 2023, electric drivetrain software power loss), `24V-115` (Feb 16, 2024, 80A fuse propulsion/fire risk), `24V-372` (May 28, 2024, BMS HV shutdown software), `25V-255` (May 12, 2025, follow-up fuse box recall), and `25V-533` (Aug 20, 2025, EQE steering coupling bolt).
29. **Porsche Taycan (`porsche-taycan-hv-battery-charging`):**
    - NHTSA Recalls `24V-215` / `24V-217` (Mar 20, 2024, HV battery module short circuit), `24V-455` (Jun 19, 2024, front brake hose fluid leak), `24V-731` / `24V-732` (Oct 1, 2024, expanded HV battery short-circuit monitoring & replacement), `25V-415` (Jul 15, 2025, front air suspension strut retaining ring), and `25V-896` (Dec 19, 2025, blank rearview camera).
30. **Ford Explorer (`ford-explorer-rear-axle-camera-transmission`):**
    - NHTSA Recalls `23V-342` / `25V-159` (May 12, 2023 & Mar 14, 2025, 360-degree camera failure), `23V-675` / `25V-166` (Oct 6, 2023 & Mar 14, 2025, rear axle bolt fracture / driveshaft disconnect), `26V-123` (Mar 4, 2026, flipped rearview camera image), `26V-371` / `26V-402` (Jun 2026, 10R60 transmission PCM reset & park-pawl damage), and `26V-781` (Nov 24, 2026, connecting rod fracture / engine fire risk).
31. **Chevrolet Silverado 1500 (`chevrolet-silverado-1500-transmission-lifters`):**
    - NHTSA Recalls `24V-674` (Sep 12, 2024, low brake fluid warning lamp), `24V-797` (Oct 24, 2024, diesel 10-speed transmission control valve rear-wheel lock-up), `25V-274` (Apr 24, 2025, 6.2L L87 V8 crankshaft/connecting rod bearing seizure), and `26V-083` (Feb 13, 2026, follow-up transmission recall for improper `24V-797` repairs).
32. **Mazda CX-90 / CX-90 PHEV (`mazda-cx90-phev-hybrid-steering`):**
    - NHTSA Recalls `23V-719` (Oct 26, 2023, PHEV engine/motor shutdown), `24V-022` (Jan 18, 2024, steering worm gear loss of power assist), `24V-349` (May 16, 2024, false AEB braking), `24V-814` (Oct 31, 2024, Dash ESU defroster/camera/cooling warnings), `24V-815` / `24V-817` (Oct 31, 2024, PCM/ECM & inverter loss of drive power), and `25V-568` (Sep 2, 2025, MHEV fuel gauge stall risk).
33. **Volvo XC90 / XC90 Recharge PHEV (`volvo-xc90-recharge-hv-battery-software`):**
    - NHTSA Recalls `22V-793` (Oct 20, 2022, ECM combustion engine no-start power loss), `23V-001` (Jan 5, 2023, steering gearbox screw lock-up), `23V-012` (Jan 19, 2023, BCM2 ABS/ESC loss), `25V-179` (Mar 24, 2025, 2020–2022 PHEV HV battery short-circuit fire risk), and `25V-282` / `25V-908` (May 8 & Dec 23, 2025, rearview camera display software).
34. **Kia Telluride (`kia-telluride-seat-power-drive`):**
    - NHTSA Recalls `24V-077` (Feb 7, 2024, 2024 valve spring fracture & engine fire risk), `24V-214` (Mar 21, 2024, intermediate shaft / driveshaft rollaway in PARK), `24V-407` (Jun 6, 2024, power seat motor fire risk), `26V-105` (Feb 24, 2026, 2025 power front seat back frame), and `26V-430` (Jul 2, 2026, expanded power seat motor fire recall covering improper `24V-407` repairs).

---

## 4. Illustrative Seed Benchmarks Notice (`src/data/oem-benchmarks.json`)

> **IMPORTANT COMPLIANCE DISCLOSURE:** All 20 records in `src/data/oem-benchmarks.json` are explicitly flagged `"isSeedBenchmark": true` and represent **illustrative California benchmark seed data** modeled around statutory AB 1755 (30/60-day), BBB AUTO LINE (40–85 day), attorney pre-suit (90–160 day), and California Superior Court litigation (240–420 day) timelines. They are **not** historical settlement guarantees or representations of specific law firm outcomes (strictly complying with California SB 37 and CRPC Rule 7.1). Real user-submitted anonymized outcomes are stored separately in SQLite (`benchmark_submissions`) with `isSeedBenchmark: false`.

---

## 5. Sample Repair Order Case Packs (`src/data/sample-repair-orders.json`)

All 3 sample case packs (`pack-ioniq5-ca`, `pack-wrangler4xe-ca`, `pack-tacoma-ca`) contain **synthetic, realistic demonstration data** (synthetic VINs, synthetic RO numbers, and realistic multi-line dealership invoice text) grounded in real California statutory tracks and verified NHTSA recall/TSB campaigns:
- `pack-ioniq5-ca`: AB 1755 Opt-In, 3 ROs, 36 days out of service, ICCU safety defect, RO #2 deliberately missing `mileageOut` (`null`) to exercise the Evidence Gap Auditor.
- `pack-wrangler4xe-ca`: AB 1755 Opt-In, 3 ROs, 33 days out of service, $68,450 high-value PHEV with HV battery fire/propulsion defect to exercise Early Branching.
- `pack-tacoma-ca`: Non-Opt-In Traditional Song-Beverly track, 4 ROs, 27 days out of service, 8-speed transmission failure triggering CA Civ. Code § 1793.22(b)(2) without CCP § 871.24 pre-suit notice.
