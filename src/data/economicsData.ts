import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
  pickFromPool,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

const MACRO_1M_POOL: PoolQuestion[] = [
  {
    chapter: 'National Income & Related Aggregates',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following is a "Stock" variable in Macroeconomics?',
      options: [
        'Money Supply as on 31st March',
        'Gross Domestic Product during a year',
        'Net Investment during 2024–25',
        'Household Consumption Expenditure per month',
      ],
      correctOptionIndex: 0,
      solution: 'A Stock variable is measured at a particular point of time (e.g., Money Supply, Wealth, Capital). Flow variables are measured over a period of time.',
      markingPoints: ['1 mark for Money Supply as on 31st March.'],
    },
  },
  {
    chapter: 'National Income & Related Aggregates',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'If Nominal GDP is ₹1,200 crore and Real GDP is ₹1,000 crore, the GDP Deflator (Price Index) will be:',
      options: ['120', '83.33', '200', '100'],
      correctOptionIndex: 0,
      solution: 'GDP Deflator = (Nominal GDP / Real GDP) × 100 = (1200 / 1000) × 100 = 120.',
      markingPoints: ['1 mark for 120.'],
    },
  },
  {
    chapter: 'Money and Banking',
    pyqTag: 'CBSE 2024, 2023, 2018 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'If the Legal Reserve Ratio (LRR) is 20% and initial primary deposits with commercial banks are ₹2,000 crore, the maximum total credit creation will be:',
      options: ['₹10,000 crore', '₹8,000 crore', '₹4,000 crore', '₹12,000 crore'],
      correctOptionIndex: 0,
      solution: 'Money Multiplier = 1 / LRR = 1 / 0.20 = 5. Total Deposits / Credit Creation = 2,000 × 5 = ₹10,000 crore.',
      markingPoints: ['1 mark for ₹10,000 crore.'],
    },
  },
  {
    chapter: 'Money and Banking',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'To curb Inflation (Excess Demand) in the economy, the Reserve Bank of India (RBI) should:',
      options: [
        'Increase Repo Rate and Sell Government Securities in Open Market',
        'Decrease Cash Reserve Ratio (CRR)',
        'Reduce Bank Rate and Margin Requirements',
        'Buy Government Securities in Open Market',
      ],
      correctOptionIndex: 0,
      solution: 'Increasing Repo Rate makes borrowing costlier, and selling securities absorbs excess liquidity from commercial banks, curbing inflation.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Determination of Income & Employment',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'If Marginal Propensity to Save (MPS) is 0.25, the value of Investment Multiplier (K) is:',
      options: ['4', '5', '0.75', '2.5'],
      correctOptionIndex: 0,
      solution: 'K = 1 / MPS = 1 / 0.25 = 4.',
      markingPoints: ['1 mark for 4.'],
    },
  },
  {
    chapter: 'Determination of Income & Employment',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): Average Propensity to Consume (APC) can be greater than 1.\nReason (R): At very low levels of income, consumption exceeds income due to autonomous consumption (dissaving).',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true, and (R) correctly explains why APC = C/Y > 1 before the break-even point.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Government Budget and the Economy',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following is a Capital Receipt in the Union Government Budget?',
      options: [
        'Proceeds from disinvestment of Public Sector Undertakings (PSUs)',
        'Goods and Services Tax (GST) collection',
        'Dividend received from public enterprises',
        'Fines and penalties collected by courts',
      ],
      correctOptionIndex: 0,
      solution: 'Disinvestment reduces government assets, hence it is a Capital Receipt. Taxes, dividends, and fines are Revenue Receipts.',
      markingPoints: ['1 mark for Disinvestment proceeds.'],
    },
  },
  {
    chapter: 'Government Budget and the Economy',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Primary Deficit equals:',
      options: [
        'Fiscal Deficit − Interest Payments',
        'Revenue Deficit − Interest Payments',
        'Total Expenditure − Total Receipts',
        'Fiscal Deficit + Interest Payments',
      ],
      correctOptionIndex: 0,
      solution: 'Primary Deficit = Fiscal Deficit − Interest Payments, indicating borrowing requirements excluding past debt interest burden.',
      markingPoints: ['1 mark for Fiscal Deficit − Interest Payments.'],
    },
  },
  {
    chapter: 'Balance of Payments & Foreign Exchange',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'When the value of Indian Rupee changes from ₹82/$ to ₹85/$ due to market forces of demand and supply, it is called:',
      options: [
        'Depreciation of Indian Rupee',
        'Appreciation of Indian Rupee',
        'Devaluation of Indian Rupee',
        'Revaluation of Indian Rupee',
      ],
      correctOptionIndex: 0,
      solution: 'A market-driven fall in domestic currency value (needing more rupees per dollar) is Currency Depreciation; government-mandated fall under fixed regime is Devaluation.',
      markingPoints: ['1 mark for Depreciation of Indian Rupee.'],
    },
  },
  {
    chapter: 'Balance of Payments & Foreign Exchange',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Foreign Direct Investment (FDI) received by an Indian company is recorded in Balance of Payments on:',
      options: [
        'Credit side of Capital Account',
        'Debit side of Capital Account',
        'Credit side of Current Account',
        'Debit side of Current Account',
      ],
      correctOptionIndex: 0,
      solution: 'FDI alters international asset/liability status (Capital Account) and brings foreign exchange inflow (Credit side).',
      markingPoints: ['1 mark for Credit side of Capital Account.'],
    },
  },
  {
    chapter: 'National Income & Related Aggregates',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following is NOT included in Domestic Income (NDP_FC) of India?',
      options: [
        'Profits earned by a branch of SBI located in London',
        'Profits earned by Microsoft’s office in Bengaluru',
        'Salaries paid to staff working in the Indian Embassy in Tokyo',
        'Rent received by a house owner in Mumbai',
      ],
      correctOptionIndex: 0,
      solution: 'SBI branch in London lies outside India’s domestic territory, so its profits are part of NFIA (National Income), NOT Domestic Income.',
      markingPoints: ['1 mark for Profits earned by SBI branch in London.'],
    },
  },
  {
    chapter: 'Determination of Income & Employment',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'At the Break-Even point on the Consumption Curve:',
      options: [
        'Consumption = Income (C = Y) and Saving = 0',
        'APC = 0 and APS = 1',
        'MPC = MPS = 0',
        'Investment = 0',
      ],
      correctOptionIndex: 0,
      solution: 'At Break-Even level of income, entire income is consumed (C = Y), APC = 1, and Saving = 0.',
      markingPoints: ['1 mark for C = Y and Saving = 0.'],
    },
  },
];

const IED_1M_POOL: PoolQuestion[] = [
  {
    chapter: 'Indian Economy on the Eve of Independence',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'The Tata Iron and Steel Company (TISCO) was incorporated in India in the year:',
      options: ['1907', '1921', '1853', '1947'],
      correctOptionIndex: 0,
      solution: 'TISCO was incorporated in 1907 at Jamshedpur.',
      markingPoints: ['1 mark for 1907.'],
    },
  },
  {
    chapter: 'Indian Economy on the Eve of Independence',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which year is known as the "Year of Great Divide" in India’s demographic history?',
      options: ['1921', '1901', '1951', '1947'],
      correctOptionIndex: 0,
      solution: 'Prior to 1921 India was in the first stage of demographic transition; after 1921 India entered the second stage with steady population growth.',
      markingPoints: ['1 mark for 1921.'],
    },
  },
  {
    chapter: 'Indian Economy 1950–1990',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'The Industrial Policy Resolution (IPR) 1956 classified industries into how many schedules/categories?',
      options: ['Three categories (Schedule A, B, and C)', 'Two categories', 'Four categories', 'Five categories'],
      correctOptionIndex: 0,
      solution: 'IPR 1956 classified industries into Schedule A (17 exclusive state industries), Schedule B (12 progressively state-owned), and Schedule C (private sector under licensing).',
      markingPoints: ['1 mark for Three categories.'],
    },
  },
  {
    chapter: 'Indian Economy 1950–1990',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Who is known as the "Architect of Indian Planning" (associated with the Second Five Year Plan)?',
      options: ['P.C. Mahalanobis', 'M.S. Swaminathan', 'Dadabhai Naoroji', 'V.K.R.V. Rao'],
      correctOptionIndex: 0,
      solution: 'Prof. Prasanta Chandra Mahalanobis formulated the Mahalanobis model underlying the Second Five Year Plan (1956–61).',
      markingPoints: ['1 mark for P.C. Mahalanobis.'],
    },
  },
  {
    chapter: 'Economic Reforms Since 1991',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Granting autonomous status like "Maharatna", "Navratna", and "Miniratna" to efficient Public Sector Enterprises was an initiative under:',
      options: ['Privatisation / Public Sector Reforms (NEP 1991)', 'Import Substitution', 'Land Ceiling Policy', 'Demonetisation'],
      correctOptionIndex: 0,
      solution: 'Under NEP 1991, government granted managerial and financial autonomy (Navratna/Maharatna status) to improve efficiency of PSUs.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Human Capital Formation',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following is NOT a source of Human Capital Formation?',
      options: [
        'Expenditure on purchase of machinery',
        'Expenditure on education',
        'Expenditure on preventive & curative healthcare',
        'On-the-job training and migration',
      ],
      correctOptionIndex: 0,
      solution: 'Purchase of machinery creates Physical Capital; education, health, training, migration, and information build Human Capital.',
      markingPoints: ['1 mark for Expenditure on purchase of machinery.'],
    },
  },
  {
    chapter: 'Rural Development',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which apex institution was set up in 1982 to coordinate the activities of all institutions involved in rural financing in India?',
      options: ['NABARD', 'SIDBI', 'SEBI', 'EXIM Bank'],
      correctOptionIndex: 0,
      solution: 'National Bank for Agriculture and Rural Development (NABARD) was established on 12 July 1982.',
      markingPoints: ['1 mark for NABARD.'],
    },
  },
  {
    chapter: 'Rural Development',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: '"Operation Flood" (White Revolution) in India is associated with:',
      options: [
        'Cooperative Milk Production and Marketing (started by Dr. Verghese Kurien)',
        'Flood control dams in Eastern India',
        'High-yielding wheat varieties',
        'Marine fishery exports',
      ],
      correctOptionIndex: 0,
      solution: 'Operation Flood (1970) made India the world’s largest milk producer via dairy cooperatives (Amul model).',
      markingPoints: ['1 mark for Cooperative Milk Production.'],
    },
  },
  {
    chapter: 'Employment',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'The situation where percentage of casually hired workers in the total workforce rises over time is known as:',
      options: [
        'Casualisation of Workforce',
        'Jobless Growth',
        'Disguised Unemployment',
        'Informalisation of Economy',
      ],
      correctOptionIndex: 0,
      solution: 'Movement from self-employment and regular salaried jobs to casual wage work is called Casualisation of Workforce.',
      markingPoints: ['1 mark for Casualisation of Workforce.'],
    },
  },
  {
    chapter: 'Environment & Sustainable Development',
    pyqTag: 'CBSE 2024, 2023 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): Sustainable development aims to meet the needs of the present generation without compromising the ability of future generations to meet their own needs.\nReason (R): Rate of extraction of renewable resources should not exceed their rate of regeneration.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true, and (R) gives one of the key operational conditions (Herman Daly) for sustainable development.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Comparative Development: India, China & Pakistan',
    pyqTag: 'CBSE 2024, 2023, 2022 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'The "Great Leap Forward (GLF)" campaign initiated in China in 1958 was primarily aimed at:',
      options: [
        'Massive industrialisation across the country (including backyard steel furnaces and communes)',
        'Introducing One-Child Policy',
        'Opening Special Economic Zones (SEZs) in 1991',
        'Privatising agricultural land immediately',
      ],
      correctOptionIndex: 0,
      solution: 'GLF (1958) aimed at rapid industrialisation of China on a massive scale with Commune system in rural areas.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Comparative Development: India, China & Pakistan',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Arrange India, China, and Pakistan in chronological order of introducing their Economic Reforms:',
      options: [
        'China (1978) → Pakistan (1988) → India (1991)',
        'India (1991) → China (1978) → Pakistan (1988)',
        'Pakistan (1978) → China (1988) → India (1991)',
        'China (1978) → India (1988) → Pakistan (1991)',
      ],
      correctOptionIndex: 0,
      solution: 'China began reforms in 1978, Pakistan in 1988, and India in 1991.',
      markingPoints: ['1 mark for China (1978) → Pakistan (1988) → India (1991).'],
    },
  },
];

function makeMacroSubjective(paperIdx: number): PoolQuestion[] {
  const mpc = [0.75, 0.8, 0.6, 0.75, 0.8][paperIdx % 5];
  const mps = Number((1 - mpc).toFixed(2));
  const k = Math.round((1 / mps) * 100) / 100;
  const cBar = 100 + (paperIdx % 3) * 50;
  const inv = 400 + (paperIdx % 4) * 100;
  const eqY = Math.round((cBar + inv) * k);

  const q11: PoolQuestion = {
    chapter: 'National Income & Related Aggregates',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'Distinguish between Real GDP and Nominal GDP. Which of the two is a better indicator of economic welfare and why?',
      solution: `• Nominal GDP is the market value of final goods & services produced within domestic territory during a year measured at current year prices.\n• Real GDP is measured at constant (base year) prices, eliminating price-inflation distortion.\n• Real GDP is a better indicator because it reflects true physical growth in output rather than mere price rise.`,
      markingPoints: ['2 marks for distinction; 1 mark for identifying Real GDP with reason.'],
    },
    orChoice: {
      prompt: 'Explain the problem of "Double Counting" in estimating National Income. How can it be avoided?',
      solution: `Double counting occurs when the value of intermediate goods is counted more than once alongside final goods.\nIt can be avoided by:\n1. Final Output Method (counting only value of final goods & services).\n2. Value Added Method (summing Gross Value Added = Value of Output − Intermediate Consumption at each stage).`,
      markingPoints: ['1 mark for meaning; 2 marks for two ways to avoid it.'],
    },
  };

  const q12: PoolQuestion = {
    chapter: 'Balance of Payments & Foreign Exchange',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'Distinguish between Autonomous items and Accommodating items in Balance of Payments.',
      solution: `1. Purpose: Autonomous transactions are undertaken for profit/economic motives; Accommodating transactions are undertaken to restore BoP equilibrium (cover deficit/surplus).\n2. BoP Line: Autonomous items are called "Above the line" items; Accommodating items are "Below the line" items.\n3. Account: Autonomous occur in both Current & Capital accounts; Accommodating occur only in Capital Account (official reserve movements).`,
      markingPoints: ['1 mark for each basis of distinction (3 × 1 = 3 marks).'],
    },
  };

  const q13: PoolQuestion = {
    chapter: 'Determination of Income & Employment',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: `In an economy, the Consumption Function is given by C = ${cBar} + ${mpc}Y and Autonomous Investment (I) = ₹${inv} crore. Calculate:\n(i) Equilibrium Level of Income (Y)\n(ii) Value of Investment Multiplier (K)\n(iii) Consumption and Saving at Equilibrium Income.`,
      solution: `(i) At Equilibrium, Y = C + I:\n    Y = ${cBar} + ${mpc}Y + ${inv}\n    ${mps}Y = ${cBar + inv}\n    Y = ₹${eqY.toLocaleString('en-IN')} crore.\n(ii) Investment Multiplier K = 1 / (1 − MPC) = 1 / ${mps} = ${k}.\n(iii) Consumption (C) = ${cBar} + ${mpc}(${eqY}) = ₹${Math.round(cBar + mpc * eqY).toLocaleString('en-IN')} crore.\n     Saving (S) = Y − C = I = ₹${inv.toLocaleString('en-IN')} crore.`,
      markingPoints: [
        '2 marks for Equilibrium Income.',
        '1 mark for Multiplier K.',
        '1 mark for Consumption & Saving at equilibrium.',
      ],
    },
  };

  const q14: PoolQuestion = {
    chapter: 'Money and Banking',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Explain any two functions of the Central Bank (RBI): (a) Banker’s Bank and Supervisor, and (b) Lender of Last Resort.',
      solution: `(a) Banker’s Bank & Supervisor: RBI holds cash reserves of commercial banks, settles inter-bank clearing balances, and regulates/inspects banks via CRR, SLR, licensing, and branch expansion.\n(b) Lender of Last Resort: When a solvent commercial bank faces temporary liquidity crunch and fails to obtain funds elsewhere, RBI advances emergency credit against approved securities to prevent bank failures and protect depositors.`,
      markingPoints: ['2 marks for each well-explained function (2 × 2 = 4 marks).'],
    },
  };

  const q15: PoolQuestion = {
    chapter: 'Government Budget and the Economy',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Explain the "Redistribution of Income and Wealth" and "Allocation of Resources" objectives of a Government Budget.',
      solution: `1. Redistribution of Income & Wealth: Government uses progressive taxation (higher tax on rich) and subsidies/welfare transfers (free education, ration, healthcare for poor) to reduce income inequalities.\n2. Allocation of Resources: Government reallocates resources balancing profit motive and social welfare via tax concessions/subsidies for priority sectors (solar, rural infra) and higher taxes on harmful goods (tobacco, liquor), plus direct provision of public goods.`,
      markingPoints: ['2 marks for Redistribution objective; 2 marks for Resource Allocation objective.'],
    },
  };

  // Q16: National Income Numerical (6M)
  const coe = 800 + (paperIdx % 4) * 100;
  const rent = 200;
  const int = 150;
  const prof = 350;
  const mixed = 300;
  const ndpFC = coe + rent + int + prof + mixed;
  const nfia = -40;
  const nnpFC = ndpFC + nfia;
  const dep = 100;
  const nit = 120;
  const gdpMP = ndpFC + dep + nit;

  const q16: PoolQuestion = {
    chapter: 'National Income & Related Aggregates',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Guaranteed 6M Numerical)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `Calculate (a) National Income (NNP_FC) and (b) Gross Domestic Product at Market Price (GDP_MP) from the following data (₹ in crore):\n• Compensation of Employees: ${coe}\n• Rent and Royalty: ${rent}\n• Interest: ${int}\n• Profits: ${prof}\n• Mixed Income of Self-Employed: ${mixed}\n• Net Factor Income from Abroad (NFIA): ${nfia}\n• Consumption of Fixed Capital (Depreciation): ${dep}\n• Net Indirect Taxes (NIT): ${nit}`,
      solution: `(a) By Income Method:\n    NDP_FC = Compensation of Employees + Operating Surplus (Rent + Interest + Profit) + Mixed Income\n    NDP_FC = ${coe} + (${rent} + ${int} + ${prof}) + ${mixed} = ₹${ndpFC} crore.\n    National Income (NNP_FC) = NDP_FC + NFIA = ${ndpFC} + (${nfia}) = ₹${nnpFC} crore.\n\n(b) GDP_MP = NDP_FC + Depreciation + Net Indirect Taxes\n    GDP_MP = ${ndpFC} + ${dep} + ${nit} = ₹${gdpMP} crore.`,
      markingPoints: [
        '3 marks for NDP_FC formula & calculation.',
        '1.5 marks for National Income (NNP_FC).',
        '1.5 marks for GDP_MP.',
      ],
    },
  };

  const q17: PoolQuestion = {
    chapter: 'Determination of Income & Employment',
    pyqTag: 'CBSE 2024, 2022, 2018 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'Explain the working of the Investment Multiplier with a numerical schedule assuming an initial increase in investment of ₹1,000 crore and MPC = 0.8. Also explain what happens when Ex-ante Aggregate Demand exceeds Ex-ante Aggregate Supply (AD > AS).',
      solution: `1. Investment Multiplier (K = ΔY / ΔI = 1 / (1 − MPC)):\n   With MPC = 0.8, K = 1 / 0.2 = 5. Initial ΔI = ₹1,000 cr creates ₹1,000 cr income in Round 1 → ₹800 cr consumption & income in Round 2 → ₹640 cr in Round 3 ... Total ΔY = 1,000 × 5 = ₹5,000 crore.\n\n2. Adjustment when AD > AS:\n   Planned spending exceeds planned output, leading to unplanned depletion of inventories. Producers expand production and employment until Aggregate Supply rises back to equal Aggregate Demand at equilibrium.`,
      markingPoints: [
        '3 marks for Multiplier numerical rounds & total income formula.',
        '3 marks for AD > AS disequilibrium adjustment mechanism.',
      ],
    },
    orChoice: {
      prompt: 'Define Deficient Demand (Deflationary Gap). Explain two monetary and one fiscal policy measure to correct it.',
      solution: `Deficient Demand occurs when Aggregate Demand falls short of Aggregate Supply at full-employment output.\nMonetary measures: (1) Reduce Repo Rate / Bank Rate to make credit cheaper; (2) Buy government securities in Open Market to inject liquidity.\nFiscal measure: Increase government spending on public works and/or reduce direct/indirect taxes to boost disposable income and AD.`,
      markingPoints: [
        '2 marks for Deficient Demand & diagram/concept.',
        '4 marks for 2 Monetary + 1 Fiscal measure.',
      ],
    },
  };

  return [q11, q12, q13, q14, q15, q16, q17];
}

const IED_SUBJ_POOL_3M: PoolQuestion[] = [
  {
    chapter: 'Indian Economy on the Eve of Independence',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'State three positive contributions made by British rule in India, despite its exploitative motives.',
      solution: `1. Commercialisation & Railway network: Connected distant markets and broke geographical barriers.\n2. Effective administrative & monetary system: Provided an integrated administrative structure and banking framework.\n3. Post & Telegraph communication: Facilitated faster communication and famine relief coordination.`,
      markingPoints: ['1 mark for each valid point explained (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'Human Capital Formation',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'Distinguish between Physical Capital and Human Capital on any three bases.',
      solution: `1. Tangibility: Physical capital is tangible and separable from its owner; Human capital is intangible and inseparable from the person.\n2. Mobility: Physical capital is completely mobile across countries; Human capital mobility is restricted by nationality/culture.\n3. Depreciation: Physical capital depreciates with wear & tear; Human capital depreciation (ageing) can be reduced by continuous investment in education & health.`,
      markingPoints: ['1 mark for each basis of distinction (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'Rural Development',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'Explain the role of Micro-Credit Programmes (Self-Help Groups / SHGs) in rural development.',
      solution: `1. Promotes thrift/small savings habit among rural poor, especially women.\n2. Provides collateral-free credit at reasonable interest rates from pooled savings and bank linkage.\n3. Reduces dependence on exploitative informal moneylenders and empowers rural women socially and economically.`,
      markingPoints: ['1 mark for each explained point (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'Employment',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: 'Why are fewer women found in regular salaried employment in India? State any three reasons.',
      solution: `1. Lower female literacy and lack of vocational/technical skill training.\n2. Social norms, family care responsibilities, and mobility constraints.\n3. Wage discrimination and lack of safe transport/childcare support at workplaces.`,
      markingPoints: ['1 mark for each valid reason (3 × 1 = 3 marks).'],
    },
  },
];

const IED_SUBJ_POOL_4M: PoolQuestion[] = [
  {
    chapter: 'Indian Economy 1950–1990',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Critically evaluate the Green Revolution in India — state two major achievements and two drawbacks.',
      solution: `Achievements:\n1. Self-sufficiency in foodgrains (marketed surplus rose sharply, ending dependence on US PL-480 food imports).\n2. Buffer stocks & price stability enabling Public Distribution System (PDS).\nDrawbacks:\n1. Regional & crop disparity: Confined largely to wheat/rice in Punjab, Haryana, and Western UP.\n2. Ecological damage & widening income gap: Overuse of groundwater/chemical fertilisers and disproportionate benefit to big farmers initially.`,
      markingPoints: ['2 marks for 2 achievements; 2 marks for 2 drawbacks.'],
    },
  },
  {
    chapter: 'Economic Reforms Since 1991',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Why has India become a preferred destination for Global Outsourcing (BPO/KPO/IT) since 1991? Give two reasons and two impacts on the Indian economy.',
      solution: `Reasons: (1) Availability of skilled English-speaking youth at relatively lower wage rates; (2) Favourable IT/telecom infrastructure and time-zone advantage.\nImpacts: (1) Huge foreign exchange earnings and boost to Services GDP; (2) Massive employment generation for educated youth.`,
      markingPoints: ['2 marks for reasons; 2 marks for impacts.'],
    },
  },
  {
    chapter: 'Environment & Sustainable Development',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Explain any four strategies for achieving Sustainable Development in India.',
      solution: `1. Use of non-conventional sources of energy (Solar, Wind, Hydel) instead of thermal coal.\n2. LPG, Gobar Gas in rural areas & CNG in urban public transport to cut air pollution.\n3. Organic farming & biopest control to protect soil fertility.\n4. Mini-hydel plants in mountainous regions and recycling/water harvesting.`,
      markingPoints: ['1 mark for each strategy clearly explained (4 × 1 = 4 marks).'],
    },
  },
  {
    chapter: 'Rural Development',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'What is Agricultural Diversification? Explain its two aspects and why it is essential for sustainable rural livelihoods.',
      solution: `Two Aspects: (1) Change in cropping pattern (multi-cropping, high-value commercial crops); (2) Shift of workforce from farming to allied non-farm activities (animal husbandry, fisheries, horticulture, food processing).\nNeed: Reduces over-dependence on monsoon/single crop, provides year-round employment, and raises farm incomes.`,
      markingPoints: ['2 marks for two aspects; 2 marks for importance.'],
    },
  },
];

const IED_SUBJ_POOL_6M: PoolQuestion[] = [
  {
    chapter: 'Comparative Development: India, China & Pakistan',
    pyqTag: 'CBSE 2024, 2023, 2022 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: 'Compare the development trajectories of India, China, and Pakistan on the basis of: (i) Demographic indicators (population growth, density, sex ratio), (ii) Sectoral contribution to GDP and employment, and (iii) Human Development Indicators (HDI, literacy, infant mortality).',
      solution: `1. Demographic Indicators: China has lowest population growth (~0.4–0.5%) due to One-Child Policy & lowest density; Pakistan has highest growth rate (~2%). Sex ratio is skewed (<950) across all three due to son preference.\n2. Sectoral Shift: China successfully shifted labour from agriculture to manufacturing & services; India bypassed manufacturing to become service-led in GDP (~55%+) while ~45% workforce remains in agriculture; Pakistan shows higher reliance on services & remittances.\n3. Human Development: China leads significantly in HDI rank, life expectancy (~78 yrs), literacy, and poverty reduction; India ranks middle; Pakistan lags behind on IMR, sanitation, and literacy.`,
      markingPoints: ['2 marks for each of the 3 comparison pillars (3 × 2 = 6 marks).'],
    },
  },
  {
    chapter: 'Economic Reforms Since 1991',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: 'Critically appraise the Economic Reforms of 1991 (LPG Policy) with three positive outcomes and three negative impacts/failures.',
      solution: `Positive Outcomes:\n1. Acceleration of GDP growth rate (crossing 7–8% in several years) and surge in Services sector.\n2. Substantial rise in Foreign Exchange Reserves and FDI inflows.\n3. Control of inflation and greater consumer choice.\n\nNegative Impacts / Failures:\n1. Neglect of Agriculture: Public investment in irrigation/rural infra fell, lowering agricultural growth.\n2. Jobless Growth & Informalisation: Employment growth lagged behind GDP growth.\n3. Uneven industrial growth & widening rural-urban/income disparities.`,
      markingPoints: ['3 marks for 3 positive outcomes; 3 marks for 3 negative impacts.'],
    },
  },
  {
    chapter: 'Indian Economy 1950–1990',
    pyqTag: 'CBSE 2023, 2020 (Repeated 4x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: 'Explain the four long-term goals of Five Year Plans in India (Growth, Modernisation, Self-Reliance, and Equity). Why was "Self-Reliance" prioritised during the first seven plans?',
      solution: `Four Goals:\n1. Growth: Increasing country’s capacity to produce goods & services (higher GDP).\n2. Modernisation: Adoption of new technology plus change in social outlook (gender equality).\n3. Self-Reliance: Avoiding imports of goods producible domestically, especially food and strategic tech.\n4. Equity: Ensuring benefits of growth reach the poorest sections (food, housing, healthcare).\n\nPriority on Self-Reliance: Newly independent India feared foreign political interference and dependency on food imports (e.g., US PL-480), hence prioritised domestic capability.`,
      markingPoints: ['4 marks for 4 goals (1 mark each); 2 marks for reason behind Self-Reliance.'],
    },
  },
];

export const ECONOMICS_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `eco-paper-${idx + 1}`;
  const macro1M = pickFromPool(MACRO_1M_POOL, 10, idx, 1);
  const macroSubj = makeMacroSubjective(idx); // 2×3M + 3×4M + 2×6M = 7 Qs
  const ied1M = pickFromPool(IED_1M_POOL, 10, idx, 1);
  const ied3M = pickFromPool(IED_SUBJ_POOL_3M, 2, idx, 1);
  const ied4M = pickFromPool(IED_SUBJ_POOL_4M, 3, idx, 1);
  const ied6M = pickFromPool(IED_SUBJ_POOL_6M, 2, idx, 1);

  const questions = [
    ...macro1M.map((q, i) => buildQuestion(paperId, i + 1, 'Section A: Macroeconomics (1M)', q)),
    ...macroSubj.map((q, i) => buildQuestion(paperId, 11 + i, 'Section A: Macroeconomics (Subjective)', q)),
    ...ied1M.map((q, i) => buildQuestion(paperId, 18 + i, 'Section B: Indian Economic Dev. (1M)', q)),
    ...ied3M.map((q, i) => buildQuestion(paperId, 28 + i, 'Section B: Indian Economic Dev. (Subjective)', q)),
    ...ied4M.map((q, i) => buildQuestion(paperId, 30 + i, 'Section B: Indian Economic Dev. (Subjective)', q)),
    ...ied6M.map((q, i) => buildQuestion(paperId, 33 + i, 'Section B: Indian Economic Dev. (Subjective)', q)),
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
