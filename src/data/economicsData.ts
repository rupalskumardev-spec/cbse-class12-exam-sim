import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

function makeMacro1M(idx: number): PoolQuestion[] {
  // 1. GDP Deflator
  const realGdp = 1000 + idx * 100;
  const deflator = 115 + (idx % 6) * 5;
  const nomGdp = Math.round((realGdp * deflator) / 100);
  const q1: PoolQuestion = {
    chapter: 'National Income & Related Aggregates',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] If Nominal GDP is ₹${nomGdp.toLocaleString('en-IN')} crore and Real GDP is ₹${realGdp.toLocaleString('en-IN')} crore, the GDP Deflator is:`,
      options: [String(deflator), String(deflator - 15), String(deflator + 20), '100'],
      correctOptionIndex: 0,
      solution: `GDP Deflator = (Nominal GDP / Real GDP) × 100 = (${nomGdp} / ${realGdp}) × 100 = ${deflator}.`,
      markingPoints: [`1 mark for ${deflator}.`],
    },
  };

  // 2. Credit Creation
  const lrrList = [10, 20, 25, 10, 20];
  const lrr = lrrList[idx % lrrList.length];
  const dep = 1000 + idx * 500;
  const totalCredit = Math.round(dep * (100 / lrr));
  const q2: PoolQuestion = {
    chapter: 'Money and Banking',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] If Legal Reserve Ratio (LRR) is ${lrr}% and initial primary deposits are ₹${dep.toLocaleString('en-IN')} crore, total credit creation by commercial banks can reach:`,
      options: [
        `₹${totalCredit.toLocaleString('en-IN')} crore`,
        `₹${(dep * 2).toLocaleString('en-IN')} crore`,
        `₹${Math.round(totalCredit / 2).toLocaleString('en-IN')} crore`,
        `₹${(totalCredit + 2000).toLocaleString('en-IN')} crore`,
      ],
      correctOptionIndex: 0,
      solution: `Money Multiplier = 100 / ${lrr} = ${100 / lrr}. Total Deposits = ${dep} × ${100 / lrr} = ₹${totalCredit.toLocaleString('en-IN')} crore.`,
      markingPoints: [`1 mark for ₹${totalCredit.toLocaleString('en-IN')} crore.`],
    },
  };

  // 3. Investment Multiplier
  const mpsOpts = [0.2, 0.25, 0.4, 0.5, 0.1];
  const mps = mpsOpts[idx % mpsOpts.length];
  const k = Math.round((1 / mps) * 10) / 10;
  const q3: PoolQuestion = {
    chapter: 'Determination of Income & Employment',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] If Marginal Propensity to Save (MPS) is ${mps} (MPC = ${Number((1 - mps).toFixed(2))}), the Investment Multiplier (K) equals:`,
      options: [String(k), String(k + 2), String(Number((1 - mps).toFixed(2))), String(Math.max(1, k - 1))],
      correctOptionIndex: 0,
      solution: `K = 1 / MPS = 1 / ${mps} = ${k}.`,
      markingPoints: [`1 mark for ${k}.`],
    },
  };

  // 4. Primary Deficit calculation
  const fisDef = 50000 + idx * 5000;
  const intPay = 18000 + idx * 1000;
  const priDef = fisDef - intPay;
  const q4: PoolQuestion = {
    chapter: 'Government Budget and the Economy',
    pyqTag: `CBSE 2024, 2021 (Paper ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] If Fiscal Deficit is ₹${fisDef.toLocaleString('en-IN')} crore and Interest Payments are ₹${intPay.toLocaleString('en-IN')} crore, Primary Deficit equals:`,
      options: [
        `₹${priDef.toLocaleString('en-IN')} crore`,
        `₹${(fisDef + intPay).toLocaleString('en-IN')} crore`,
        `₹${intPay.toLocaleString('en-IN')} crore`,
        `₹${(priDef - 5000).toLocaleString('en-IN')} crore`,
      ],
      correctOptionIndex: 0,
      solution: `Primary Deficit = Fiscal Deficit − Interest Payments = ₹${priDef.toLocaleString('en-IN')} crore.`,
      markingPoints: [`1 mark for ₹${priDef.toLocaleString('en-IN')} crore.`],
    },
  };

  // 5-9: Distinct Macro Conceptual MCQs
  const macroConcepts: Array<[string, string, string[], string]> = [
    ['National Income', 'Which of the following is a "Stock" variable?', ['Money Supply as on 31st March', 'GDP during 2024–25', 'Net Investment during a year', 'Monthly household consumption'], 'Stock is measured at a specific point of time.'],
    ['Money & Banking', 'To control Inflation (Excess Demand), RBI should:', ['Increase Repo Rate & Sell Securities in Open Market', 'Decrease CRR', 'Reduce Bank Rate', 'Buy Government Securities'], 'Tight monetary policy absorbs excess liquidity.'],
    ['Government Budget', 'Which of the following is a Capital Receipt in the Union Budget?', ['Disinvestment proceeds of PSUs', 'GST collection', 'Dividend from public enterprises', 'Court fines'], 'Disinvestment reduces government assets, hence Capital Receipt.'],
    ['Foreign Exchange', 'A market-driven rise in exchange rate from ₹82/$ to ₹85/$ is called:', ['Depreciation of Indian Rupee', 'Appreciation of Indian Rupee', 'Devaluation of Indian Rupee', 'Revaluation of Indian Rupee'], 'Market-driven fall in domestic currency value is Depreciation.'],
    ['Balance of Payments', 'Foreign Direct Investment (FDI) received by an Indian firm is recorded on:', ['Credit side of Capital Account', 'Debit side of Capital Account', 'Credit side of Current Account', 'Debit side of Current Account'], 'FDI alters international asset/liability status and brings forex inflow.'],
    ['National Income', 'Which item is EXCLUDED from India’s Domestic Income (NDP_FC)?', ['Profits earned by SBI branch in London', 'Profits of Microsoft office in Bengaluru', 'Salaries paid to staff in Indian Embassy in Tokyo', 'Rent received on a house in Mumbai'], 'SBI London lies outside India’s domestic territory.'],
    ['Income & Employment', 'At the Break-Even point on the Consumption Curve:', ['Consumption = Income (C = Y) and Saving = 0', 'APC = 0 and APS = 1', 'MPC = MPS = 0', 'Investment = 0'], 'At break-even, C = Y so Saving = 0 and APC = 1.'],
    ['Money & Banking', 'Who issues ₹1 currency notes and coins in India?', ['Ministry of Finance, Government of India', 'Reserve Bank of India (RBI)', 'State Bank of India', 'SEBI'], 'Ministry of Finance issues ₹1 notes & coins; RBI issues all higher currency notes.'],
    ['Government Budget', 'Expenditure on constructing metro flyovers and highways is classified as:', ['Capital Expenditure (creates physical assets)', 'Revenue Expenditure', 'Non-Plan Subsidy', 'Interest Payment'], 'Capital Expenditure creates public assets or reduces liabilities.'],
    ['Balance of Payments', 'Export and import of physical merchandise goods constitute:', ['Balance of Trade (Visible Trade)', 'Capital Account', 'Invisible Services', 'Unilateral Transfers'], 'Balance of Trade covers visible merchandise exports minus imports.'],
  ];

  const conceptSlots: PoolQuestion[] = [];
  for (let s = 0; s < 5; s++) {
    const item = macroConcepts[(idx * 2 + s) % macroConcepts.length];
    conceptSlots.push({
      chapter: item[0],
      pyqTag: `CBSE PYQ (Paper ${idx + 1} • Q${5 + s})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Set ${idx + 1}] ${item[1]}`,
        options: item[2],
        correctOptionIndex: 0,
        solution: item[3],
        markingPoints: [`1 mark for ${item[2][0]}.`],
      },
    });
  }

  // 10. Assertion-Reason Macro
  const macroAR: Array<[string, string]> = [
    ['Average Propensity to Consume (APC) can be greater than 1.', 'At low income levels, consumption exceeds income due to autonomous consumption (dissaving).'],
    ['Net Factor Income from Abroad (NFIA) can be negative.', 'Factor income paid abroad can exceed factor income received from abroad.'],
    ['Multiplier (K) has a direct relationship with MPC.', 'Higher marginal propensity to consume generates larger induced consumption rounds.'],
    ['Borrowings by the government are treated as Capital Receipts.', 'Borrowings create a future repayment liability for the government.'],
    ['Accommodating transactions are called "below the line" items in BoP.', 'They are undertaken solely to restore BoP equilibrium rather than for profit motive.'],
  ];
  const [arA, arR] = macroAR[idx % macroAR.length];
  const q10: PoolQuestion = {
    chapter: 'Macroeconomics Assertion-Reason',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Assertion (A): ${arA}\nReason (R): ${arR}`,
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) correctly explains (A).',
      markingPoints: ['1 mark for option (A).'],
    },
  };

  return [q1, q2, q3, q4, ...conceptSlots, q10];
}

function makeIED1M(idx: number): PoolQuestion[] {
  const iedPool: Array<[string, string, string[], string]> = [
    ['Eve of Independence', 'The Tata Iron and Steel Company (TISCO) was incorporated in:', ['1907', '1921', '1853', '1947'], 'TISCO was incorporated in 1907 at Jamshedpur.'],
    ['Eve of Independence', 'Which year is known as the "Year of Great Divide" in India’s demographic transition?', ['1921', '1901', '1951', '1947'], 'After 1921 India entered the second stage of rapid population growth.'],
    ['Indian Economy 1950–1990', 'Industrial Policy Resolution (IPR) 1956 grouped industries into:', ['Three Schedules (A, B, and C)', 'Two Schedules', 'Four Schedules', 'Five Schedules'], 'Schedule A (17), Schedule B (12), Schedule C (remaining private).'],
    ['Indian Economy 1950–1990', 'Who is acclaimed as the "Architect of Indian Planning" (Second Five Year Plan)?', ['P.C. Mahalanobis', 'M.S. Swaminathan', 'Dadabhai Naoroji', 'V.K.R.V. Rao'], 'Prof. P.C. Mahalanobis designed the 2nd Plan heavy-industry model.'],
    ['Economic Reforms 1991', 'Granting Maharatna / Navratna autonomy to efficient PSUs formed part of:', ['Public Sector / Privatisation Reforms (NEP 1991)', 'Import Substitution', 'Land Ceiling Policy', 'Zamindari Abolition'], 'NEP 1991 empowered high-performing PSUs with managerial autonomy.'],
    ['Human Capital Formation', 'Which of the following is NOT a source of Human Capital Formation?', ['Purchase of factory machinery', 'Expenditure on education', 'Preventive & curative healthcare', 'On-the-job training'], 'Machinery builds Physical Capital, not Human Capital.'],
    ['Rural Development', 'Which apex institution set up in July 1982 coordinates rural credit in India?', ['NABARD', 'SIDBI', 'SEBI', 'EXIM Bank'], 'NABARD (National Bank for Agriculture and Rural Development).'],
    ['Rural Development', '"Operation Flood" (White Revolution) pioneered by Dr. Verghese Kurien relates to:', ['Cooperative Milk Production & Marketing', 'Wheat HYV seeds', 'Marine exports', 'River flood dams'], 'Operation Flood transformed dairy cooperatives across India.'],
    ['Employment', 'A rising share of casually hired daily-wage workers in total workforce is called:', ['Casualisation of Workforce', 'Jobless Growth', 'Disguised Unemployment', 'Formalisation'], 'Shift from self-employed/regular jobs to casual wage work is Casualisation.'],
    ['Comparative Development', 'China’s "Great Leap Forward (GLF)" campaign of 1958 aimed primarily at:', ['Massive rapid industrialisation and rural communes', 'One-Child Policy', 'Opening SEZs in 1991', 'Privatising all farms'], 'GLF aimed to industrialise China rapidly via backyard steel & communes.'],
    ['Comparative Development', 'Correct chronological order of Economic Reforms in China, Pakistan, and India is:', ['China (1978) → Pakistan (1988) → India (1991)', 'India → China → Pakistan', 'Pakistan → China → India', 'China → India → Pakistan'], 'China 1978, Pakistan 1988, India 1991.'],
    ['Environment & Sustainability', 'Which ozone-depleting/greenhouse gas concern led to the Montreal Protocol (1987)?', ['Chlorofluorocarbons (CFCs) depleting stratospheric ozone', 'River siltation', 'Noise pollution', 'Acid rain from sulphur alone'], 'Montreal Protocol phased out CFCs to protect the ozone layer.'],
    ['Eve of Independence', 'Who made the most notable scientific estimate of India’s per capita income during colonial rule?', ['Dr. V.K.R.V. Rao', 'Lord Cornwallis', 'Lord Curzon', 'John Keynes'], 'V.K.R.V. Rao’s national income estimates were considered most rigorous.'],
    ['Indian Economy 1950–1990', 'What does "Marketed Surplus" mean in the context of the Green Revolution?', ['Portion of agricultural produce sold in the market after meeting self-consumption', 'Total fertiliser subsidy', 'Imported buffer wheat', 'Land ceiling limit'], 'Marketed Surplus = Total Produce − Farmer’s Self-Consumption.'],
    ['Human Capital Formation', 'Which constitutional/policy body regulates higher technical education and universities in India?', ['UGC / AICTE (and NCERT/ICMR for school/health)', 'NABARD', 'TRAI', 'IRDAI'], 'UGC regulates universities; AICTE regulates technical institutions; NCERT designs school curricula.'],
  ];

  const list: PoolQuestion[] = [];
  for (let s = 0; s < 9; s++) {
    const item = iedPool[(idx + s) % iedPool.length];
    list.push({
      chapter: item[0],
      pyqTag: `CBSE PYQ (Paper ${idx + 1} • Q${18 + s})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Set ${idx + 1}] ${item[1]}`,
        options: item[2],
        correctOptionIndex: 0,
        solution: item[3],
        markingPoints: [`1 mark for ${item[2][0]}.`],
      },
    });
  }

  const iedAr: Array<[string, string]> = [
    ['Sustainable development requires that extraction of renewable resources must not exceed their rate of regeneration.', 'Exceeding regenerative capacity leads to resource exhaustion and environmental crisis.'],
    ['India bypassed manufacturing and became service-led in GDP share while agriculture still employs ~45% of its workforce.', 'Growth in IT and services outpaced manufacturing job absorption.'],
    ['British railway construction in India boosted commercialisation of agriculture.', 'Farmers shifted from food crops to cash crops like cotton and indigo for distant export ports.'],
    ['Small-scale industries (Karve Committee, 1955) were promoted in India for rural employment.', 'SSIs are labour-intensive and require smaller capital outlay than heavy industries.'],
    ['Informal sector workers lack social security benefits like provident fund and paid leave.', 'Establishments hiring fewer than 10 workers generally fall outside formal labour protections.'],
  ];
  const [arA, arR] = iedAr[idx % iedAr.length];
  list.push({
    chapter: 'IED Assertion-Reason',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: `[Paper ${idx + 1}] Assertion (A): ${arA}\nReason (R): ${arR}`,
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) correctly explains (A).',
      markingPoints: ['1 mark for option (A).'],
    },
  });

  return list;
}

function makeMacroSubjective(idx: number): PoolQuestion[] {
  const mpcList = [0.75, 0.8, 0.6, 0.75, 0.8];
  const mpc = mpcList[idx % mpcList.length];
  const mps = Number((1 - mpc).toFixed(2));
  const k = Math.round((1 / mps) * 100) / 100;
  const cBar = 100 + idx * 20;
  const inv = 400 + idx * 40;
  const eqY = Math.round((cBar + inv) * k);
  const eqC = Math.round(cBar + mpc * eqY);

  const q11: PoolQuestion = {
    chapter: 'National Income & Related Aggregates',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] Distinguish between Real GDP and Nominal GDP. Explain why Real GDP is a superior indicator of economic growth.`,
      solution: 'Nominal GDP uses current year prices; Real GDP uses constant base-year prices, isolating real physical output change from inflation.',
      markingPoints: ['2 marks for distinction; 1 mark for welfare reason.'],
    },
  };

  const q12: PoolQuestion = {
    chapter: 'Balance of Payments & Foreign Exchange',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] Distinguish between Autonomous and Accommodating transactions in Balance of Payments on three bases.`,
      solution: '1. Motive (profit vs BoP balancing); 2. Above vs Below the line; 3. Occurs in Current+Capital vs Capital (reserves) only.',
      markingPoints: ['1 mark per basis of distinction (3 × 1 = 3 marks).'],
    },
  };

  const q13: PoolQuestion = {
    chapter: 'Determination of Income & Employment',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Given Consumption Function C = ${cBar} + ${mpc}Y and Autonomous Investment I = ₹${inv} crore, find: (i) Equilibrium Income Y, (ii) Multiplier K, (iii) Equilibrium Consumption & Saving.`,
      solution: `(i) Y = ${cBar} + ${mpc}Y + ${inv} ⇒ ${mps}Y = ${cBar + inv} ⇒ Y = ₹${eqY.toLocaleString('en-IN')} crore.\n(ii) K = 1/${mps} = ${k}.\n(iii) C = ₹${eqC.toLocaleString('en-IN')} crore; S = ₹${inv.toLocaleString('en-IN')} crore.`,
      markingPoints: ['2 marks for Y; 1 mark for K; 1 mark for C & S.'],
    },
  };

  const q14: PoolQuestion = {
    chapter: 'Money and Banking',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Explain RBI’s role as (a) Banker’s Bank & Supervisor and (b) Lender of Last Resort.`,
      solution: 'Banker’s Bank holds commercial bank reserves, clears inter-bank dues, and inspects via CRR/SLR. Lender of Last Resort provides emergency credit to solvent banks during liquidity crunches.',
      markingPoints: ['2 marks for each function explained clearly.'],
    },
  };

  const q15: PoolQuestion = {
    chapter: 'Government Budget and the Economy',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Explain the "Redistribution of Income & Wealth" and "Economic Stability" objectives of the Government Budget.`,
      solution: 'Redistribution uses progressive taxes & targeted welfare subsidies; Economic Stability counters inflation/deflation via fiscal policy adjustments.',
      markingPoints: ['2 marks for each objective.'],
    },
  };

  const coe = 800 + idx * 50;
  const rent = 200;
  const interest = 150;
  const profit = 350;
  const mixed = 300;
  const ndpFC = coe + rent + interest + profit + mixed;
  const nfia = -40 + (idx % 3) * 20;
  const nnpFC = ndpFC + nfia;
  const dep = 100;
  const nit = 120;
  const gdpMP = ndpFC + dep + nit;

  const q16: PoolQuestion = {
    chapter: 'National Income & Related Aggregates',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${idx + 1}] Calculate (a) National Income (NNP_FC) and (b) GDP_MP (₹ crore):\n• Compensation of Employees: ${coe}\n• Rent & Royalty: ${rent}\n• Interest: ${interest}\n• Profits: ${profit}\n• Mixed Income: ${mixed}\n• NFIA: ${nfia}\n• Depreciation: ${dep}\n• Net Indirect Taxes: ${nit}`,
      solution: `NDP_FC = ${coe} + (${rent}+${interest}+${profit}) + ${mixed} = ₹${ndpFC} cr.\n(a) NNP_FC = ${ndpFC} + (${nfia}) = ₹${nnpFC} crore.\n(b) GDP_MP = ${ndpFC} + ${dep} + ${nit} = ₹${gdpMP} crore.`,
      markingPoints: ['3 marks for NDP_FC; 1.5 marks for NNP_FC; 1.5 marks for GDP_MP.'],
    },
  };

  const initInv = 1000 + idx * 200;
  const totalInc = Math.round(initInv * k);
  const q17: PoolQuestion = {
    chapter: 'Determination of Income & Employment',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${idx + 1}] Explain the working of the Investment Multiplier assuming initial ΔI = ₹${initInv.toLocaleString('en-IN')} crore and MPC = ${mpc}. Also explain how equilibrium restores when Ex-ante AD > Ex-ante AS.`,
      solution: `K = 1/(1−${mpc}) = ${k}. Total ΔY = ${initInv} × ${k} = ₹${totalInc.toLocaleString('en-IN')} crore.\nWhen AD > AS, unplanned inventory depletion prompts producers to expand output and employment until AS rises to equal AD.`,
      markingPoints: ['3 marks for Multiplier schedule & total ΔY; 3 marks for AD > AS adjustment.'],
    },
  };

  return [q11, q12, q13, q14, q15, q16, q17];
}

function makeIEDSubjective(idx: number): PoolQuestion[] {
  const q28: PoolQuestion = {
    chapter: 'Eve of Independence',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] State three positive infrastructural/administrative legacies of British rule in India despite its colonial exploitation.`,
      solution: '1. Railways & ports connecting markets; 2. Integrated administrative & monetary system; 3. Post & Telegraph communication.',
      markingPoints: ['1 mark per explained point (3 × 1 = 3 marks).'],
    },
  };

  const q29: PoolQuestion = {
    chapter: 'Human Capital Formation',
    pyqTag: `CBSE 2024, 2021 (Paper ${idx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Paper ${idx + 1}] Distinguish between Physical Capital and Human Capital on three bases.`,
      solution: '1. Tangibility (tangible vs intangible); 2. Mobility (high vs restricted); 3. Depreciation (wear & tear vs mitigated via education/health).',
      markingPoints: ['1 mark per basis (3 × 1 = 3 marks).'],
    },
  };

  const q30: PoolQuestion = {
    chapter: 'Indian Economy 1950–1990',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Critically evaluate the Green Revolution in India with two major achievements and two limitations.`,
      solution: 'Achievements: Self-sufficiency in foodgrains & buffer stocks for PDS. Limitations: Regional/crop skew (wheat/rice in Punjab-Haryana) & groundwater/chemical overuse.',
      markingPoints: ['2 marks for 2 achievements; 2 marks for 2 limitations.'],
    },
  };

  const q31: PoolQuestion = {
    chapter: 'Economic Reforms Since 1991',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Why did India emerge as a global Outsourcing (IT/BPO) hub after 1991? Give two reasons and two economic impacts.`,
      solution: 'Reasons: Skilled English-speaking talent at competitive wages + telecom/IT infra. Impacts: Higher forex reserves & services GDP + youth jobs.',
      markingPoints: ['2 marks for reasons; 2 marks for impacts.'],
    },
  };

  const q32: PoolQuestion = {
    chapter: 'Environment & Sustainable Development',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Explain any four strategies for achieving Sustainable Development in India.`,
      solution: '1. Solar/Wind renewable power; 2. CNG & rural LPG/Gobar Gas; 3. Organic farming & biopest control; 4. Mini-hydel & water harvesting.',
      markingPoints: ['1 mark per strategy (4 × 1 = 4 marks).'],
    },
  };

  const q33: PoolQuestion = {
    chapter: 'Comparative Development',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${idx + 1}] Compare India, China, and Pakistan on: (i) Demographic indicators, (ii) Sectoral GDP/employment structure, and (iii) Human Development Indicators.`,
      solution: 'China leads in population control (~0.4–0.5%), industrial shift, and HDI; India shows service-led GDP (~55%+) with ~45% workforce still in agriculture; Pakistan lags in HDI/IMR with ~2% population growth.',
      markingPoints: ['2 marks for each of the 3 comparison pillars (6 marks).'],
    },
  };

  const q34: PoolQuestion = {
    chapter: 'Economic Reforms Since 1991',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${idx + 1}] Critically appraise India’s 1991 LPG Reforms with three positive achievements and three negative outcomes/failures.`,
      solution: 'Positives: Faster GDP growth, forex surge & FDI, inflation control/consumer choice. Negatives: Neglect of agriculture, jobless growth/informalisation, regional & income inequality.',
      markingPoints: ['3 marks for 3 achievements; 3 marks for 3 criticisms.'],
    },
  };

  return [q28, q29, q30, q31, q32, q33, q34];
}

export const ECONOMICS_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `eco-paper-${idx + 1}`;
  const macro1M = makeMacro1M(idx);
  const macroSubj = makeMacroSubjective(idx);
  const ied1M = makeIED1M(idx);
  const iedSubj = makeIEDSubjective(idx);

  const questions = [
    ...macro1M.map((q, i) => buildQuestion(paperId, i + 1, 'Section A: Macroeconomics (1M)', q)),
    ...macroSubj.map((q, i) => buildQuestion(paperId, 11 + i, 'Section A: Macroeconomics (Subjective)', q)),
    ...ied1M.map((q, i) => buildQuestion(paperId, 18 + i, 'Section B: Indian Economic Dev. (1M)', q)),
    ...iedSubj.map((q, i) => buildQuestion(paperId, 28 + i, 'Section B: Indian Economic Dev. (Subjective)', q)),
  ];

  return {
    id: paperId,
    subjectId: 'economics',
    paperNumber: idx + 1,
    title: `Economics — ${meta.titleSuffix}`,
    subtitle: meta.subtitle,
    yearCoverage: meta.yearCoverage,
    difficulty: meta.difficulty,
    maxMarks: 80,
    recommendedMinutes: 180,
    generalInstructions: [
      'This question paper contains two sections: Section A (Macroeconomics — 40 Marks) and Section B (Indian Economic Development — 40 Marks).',
      'Total 34 questions. All questions are compulsory.',
      'Q1–Q10 and Q18–Q27 carry 1 mark each.',
      'Q11–Q12 and Q28–Q29 carry 3 marks each (60–80 words).',
      'Q13–Q15 and Q30–Q32 carry 4 marks each (80–100 words).',
      'Q16–Q17 and Q33–Q34 carry 6 marks each (100–150 words).',
    ],
    sections: [
      { name: 'Section A: Macroeconomics (1M)', title: 'Section A: Introductory Macroeconomics — MCQs (Q1–Q10)', instructions: '10 × 1 = 10 Marks' },
      { name: 'Section A: Macroeconomics (Subjective)', title: 'Section A: Macroeconomics — 3M, 4M & 6M Questions (Q11–Q17)', instructions: '6 + 12 + 12 = 30 Marks' },
      { name: 'Section B: Indian Economic Dev. (1M)', title: 'Section B: Indian Economic Development — MCQs (Q18–Q27)', instructions: '10 × 1 = 10 Marks' },
      { name: 'Section B: Indian Economic Dev. (Subjective)', title: 'Section B: Indian Economic Development — 3M, 4M & 6M (Q28–Q34)', instructions: '6 + 12 + 12 = 30 Marks' },
    ],
    questions,
  };
});
