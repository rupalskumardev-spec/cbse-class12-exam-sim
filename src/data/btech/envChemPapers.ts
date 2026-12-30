import type { SamplePaper } from '../../types/exam';
import { buildCsvtuPaper } from './btechBuilder';
import type { BtechPaperSpec } from './btechBuilder';

const ENV_CHEM_SPECS: BtechPaperSpec[] = [
  {
    paperNumber: 1,
    focusSubtitle: 'Standard University Level',
    units: [
      {
        unitTitle: 'Unit I: Atmospheric Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Classify air pollutants based on origin (primary and secondary) and states of matter with examples.', answer: 'By Origin: Primary pollutants are emitted directly from sources (CO, SO₂, NO, fly ash); Secondary pollutants form via atmospheric chemical reactions (O₃, PAN, H₂SO₄ mist, smog). By State of Matter: Gaseous (CO₂, SO₂, NOₓ, VOCs) and Particulate (dust, smoke, mist, fumes, PM2.5/PM10).' },
          { label: '(b)', marks: 8, prompt: 'Explain the structure and composition of the atmosphere with a neat diagram showing altitude, temperature range, and major chemical species.', answer: 'Composition: N₂ (78.08%), O₂ (20.95%), Ar (0.93%), CO₂ (~0.04%), trace gases & H₂O vapour. Four Thermal Layers: (1) Troposphere (0–11 km, +15°C to −56°C; N₂, O₂, CO₂, H₂O); (2) Stratosphere (11–50 km, −56°C to −2°C; O₃ ozone layer); (3) Mesosphere (50–85 km, −2°C to −92°C; O₂⁺, NO⁺); (4) Thermosphere (85–500 km, rises >1200°C; O⁺, O₂⁺, e⁻).' },
          { label: '(c)', marks: 8, prompt: 'Explain the mechanism of photochemical smog formation. What are its harmful effects and control measures?', answer: 'Mechanism (Los Angeles smog): Morning sunlight photolyzes NO₂ → NO + O·; atomic O reacts with O₂ → O₃ (ozone); O₃ & hydrocarbons (VOCs) react via free radicals to form PAN (peroxyacetyl nitrate), aldehydes, and acrolein. Harmful Effects: Eye/lung irritation, asthma, rubber cracking, crop damage. Control: Catalytic converters in vehicles, ultra-low VOC fuels, public transit.' },
          { label: '(d)', marks: 8, prompt: 'Explain the mechanism of stratospheric ozone layer depletion and discuss the objectives of the Montreal Protocol.', answer: 'Mechanism: CFCs (e.g. CF₂Cl₂) diffuse into stratosphere and photolyze under UV: CF₂Cl₂ + hν → Cl· + ·CF₂Cl. Chlorine radical catalytically destroys ozone: Cl· + O₃ → ClO· + O₂; ClO· + O → Cl· + O₂ (1 Cl atom destroys ~100,000 O₃ molecules). Montreal Protocol (1987): Binding global treaty phasing out Ozone-Depleting Substances (CFCs, halons, HCFCs) to restore the ozone layer.' },
        ],
      },
      {
        unitTitle: 'Unit II: Water & Soil Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define Biochemical Oxygen Demand (BOD) and Chemical Oxygen Demand (COD).', answer: 'BOD is the dissolved oxygen (mg/L) consumed by aerobic microorganisms to biodegrade organic matter in water over 5 days at 20°C. COD is the total oxygen equivalent (mg/L) required to chemically oxidize BOTH biodegradable and non-biodegradable organic matter using strong dichromate (K₂Cr₂O₇/H₂SO₄).' },
          { label: '(b)', marks: 8, prompt: 'Explain the DO sag curve with a neat diagram. The DO of a 0.1% diluted water sample changed from 7.8 mg/L to 2.8 mg/L after 5 days of incubation at 20°C. Calculate the BOD of the sample.', answer: 'DO Sag Curve plots river Dissolved Oxygen vs distance/time downstream of sewage discharge, showing deoxygenation (drop to critical DO deficit) followed by reaeration recovery.\nNumerical: Dilution factor P = 0.1% = 0.001; DO_i = 7.8 mg/L; DO_f = 2.8 mg/L.\nBOD₅ = (DO_i − DO_f) / P = (7.8 − 2.8) / 0.001 = 5.0 / 0.001 = 5,000 mg/L.' },
          { label: '(c)', marks: 8, prompt: 'Describe heavy metal pollution in water with reference to lead (Pb), mercury (Hg), cadmium (Cd), and chromium (Cr) and their biochemical effects.', answer: 'Pb (batteries/pipes): binds sulfhydryl groups, inhibits haemoglobin synthesis, damages brain/kidneys. Hg (chlor-alkali/methylmercury): crosses blood-brain barrier, causes Minamata neurological palsy. Cd (electroplating/batteries): replaces Zn in enzymes, causes Itai-Itai bone pain & renal damage. Cr(VI) (tanneries/plating): strong oxidizer, carcinogenic, causes dermatitis & ulcers.' },
          { label: '(d)', marks: 8, prompt: 'Explain eutrophication (types, causes, and effects) and discuss groundwater pollution mitigation strategies.', answer: 'Eutrophication is excessive nutrient enrichment (N & P from sewage/fertilizers) causing algal blooms, light blockage, and hypoxic fish kills (Types: Natural vs Cultural/Anthropogenic). Groundwater mitigation: lined landfills, septic tank regulation, precision fertilizer use, industrial zero-liquid discharge, and rainwater recharge.' },
        ],
      },
      {
        unitTitle: 'Unit III: Industrial Pollutants',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What are biodegradable polymers? Give two examples and state their environmental benefits.', answer: 'Biodegradable polymers break down naturally via microbial enzymatic hydrolysis into harmless CO₂, H₂O, and biomass. Examples: PHBV (Poly-β-hydroxybutyrate-co-β-hydroxyvalerate), PLA (Polylactic acid), Nylon-2-Nylon-6. Benefits: eliminates persistent landfill microplastics and reduces fossil-fuel dependence.' },
          { label: '(b)', marks: 8, prompt: 'Differentiate between thermoplastics and thermosetting plastics. Discuss the environmental implications of plastic waste.', answer: 'Thermoplastics (PE, PVC, PET): linear/branched chains, soften on heating, recyclable. Thermosets (Bakelite, epoxy, melamine): 3D cross-linked networks, char without melting, non-remoldable. Plastic waste implications: 400+ year persistence, marine entanglement, microplastics entering food chains, toxic dioxin emissions if burned openly.' },
          { label: '(c)', marks: 8, prompt: 'Explain the sources, characteristics, and human health effects of asbestos pollution.', answer: 'Sources: Asbestos-cement roofing, brake linings, insulation, demolition dust. Characteristics: fibrous silicate mineral (chrysotile/crocidolite), heat-resistant, inhalable microscopic needles. Health Effects: Asbestosis (lung fibrosis), pleural mesothelioma cancer, and lung carcinoma.' },
          { label: '(d)', marks: 8, prompt: 'Describe the sources, characteristics, and wastewater treatment methods for the textile and electroplating industries.', answer: 'Textile Effluent: High colour/dyes, COD, pH, salts from scouring/dyeing; treated via equalization, coagulation-flocculation, activated sludge + advanced oxidation/ozonation. Electroplating Effluent: Cyanides, Cr(VI), Ni, Cu, acidic pH; treated via alkaline chlorination of cyanide, Cr(VI)→Cr(III) reduction with FeSO₄/bisulfite, lime precipitation, and ion-exchange.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Environmental Sampling & Analysis',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between grab sampling and composite sampling of water.', answer: 'Grab Sample: Single sample collected at one spot and instant—reflects snapshot quality (used for pH, DO, oil & grease). Composite Sample: Multiple timed/flow-proportioned samples mixed together over 24 hours—represents average effluent load for BOD/COD.' },
          { label: '(b)', marks: 8, prompt: 'Explain the construction and working principle of a High Volume Air Sampler with a neat diagram. Calculate the particulate matter concentration (µg/m³) if a sampler runs at 1.2 m³/min for 8 hours and collects 180 mg of particulate matter.', answer: 'HVS draws ambient air through a gabled hood over a pre-weighed glass-fibre filter (capturing SPM/PM10) using a high-speed blower and flow-rate rotameter.\nCalculation: Time = 8 × 60 = 480 min. Total Air Volume V = 1.2 × 480 = 576 m³. Mass = 180 mg = 180,000 µg. Concentration = 180,000 / 576 = 312.5 µg/m³.' },
          { label: '(c)', marks: 8, prompt: 'Describe the principle and analytical methods for estimating SO₂ and NO₂ in ambient air.', answer: 'SO₂ (West & Gaeke Method): Scrubbed in sodium tetrachloromercurate (TCM) forming dichlorosulfitomercurate, reacted with pararosaniline & formaldehyde to give red-violet dye measured at 548–560 nm. NO₂ (Jacob & Hochheiser Modified Method): Absorbed in NaOH/NaAsO₂ forming nitrite ion, diazotized with sulfanilamide & NEDA to give pink azo dye measured at 540 nm.' },
          { label: '(d)', marks: 8, prompt: 'Explain the spectrophotometric determination of chromium (DPC method) and arsenic in water samples.', answer: 'Cr(VI) (Diphenylcarbazide Method): Cr(VI) reacts with 1,5-diphenylcarbazide in acidic medium to form a red-violet complex measured at 540 nm. Arsenic (Silver Diethyldithiocarbamate / SDDC Method): As is reduced by Zn/HCl to arsine gas (AsH₃), bubbled into SDDC in pyridine forming a red complex measured at 535 nm.' },
        ],
      },
      {
        unitTitle: 'Unit V: Case Studies & Waste Management',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define e-waste and list two major environmental hazards associated with improper e-waste disposal.', answer: 'E-waste comprises discarded electrical and electronic equipment (computers, phones, TVs, batteries). Hazards: (1) Leaching of toxic lead, mercury, and cadmium into soil and groundwater; (2) Release of carcinogenic dioxins and brominated flame retardants during open burning.' },
          { label: '(b)', marks: 8, prompt: 'Discuss the Bhopal gas leak tragedy as an environmental case study, including its causes, chemical involved, and long-term impacts.', answer: 'Date: Night of 2–3 Dec 1984 at Union Carbide India Ltd., Bhopal. Chemical: ~40 tonnes of Methyl Isocyanate (MIC, CH₃NCO). Causes: Water ingress into MIC Tank E610 triggering exothermic runaway polymerization while refrigeration, scrubber, and flare tower safety systems were offline. Long-term Impacts: Thousands dead immediately, chronic respiratory/ocular/reproductive disorders, and persistent organochlorine soil/groundwater contamination.' },
          { label: '(c)', marks: 8, prompt: 'Discuss the Chernobyl nuclear disaster as an environmental case study and lessons learned for nuclear safety.', answer: 'Date: 26 April 1986 at Reactor No. 4, Chernobyl (Ukraine). Cause: Flawed safety test with disabled emergency cooling & positive void coefficient in RBMK reactor caused steam explosion and graphite fire releasing I-131, Cs-137, Sr-90 across Europe. Lessons: Mandatory containment domes, fail-safe reactor physics, transparent safety culture, and international IAEA emergency protocols.' },
          { label: '(d)', marks: 8, prompt: 'Explain the classification, collection, treatment, and safe disposal of biomedical and hazardous wastes.', answer: 'Biomedical Waste Rules (4 Color Bins): Yellow (anatomical/soiled — incineration/deep burial), Red (contaminated plastics/tubing — autoclaving + shredding + recycling), White (translucent puncture-proof sharps — autoclaving/encapsulation), Blue (glassware/implants — disinfection + recycling). Hazardous waste requires manifest tracking, neutralization/incineration, and double-lined TSDF secure landfills.' },
        ],
      },
    ],
  },
  {
    paperNumber: 2,
    focusSubtitle: 'Pollutant Chemistry & Policy Focus',
    units: [
      {
        unitTitle: 'Unit I: Atmospheric Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What are ambient air quality standards? Name any two criteria air pollutants.', answer: 'Ambient air quality standards (NAAQS) are legally enforceable maximum permissible pollutant concentrations in outdoor air set to protect human health and ecosystems. Two criteria pollutants: PM2.5 / PM10, SO₂ (also NO₂, CO, O₃, Pb).' },
          { label: '(b)', marks: 8, prompt: 'Discuss the sources, environmental fate, and health effects of SO₂, CO, and particulate matter (PM2.5 and PM10).', answer: 'SO₂ (coal power/smelting): oxidizes to H₂SO₄ acid rain; causes bronchoconstriction. CO (incomplete vehicle combustion): oxidizes slowly to CO₂; binds haemoglobin forming carboxyhaemoglobin causing hypoxia. PM2.5/PM10 (dust, diesel soot, biomass): settles or stays airborne long distances; PM2.5 penetrates deep alveoli triggering cardiovascular and respiratory disease.' },
          { label: '(c)', marks: 8, prompt: 'Explain greenhouse gases, global warming, and the key commitments under the Kyoto Protocol.', answer: 'GHGs (CO₂, CH₄, N₂O, CFCs, H₂O) absorb outgoing terrestrial infrared radiation, warming the troposphere (Global Warming). Kyoto Protocol (1997): Established legally binding GHG emission reduction targets (~5.2% below 1990 levels in 2008–12) for Annex-I developed nations with Clean Development Mechanism (CDM) and emissions trading.' },
          { label: '(d)', marks: 8, prompt: 'Explain the chemistry of acid rain formation, its effects on ecosystems and materials, and atmospheric dispersion factors.', answer: 'Chemistry: SO₂ + OH·/O₂ + H₂O → H₂SO₄; NO₂ + OH· → HNO₃ (rain pH < 5.6). Effects: Lake acidification killing fish, forest soil nutrient leaching, marble cancer on monuments (CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O). Dispersion factors: Wind speed/direction, atmospheric stability (lapse rate vs thermal inversion), and stack height.' },
        ],
      },
      {
        unitTitle: 'Unit II: Water & Soil Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define temporary and permanent hardness of water.', answer: 'Temporary hardness is caused by dissolved bicarbonates of Ca²⁺ and Mg²⁺ and is removed simply by boiling. Permanent hardness is caused by chlorides and sulphates of Ca²⁺/Mg²⁺ and requires chemical softening (Lime-Soda, Zeolite, Ion-exchange).' },
          { label: '(b)', marks: 8, prompt: 'Explain the water quality parameters: alkalinity, hardness, and dissolved oxygen (DO), along with their significance.', answer: 'Alkalinity (OH⁻, CO₃²⁻, HCO₃⁻): buffers pH against acid shocks. Hardness (Ca²⁺, Mg²⁺ as CaCO₃ eq): causes boiler scaling and soap wastage. DO (mg/L): essential for aquatic respiration (>4–5 mg/L needed for fish) and self-purification of rivers.' },
          { label: '(c)', marks: 8, prompt: 'Discuss thermal pollution and the environmental impact of soaps and detergents in aquatic bodies.', answer: 'Thermal pollution (hot cooling-water discharge from power plants) lowers DO solubility and accelerates fish metabolism, causing thermal shock. Synthetic detergents (branched alkylbenzenesulfonates & phosphate builders) create persistent surface foam blocking reaeration and drive phosphate eutrophication.' },
          { label: '(d)', marks: 8, prompt: 'Draw and explain a typical soil profile. Discuss the major sources and effects of soil pollution.', answer: 'Soil Horizons: O (organic humus) → A (topsoil, minerals+humus) → E (eluviated zone) → B (subsoil, clay/iron accumulation) → C (weathered parent rock) → R (bedrock). Sources: Agrochemicals, industrial sludge, mining tailings, e-waste. Effects: Reduced fertility, heavy-metal crop uptake, groundwater leaching.' },
        ],
      },
      {
        unitTitle: 'Unit III: Industrial Pollutants',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What are PCBs and dioxins? State one major source of each.', answer: 'PCBs (Polychlorinated Biphenyls): Persistent toxic industrial fluids formerly used in electrical transformers and capacitors. Dioxins (e.g., TCDD): Unintended carcinogenic chlorinated byproducts formed during municipal waste incineration, PVC burning, and chlorine paper bleaching.' },
          { label: '(b)', marks: 8, prompt: 'Discuss pesticides and chemical carcinogens, highlighting their bioaccumulation and health risks.', answer: 'Organochlorine pesticides (DDT, endrin) are lipophilic and resist decay—bioaccumulating in fatty tissues and biomagnifying up food chains (thinning bird eggshells, endocrine disruption). Chemical carcinogens (benzene, vinyl chloride, PAHs, aflatoxins) mutate DNA triggering leukaemia, liver, and lung cancers.' },
          { label: '(c)', marks: 8, prompt: 'Explain the classification and risk analysis of food additives.', answer: 'Classification: Preservatives (sodium benzoate, nitrites), Antioxidants (BHA, BHT), Emulsifiers/Stabilizers, Artificial Sweeteners (aspartame), Food Colours. Risk Analysis: Hazard ID → Dose-Response (NOAEL / Acceptable Daily Intake ADI) → Exposure Assessment → Regulatory Limits (FSSAI/FDA).' },
          { label: '(d)', marks: 8, prompt: 'Describe the waste characteristics and treatment approaches for pulp & paper and petroleum refinery effluents.', answer: 'Pulp & Paper: Dark black liquor, high lignin/COD/BOD, chlorinated organics; treated via chemical recovery boilers, anaerobic digestion, activated sludge, and colour adsorption. Petroleum Refinery: Oil & grease, phenols, sulphides, ammonia; treated via API gravity oil-water separators, Dissolved Air Flotation (DAF), biological trickling/activated sludge, and sulphide stripping.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Environmental Sampling & Analysis',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define active and passive air sampling.', answer: 'Active Sampling uses a mechanical pump to pull a known volume of air through a filter or chemical bubbler (fast, accurate concentration). Passive Sampling relies on natural molecular diffusion onto a coated badge/tube without power (cheap, long-term average).' },
          { label: '(b)', marks: 8, prompt: 'Discuss precipitation and filtration methods for particulate air pollutant sampling in detail.', answer: 'Filtration (Glass-fibre / PTFE membrane filters in HVS/PM2.5 samplers) traps particulates gravimetrically by pore size and impaction. Precipitation methods include Electrostatic Precipitation (ionizes particles to collect on charged plates—high efficiency for sub-micron aerosols) and Thermal Precipitation (thermophoretic drift onto cool surfaces).' },
          { label: '(c)', marks: 8, prompt: 'Explain the spectrophotometric determination of fluoride in water using the SPADNS method.', answer: 'Fluoride reacts with a dark-red Zirconium–SPADNS dye lake, bleaching colour proportionally to fluoride concentration because F⁻ forms a stable colourless [ZrF₆]²⁻ complex. Absorbance decrease is measured at 570 nm against standards.' },
          { label: '(d)', marks: 8, prompt: 'Explain Environmental Impact Assessment (EIA): its role, key characteristics, and a neat flow diagram of the EIA process.', answer: 'EIA predicts environmental, social, and health consequences of proposed projects BEFORE approval. Flow: Screening → Scoping → Baseline Study → Impact Prediction & Mitigation → Public Hearing → EIA Report & Decision → Post-Project Monitoring & EMP.' },
        ],
      },
      {
        unitTitle: 'Unit V: Case Studies & Waste Management',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define Municipal Solid Waste (MSW).', answer: 'MSW comprises everyday solid and semi-solid wastes generated from households, commercial shops, markets, institutions, and street sweeping (organic food scraps, paper, plastics, glass, metals), excluding industrial hazardous/biomedical waste.' },
          { label: '(b)', marks: 8, prompt: 'Discuss the Minamata tragedy as an environmental case study, specifying the chemical dumped and its biological effects.', answer: 'Location: Minamata Bay, Japan (1950s). Chemical: Methylmercury (CH₃Hg⁺) discharged in Chisso Corp. acetaldehyde wastewater. Biological Effects: Bioaccumulated in shellfish and fish; caused severe CNS neurotoxicity ("Minamata disease" — ataxia, tunnel vision, paralysis, congenital birth defects, and deaths).' },
          { label: '(c)', marks: 8, prompt: 'Discuss the causes and environmental effects of the Santa Barbara oil spill episode.', answer: 'Date: Jan 1969 off California coast (Union Oil Platform A blowout). Cause: Inadequate well casing ruptured pressurized seabed faults releasing ~3 million gallons of crude oil. Effects: Killed thousands of seabirds, dolphins, seals, devastated intertidal marine ecosystems, and spurred modern environmental laws (NEPA/Earth Day).' },
          { label: '(d)', marks: 8, prompt: 'Write a detailed note on the Delhi air pollution crisis: major contributors, seasonal factors, and mitigation strategies.', answer: 'Contributors: Vehicular diesel/petrol exhaust, construction road dust, industrial coal/brick kilns, regional stubble burning. Seasonal Factors: Winter low wind speed, cold high pressure, and shallow temperature inversion trap smog near ground. Mitigation: BS-VI fuels, Metro expansion, EV transition, anti-smog water sprinkling, crop-residue bio-decomposers/happy seeders, GRAP emergency curbs.' },
        ],
      },
    ],
  },
  {
    paperNumber: 3,
    focusSubtitle: 'Numericals & Analysis Focus',
    units: [
      {
        unitTitle: 'Unit I: Atmospheric Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is meant by carbon footprint?', answer: 'Carbon footprint is the total greenhouse gas emissions (expressed in tonnes of CO₂-equivalent, tCO₂e) caused directly and indirectly by an individual, event, organization, or product lifecycle.' },
          { label: '(b)', marks: 8, prompt: 'Explain the role of volatile organic compounds (VOCs) and nitrogen oxides in generating photochemical oxidants.', answer: 'NO₂ photolyzes to NO + O → forms O₃. Normally NO destroys O₃ back to NO₂; however, VOCs oxidize into peroxy radicals (RO₂·) that convert NO → NO₂ WITHOUT consuming O₃, allowing ground-level ozone (O₃), PAN, and aldehydes to accumulate rapidly.' },
          { label: '(c)', marks: 8, prompt: 'Discuss global warming mitigation strategies including renewable transition and carbon sequestration.', answer: 'Renewable Transition: Solar PV, wind, green hydrogen, grid storage replacing coal power. Energy Efficiency: EVs, green buildings. Carbon Sequestration: Biological (afforestation, soil carbon, wetlands) and Geological CCS (capturing power-plant CO₂ and injecting into deep saline aquifers).' },
          { label: '(d)', marks: 8, prompt: 'Explain pollutant transport and dispersion in the atmosphere with reference to meteorological factors.', answer: 'Key factors: Wind Speed (dilutes plume inversely with speed), Wind Direction (determines downwind receptors), Atmospheric Stability / Environmental Lapse Rate vs Adiabatic Lapse Rate (unstable air disperses well via looping plumes; stable/inverted air traps pollutants near surface causing fumigation/fanning).' },
        ],
      },
      {
        unitTitle: 'Unit II: Water & Soil Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Draw and briefly explain the hydrological cycle.', answer: 'Solar-driven continuous circulation of water: Evaporation & Transpiration → Condensation (clouds) → Precipitation (rain/snow) → Surface Runoff & Infiltration (groundwater recharge) returning to oceans.' },
          { label: '(b)', marks: 8, prompt: 'A 5% diluted wastewater sample has dilution water DO = 3.6 mg/L, sample DO = 0.8 mg/L, and DO after 5 days = 0.7 mg/L. Given k = 0.12 day⁻¹, calculate: (i) BOD₅ and (ii) Ultimate BOD (L₀).', answer: 'Initial mixture DO_i = (0.05 × 0.8) + (0.95 × 3.6) = 0.04 + 3.42 = 3.46 mg/L.\n(i) BOD₅ = (DO_i − DO₅) / P = (3.46 − 0.7) / 0.05 = 2.76 / 0.05 = 55.2 mg/L.\n(ii) Using BOD₅ = L₀(1 − e^{−kt}) with k = 0.12 day⁻¹, t = 5 d: 1 − e^{−0.6} = 1 − 0.5488 = 0.4512 ⇒ L₀ = 55.2 / 0.4512 ≈ 122.34 mg/L (Note: if base-10 k₁₀ = 0.12 is used, L₀ = 55.2 / (1 − 10^{−0.6}) ≈ 73.72 mg/L).' },
          { label: '(c)', marks: 8, prompt: 'Discuss the sources and toxic effects of arsenic (As) and cadmium (Cd) in drinking water.', answer: 'Arsenic (geogenic alluvial aquifers, pesticides): causes hyperkeratosis, skin lesions, Blackfoot disease, and bladder/skin cancer. Cadmium (plating, smelting, phosphate fertilizers): accumulates in renal cortex causing kidney tubular necrosis and painful bone demineralization (Itai-Itai).' },
          { label: '(d)', marks: 8, prompt: 'Explain various soil remediation techniques used to control soil contamination.', answer: 'Physical/Thermal: Soil washing, vapour extraction, thermal desorption, excavation/capping. Chemical: Oxidation/reduction, pH stabilization/immobilization. Biological: Bioremediation (microbial degradation of hydrocarbons), Phytoremediation (hyperaccumulator plants extracting heavy metals like Pb/Cd/As).' },
        ],
      },
      {
        unitTitle: 'Unit III: Industrial Pollutants',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define the functionality of a monomer and list its types.', answer: 'Functionality is the number of reactive bonding sites available in a monomer molecule to form covalent polymer links. Types: Bifunctional (f=2, forms linear thermoplastics like ethylene) and Polyfunctional (f ≥ 3, forms cross-linked thermosets like phenol/formaldehyde).' },
          { label: '(b)', marks: 8, prompt: 'Discuss microplastics and polymer persistence in terrestrial and aquatic food chains.', answer: 'Microplastics (<5 mm) originate from tire wear, synthetic textiles, microbeads, and UV fragmentation of macroplastics. Ingested by plankton, worms, and fish, they cause gut blockage, absorb hydrophobic toxins (PCBs), and transfer up trophic levels into human seafood and drinking water.' },
          { label: '(c)', marks: 8, prompt: 'Explain the classification, hazards, and management of radioactive waste.', answer: 'Classification: Low-Level (gloves, lab tools), Intermediate-Level (resins, reactor parts), High-Level (spent nuclear fuel). Hazards: Ionizing radiation causing acute radiation sickness, genetic mutations, and cancers. Management: Delay-and-decay storage pools, vitrification in borosilicate glass, and deep geological repositories.' },
          { label: '(d)', marks: 8, prompt: 'Describe the effluent characteristics and treatment processes for the leather and fertilizer industries.', answer: 'Leather Tannery: High BOD/COD, suspended solids, sulphides, salts, Cr(III); treated via screening, sulfide oxidation, chrome recovery/precipitation, UASB anaerobic + activated sludge. Fertilizer Industry: High NH₃, urea, nitrates, phosphates, fluoride; treated via ammonia steam-stripping, biological nitrification-denitrification, and lime phosphate precipitation.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Environmental Sampling & Analysis',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Write the name and working concentration range for the spectrophotometric determination of arsenic in water.', answer: 'Method: Silver Diethyldithiocarbamate (SDDC) Spectrophotometric Method (measured at 535 nm). Working concentration range: ~0.01 to 0.2 mg/L (or 1 to 20 µg As in sample aliquot; Molybdenum Blue method is also used in ~0.01–1 mg/L range).' },
          { label: '(b)', marks: 8, prompt: 'Calculate the SPM concentration (µg/m³) for a 24-hour High Volume Sampler run: initial flow rate = 1.7 m³/min, final flow rate = 1.55 m³/min, clean filter weight = 5.0000 g, exposed filter weight = 5.3480 g.', answer: 'Average Flow Rate Q_avg = (1.70 + 1.55) / 2 = 1.625 m³/min.\nSampling Time t = 24 × 60 = 1440 min.\nTotal Air Volume V = 1.625 × 1440 = 2,340 m³.\nMass of SPM = 5.3480 − 5.0000 = 0.3480 g = 348,000 µg.\nSPM Concentration = 348,000 / 2,340 ≈ 148.72 µg/m³.' },
          { label: '(c)', marks: 8, prompt: 'Explain the spectrophotometric determination of nitrate in water using the brucine method.', answer: 'Nitrate (NO₃⁻) reacts with brucine sulfate in strongly acidic H₂SO₄ medium at controlled temperature (100°C water bath) forming a yellow complex whose absorbance is measured at 410 nm against a calibration curve.' },
          { label: '(d)', marks: 8, prompt: 'Discuss the major limitations and challenges of Environmental Impact Assessment (EIA) implementation in India.', answer: 'Challenges: Inadequate baseline data quality, consultant conflict-of-interest (paid by project proponent), late public hearings/low awareness, weak post-clearance EMP monitoring, and fragmented cumulative impact evaluation.' },
        ],
      },
      {
        unitTitle: 'Unit V: Case Studies & Waste Management',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is nuclear pollution? State two major sources.', answer: 'Nuclear pollution is the environmental release of radioactive isotopes emitting ionizing alpha, beta, or gamma radiation. Sources: (1) Nuclear power plant accidents/spent fuel leaks; (2) Uranium mining/milling tailings and nuclear weapons testing.' },
          { label: '(b)', marks: 8, prompt: 'Discuss the Love Canal episode as an environmental case study.', answer: 'Location: Niagara Falls, NY (late 1970s). Hooker Chemical buried ~21,000 tonnes of toxic chlorinated waste in an abandoned canal later sold for housing and an elementary school. Heavy rains leached benzene, dioxins, and chlorobenzenes into basements causing miscarriages & birth defects—triggering evacuation and the US Superfund (CERCLA) Act.' },
          { label: '(c)', marks: 8, prompt: 'Explain waste minimization strategies and the 3Rs (Reduce, Reuse, Recycle) framework for solid waste.', answer: 'Hierarchy: Reduce (source reduction, minimal packaging, process optimization) > Reuse (refillable containers, repair/refurbish) > Recycle (segregating paper, metals, glass, plastics into new feedstocks), cutting landfill volume and conserving virgin resources.' },
          { label: '(d)', marks: 8, prompt: 'Discuss the technical and regulatory challenges involved in e-waste recycling.', answer: 'Technical: Complex multi-material mixtures (plastics + heavy metals + rare earths), toxic flame retardants, lack of design-for-disassembly. Regulatory: Dominance of informal acid-bath backyard recyclers, poor consumer drop-off compliance, and weak enforcement of Extended Producer Responsibility (EPR) targets.' },
        ],
      },
    ],
  },
  {
    paperNumber: 4,
    focusSubtitle: 'Comparative & Applied Focus',
    units: [
      {
        unitTitle: 'Unit I: Atmospheric Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between PM2.5 and PM10 particulate matter.', answer: 'PM10: Coarse inhalable particles ≤ 10 µm (road dust, pollen, construction), trapped mostly in upper nose/bronchi. PM2.5: Fine particles ≤ 2.5 µm (combustion soot, secondary sulphates), penetrating deep into lung alveoli and bloodstream.' },
          { label: '(b)', marks: 8, prompt: 'Compare tropospheric ozone and stratospheric ozone in terms of formation, role, and environmental impact.', answer: 'Stratospheric ("Good" O₃, 15–35 km): Formed naturally by UV splitting O₂; shields Earth from harmful UV-B radiation. Tropospheric ("Bad" O₃, ground level): Secondary pollutant formed via sunlight + NOₓ + VOCs; toxic photochemical oxidant harming lungs and crops.' },
          { label: '(c)', marks: 8, prompt: 'Compare the objectives, target gases, and outcomes of the Kyoto Protocol and the Montreal Protocol.', answer: 'Montreal Protocol (1987): Protects ozone layer by phasing out CFCs/halons/HCFCs; universally ratified, ozone hole recovering. Kyoto Protocol (1997): Mitigates global warming by capping GHGs (CO₂, CH₄, N₂O, HFCs, PFCs, SF₆) for developed countries; mixed compliance, succeeded by Paris Agreement.' },
          { label: '(d)', marks: 8, prompt: 'Discuss indoor and outdoor air quality standards and their significance in public health protection.', answer: 'Outdoor NAAQS regulate SO₂, NO₂, PM2.5, PM10, O₃, CO, Pb to limit urban smog. Indoor standards address CO, formaldehyde, radon, VOCs, and biomass smoke (chulha)—vital because people spend 80–90% of time indoors.' },
        ],
      },
      {
        unitTitle: 'Unit II: Water & Soil Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Write any four differences between BOD and COD.', answer: '1. BOD measures biodegradable organics only; COD measures both biodegradable + non-biodegradable. 2. BOD uses microbes; COD uses chemical oxidant (K₂Cr₂O₇). 3. BOD takes 5 days; COD takes ~2–3 hours. 4. COD is always >= BOD.' },
          { label: '(b)', marks: 8, prompt: 'Explain oxygen deficit and the mathematical basis of the DO sag curve in a polluted river.', answer: 'Oxygen Deficit D = DO_sat − DO_actual. Streeter–Phelps Equation models competing deoxygenation (k_d L) and atmospheric reaeration (k_r D): dD/dt = k_d L − k_r D, yielding D(t) = [k_d L₀/(k_r − k_d)](e^{−k_d t} − e^{−k_r t}) + D₀ e^{−k_r t}.' },
          { label: '(c)', marks: 8, prompt: 'Discuss how agricultural runoff contributes to eutrophication and propose control measures.', answer: 'Excess urea/DAP fertilizers wash into lakes during irrigation/rain, spiking nitrate & phosphate levels and causing algal hypoxia. Controls: soil-test-based precision fertilizing, vegetated riparian buffer strips, slow-release fertilizers, and drip irrigation.' },
          { label: '(d)', marks: 8, prompt: 'Explain heavy metal speciation in aquatic systems and its effect on bioavailability.', answer: 'Metals exist as free hydrated ions (M²⁺), inorganic complexes, organic chelates, or sediment-bound precipitates. Free hydrated ions and lipophilic organometals (e.g., CH₃Hg⁺) are most bioavailable and toxic, whereas strongly complexed/precipitated forms at high pH are far less toxic.' },
        ],
      },
      {
        unitTitle: 'Unit III: Industrial Pollutants',
        parts: [
          { label: '(a)', marks: 4, prompt: 'How are dioxins formed during industrial processes?', answer: 'Dioxins form unintentionally at 200–650°C during incomplete combustion of chlorine-containing wastes/plastics, chlorine bleaching of wood pulp, and manufacture of chlorinated herbicides.' },
          { label: '(b)', marks: 8, prompt: 'Explain the degradation pathways of synthetic polymers in the environment.', answer: 'Pathways: Photodegradation (UV chain scission), Thermo-oxidative cleavage, Hydrolytic cleavage (ester/amide bonds in PET/nylon), and slow Microbial Biodegradation (extracellular enzymes oxidizing/mineralizing polymer oligomers).' },
          { label: '(c)', marks: 8, prompt: 'Discuss common food preservatives, antioxidants, and their toxicological safety evaluation.', answer: 'Preservatives (benzoates, sorbates, sulfites, nitrites) inhibit microbial spoilage; Antioxidants (BHA, BHT, tocopherols) prevent lipid rancidity. Safety evaluation determines NOAEL in animal bioassays and divides by 100× safety factor to set human ADI.' },
          { label: '(d)', marks: 8, prompt: 'Explain the chemical treatment of cyanide and hexavalent chromium in electroplating wastewater.', answer: 'Cyanide Oxidation (Alkaline Chlorination at pH > 10): CN⁻ + Cl₂ + 2OH⁻ → CNO⁻ + 2Cl⁻ + H₂O (oxidizes further to N₂ + CO₂). Cr(VI) Reduction (at pH 2–3 using SO₂/NaHSO₃/FeSO₄): Cr₂O₇²⁻ → Cr³⁺, followed by lime addition (pH 8.5) to precipitate insoluble Cr(OH)₃ sludge.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Environmental Sampling & Analysis',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Explain when composite water sampling is preferred over grab sampling.', answer: 'Composite sampling is preferred when effluent flow or pollutant concentration fluctuates widely over 24 hours (industrial/municipal sewage) and average daily load (BOD, COD, metals) is required rather than instantaneous peaks.' },
          { label: '(b)', marks: 8, prompt: 'Describe the spectrophotometric determination of uranium using the Arsenazo III method.', answer: 'In strongly acidic HCl/HNO₃ medium (or with DTPA masking interfering ions), U(VI)/U(IV) reacts with Arsenazo III reagent forming an intense emerald-green 1:1/1:2 chelate complex measured spectrophotometrically at ~652 nm.' },
          { label: '(c)', marks: 8, prompt: 'Compare impaction, filtration, and electrostatic precipitation methods for air particulate sampling.', answer: 'Impaction separates particles aerodynamically by inertia into size fractions (PM10/PM2.5 cascade impactors). Filtration collects total particulates on porous media for gravimetric/chemical analysis. Electrostatic precipitation charges and deposits ultra-fine nanoparticles onto collector plates with minimal pressure drop.' },
          { label: '(d)', marks: 8, prompt: 'Explain the role of public consultation and scoping in an EIA study.', answer: 'Scoping defines Terms of Reference (ToR), spatial boundaries, and key impacts to study. Public Consultation gives affected local communities a formal forum to voice livelihood, health, and ecological concerns before project clearance.' },
        ],
      },
      {
        unitTitle: 'Unit V: Case Studies & Waste Management',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is a hazardous waste manifest system?', answer: 'A cradle-to-grave tracking document (Form 10 in India) signed at every handoff—from waste generator → transporter → authorized TSDF treatment/disposal facility—preventing illegal dumping.' },
          { label: '(b)', marks: 8, prompt: 'Compare the Bhopal gas tragedy and the Chernobyl nuclear disaster with respect to cause, containment, and long-term remediation.', answer: 'Bhopal (1984): Chemical MIC runaway from water entry; acute toxic cloud, unresolved soil/groundwater remediation. Chernobyl (1986): Nuclear reactor steam explosion during flawed test; immediate evacuation + concrete Sarcophagus & New Safe Confinement shelter, 30-km exclusion zone.' },
          { label: '(c)', marks: 8, prompt: 'Discuss mechanical, chemical, and biological methods for oil spill containment and cleanup.', answer: 'Mechanical: Floating booms to corral slicks + skimmers/sorbent pads to pump oil. Chemical: Dispersants breaking slicks into droplets & controlled in-situ burning. Biological (Bioremediation): Seeding hydrocarbon-degrading bacteria (*Pseudomonas*, *Alcanivorax*) with N/P nutrients.' },
          { label: '(d)', marks: 8, prompt: 'Explain color-coded segregation and treatment protocols for hospital biomedical waste.', answer: 'Yellow (infectious/anatomical → incineration/plasma pyrolysis); Red (contaminated plastics → autoclave/microwave + shredder); White (metal sharps → autoclave + dry heat/encapsulation); Blue (glassware/cytotoxic vials → disinfection + recycling).' },
        ],
      },
    ],
  },
  {
    paperNumber: 5,
    focusSubtitle: 'Full Mock Examination',
    units: [
      {
        unitTitle: 'Unit I: Atmospheric Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define air pollution and list four major gaseous air pollutants.', answer: 'Air pollution is the presence of solid, liquid, or gaseous substances in the atmosphere at concentrations harmful to humans, animals, vegetation, or property. Four gaseous pollutants: CO, SO₂, NO₂, Ground-level Ozone (O₃).' },
          { label: '(b)', marks: 8, prompt: 'Explain atmospheric thermal inversion and how it traps air pollutants near the ground.', answer: 'Normally temperature drops with altitude (allowing warm polluted air to rise and disperse). During nocturnal radiation cooling or subsidence, a warm air layer traps cooler dense air underneath (inverted lapse rate), acting like a lid that prevents vertical mixing and concentrates smog at street level.' },
          { label: '(c)', marks: 8, prompt: 'Discuss engineering and policy strategies for controlling photochemical smog in urban areas.', answer: 'Engineering: Three-way catalytic converters, fuel vapour recovery, EV/hybrid buses, low-NOₓ burners. Policy: Strict emission norms (BS-VI), odd-even/congestion pricing, clean public Metro transit, industrial zoning.' },
          { label: '(d)', marks: 8, prompt: 'Explain carbon credits, carbon footprinting, and their role in international climate policy.', answer: 'Carbon Footprinting quantifies total tCO₂e emissions of an entity. Carbon Credits (1 credit = 1 tonne CO₂e reduced/removed) are tradable certificates under cap-and-trade or Paris Article 6 markets that financially incentivize clean energy and reforestation.' },
        ],
      },
      {
        unitTitle: 'Unit II: Water & Soil Pollution',
        parts: [
          { label: '(a)', marks: 4, prompt: 'State the chemical species responsible for temporary and permanent hardness in water.', answer: 'Temporary: Ca(HCO₃)₂ and Mg(HCO₃)₂. Permanent: CaCl₂, MgCl₂, CaSO₄, and MgSO₄ (plus Fe/Al salts).' },
          { label: '(b)', marks: 8, prompt: 'Explain how BOD is measured experimentally and solve a standard 5-day dilution BOD numerical.', answer: 'Experimental: Dilute sample with aerated nutrient water; measure initial DO₁; incubate dark sealed BOD bottles for 5 days at 20°C; measure final DO₂ (Winkler/DO probe). Example: For 2% dilution (P=0.02), DO₁=8.2 mg/L, DO₂=4.2 mg/L ⇒ BOD₅ = (8.2 − 4.2)/0.02 = 200 mg/L.' },
          { label: '(c)', marks: 8, prompt: 'Discuss the ecological impacts of thermal discharges from power plants into natural water bodies.', answer: 'Elevated temperature reduces dissolved O₂ solubility, raises aquatic metabolic O₂ demand, disrupts fish spawning/eggs, favours invasive blue-green algae, and causes lethal thermal shock when plants shut down abruptly.' },
          { label: '(d)', marks: 8, prompt: 'Explain the causes, consequences, and prevention of soil erosion and soil salinization.', answer: 'Erosion (deforestation, overgrazing, slope ploughing) strips fertile topsoil; prevented by contour bunding, terracing, afforestation, cover crops. Salinization (waterlogging from excessive canal irrigation & poor drainage) leaves salt crusts killing crops; prevented by drip irrigation, subsurface drainage, and gypsum soil amendment.' },
        ],
      },
      {
        unitTitle: 'Unit III: Industrial Pollutants',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What are carcinogenic PAHs (Polycyclic Aromatic Hydrocarbons)?', answer: 'PAHs are fused aromatic ring hydrocarbons (like Benzo[a]pyrene, anthracene) generated by incomplete combustion of coal, diesel, tobacco, and grilled/tarred organics that bind DNA and trigger lung/skin cancers.' },
          { label: '(b)', marks: 8, prompt: 'Discuss safer industrial substitutes for asbestos and the challenges of phasing out asbestos.', answer: 'Substitutes: Cellulose fibres, polyvinyl alcohol (PVA) fibres, glass/rock mineral wool, aramid (Kevlar) in brake pads. Challenges: Higher substitute cost, lower heat resistance in specialized gaskets, and safe abatement of legacy asbestos buildings.' },
          { label: '(c)', marks: 8, prompt: 'Explain biological and advanced oxidation methods for decolorizing textile industry effluents.', answer: 'Biological: Anaerobic-aerobic reactors cleave azo dye bonds (reductive decolorization followed by aerobic mineralization). Advanced Oxidation (AOPs): Fenton’s reagent (Fe²⁺/H₂O₂), UV/O₃, TiO₂ photocatalysis generate non-selective ·OH radicals breaking stubborn dye chromophores cleanly.' },
          { label: '(d)', marks: 8, prompt: 'Describe the primary, secondary, and tertiary wastewater treatment units in a petroleum refinery.', answer: 'Primary: Bar screens, API separator (skims free oil), Dissolved Air Flotation (DAF removes emulsified oil). Secondary: Activated sludge / Trickling filter / Bio-towers removing phenols & BOD. Tertiary: Sand/activated-carbon polishing, RO/ultrafiltration for water reuse.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Environmental Sampling & Analysis',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Briefly explain passive diffusive tubes used in air monitoring.', answer: 'Small capped tubes containing a chemical absorbent mesh at one end; ambient gas (NO₂, SO₂, VOCs) diffuses along the tube by Fick’s law over 1–4 weeks for lab colorimetric/GC analysis without pumps or power.' },
          { label: '(b)', marks: 8, prompt: 'Explain the calibration of a High Volume Air Sampler and calculate SPM concentration when flow rate drops over a 24-hour sampling run.', answer: 'Calibration uses a calibrated orifice transfer standard & manometer across multiple motor voltages to plot Q vs ΔH. As dust clogs the filter, flow rate drops linearly—so V_total = ((Q_initial + Q_final)/2) × 1440 min, and SPM = (ΔWeight_µg) / V_total.' },
          { label: '(c)', marks: 8, prompt: 'State Beer–Lambert’s law and explain its application in spectrophotometric water analysis.', answer: 'Beer–Lambert Law: Absorbance A = log₁₀(I₀/I) = ε · c · l (directly proportional to molar absorptivity ε, concentration c, and path length l). Used with calibration curves to quantify nitrates, Cr(VI), fluoride, iron, and phosphates in water.' },
          { label: '(d)', marks: 8, prompt: 'Discuss the importance of baseline environmental data collection in an EIA study.', answer: 'Baseline data records pre-project air, water, soil, noise, ecology, and socio-economic health across seasons—providing the essential reference benchmark to measure predicted project impacts and monitor post-project compliance.' },
        ],
      },
      {
        unitTitle: 'Unit V: Case Studies & Waste Management',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is landfill leachate and why must it be controlled?', answer: 'Leachate is toxic dark liquid formed when rainwater percolates through decomposing landfill waste, dissolving heavy metals, ammonia, and organics. It must be collected and treated to prevent permanent groundwater aquifer contamination.' },
          { label: '(b)', marks: 8, prompt: 'Explain the bio-methylation of mercury in the Minamata tragedy and its entry into the human food chain.', answer: 'Inorganic Hg²⁺ dumped into Minamata Bay was converted by anaerobic sediment bacteria into lipid-soluble Methylmercury (CH₃Hg⁺). Plankton absorbed it → small fish → predatory fish → biomagnified up to 10,000× in shellfish/fish eaten by villagers, devastating human nervous systems.' },
          { label: '(c)', marks: 8, prompt: 'Discuss the Love Canal episode and its legal and regulatory aftermath for hazardous waste sites.', answer: 'Toxic chemical leaching at Love Canal (Niagara Falls) forced federal evacuation and exposed corporate liability gaps. It directly led to the 1980 US CERCLA ("Superfund") Act establishing strict retroactive liability for polluters and mandatory hazardous-site remediation funds.' },
          { label: '(d)', marks: 8, prompt: 'Explain how circular economy principles can be applied to Municipal Solid Waste (MSW) management.', answer: 'Circular MSW replaces linear "take-make-dump" with closed loops: wet organic waste → biogas & park compost; dry recyclables (PET, glass, paper, metals) → secondary manufacturing feedstocks; non-recyclable high-calorific RDF → waste-to-energy cement kilns, cutting landfilling near zero.' },
        ],
      },
    ],
  },
];

export const BTECH_ENV_CHEM_PAPERS: SamplePaper[] = ENV_CHEM_SPECS.map((spec) =>
  buildCsvtuPaper({
    idPrefix: 'csvtu-envchem',
    subjectId: 'btech-env-chem',
    subjectTitle: 'Environmental Chemistry',
    code: '3000B03AT011',
    maxMarks: 100,
    minPassMarks: 35,
    patternType: '4_8_8',
    spec,
  })
);
