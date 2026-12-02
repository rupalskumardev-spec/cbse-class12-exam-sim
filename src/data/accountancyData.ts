import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
  pickFromPool,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

const PART_A_MCQ_POOL: PoolQuestion[] = [
  {
    chapter: 'Accounting for Partnership Firms - Fundamentals',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'In the absence of a Partnership Deed, a partner who has given a loan to the firm is entitled to interest on loan at:',
      options: [
        '6% per annum',
        '6% per month',
        '10% per annum',
        'No interest is allowed',
      ],
      correctOptionIndex: 0,
      solution:
        'Under the Indian Partnership Act, 1932 (Section 13(d)), in the absence of a partnership deed, interest on partner’s loan is allowed @ 6% p.a., even if the firm incurs a loss.',
      markingPoints: ['1 mark for identifying 6% per annum.'],
    },
  },
  {
    chapter: 'Accounting for Partnership Firms - Fundamentals',
    pyqTag: 'CBSE 2023, 2020, 2018 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A partner withdraws ₹5,000 at the end of each quarter throughout the year ended 31st March. If interest on drawings is charged @ 8% p.a., the interest charged will be:',
      options: ['₹600', '₹800', '₹1,000', '₹1,200'],
      correctOptionIndex: 0,
      solution:
        'Total Drawings = ₹5,000 × 4 = ₹20,000. Average period for withdrawals at the end of each quarter = (9 + 0)/2 = 4.5 months. Interest = 20,000 × (8/100) × (4.5/12) = ₹600.',
      markingPoints: ['Total Drawings = ₹20,000; Average period = 4.5 months; Interest = ₹600 (1 mark).'],
    },
  },
  {
    chapter: 'Accounting for Partnership Firms - Fundamentals',
    pyqTag: 'CBSE 2024, 2021 SQP (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): Rent paid to a partner is debited to Profit & Loss Account and not Profit & Loss Appropriation Account.\nReason (R): Rent to a partner is a charge against profit and is payable even if the firm suffers a loss.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution:
        'Both Assertion (A) and Reason (R) are true, and (R) correctly explains (A). Rent to a partner is a charge against profit, hence recorded in P&L A/c.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2023, 2019, 2017 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Capital employed by a partnership firm is ₹5,00,000. Its average profit is ₹60,000 and normal rate of return is 10%. The value of Goodwill by Capitalisation of Super Profit Method is:',
      options: ['₹1,00,000', '₹6,00,000', '₹10,000', '₹50,000'],
      correctOptionIndex: 0,
      solution:
        'Normal Profit = 10% of ₹5,00,000 = ₹50,000. Super Profit = ₹60,000 − ₹50,000 = ₹10,000. Goodwill = Super Profit × (100 / NRR) = 10,000 × (100/10) = ₹1,00,000.',
      markingPoints: ['1 mark for ₹1,00,000.'],
    },
  },
  {
    chapter: 'Change in Profit-Sharing Ratio',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'X and Y share profits in the ratio of 3:2. They decide to share future profits equally. At the time of change in ratio, Workmen Compensation Reserve stood at ₹40,000 and there is a claim of ₹15,000 against it. How much amount will be credited to X’s Capital Account?',
      options: ['₹15,000', '₹10,000', '₹24,000', '₹12,500'],
      correctOptionIndex: 0,
      solution:
        'Surplus WCR = ₹40,000 − ₹15,000 = ₹25,000. Distributed in old ratio (3:2): X gets 25,000 × 3/5 = ₹15,000.',
      markingPoints: ['1 mark for ₹15,000.'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2024, 2023, 2018 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A and B are partners sharing profits in the ratio 5:3. C is admitted for 1/4th share, which he acquires equally from A and B. The new profit-sharing ratio of A, B and C will be:',
      options: ['4:2:2', '2:1:1', '3:1:2', '5:3:2'],
      correctOptionIndex: 1,
      solution:
        'C acquires 1/8 from A and 1/8 from B. A’s new share = 5/8 − 1/8 = 4/8; B’s new share = 3/8 − 1/8 = 2/8; C’s share = 2/8. Ratio = 4:2:2 = 2:1:1.',
      markingPoints: ['1 mark for 2:1:1 (simplest form).'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2023, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'At the time of admission of a new partner, unrecorded investments worth ₹18,000 brought into books will be:',
      options: [
        'Credited to Revaluation Account',
        'Debited to Revaluation Account',
        'Credited to Partner’s Capital Account directly',
        'Debited to Cash Account',
      ],
      correctOptionIndex: 0,
      solution:
        'Recording an unrecorded asset increases net assets (gain on revaluation), so Investment A/c is debited and Revaluation A/c is credited.',
      markingPoints: ['1 mark for Credited to Revaluation Account.'],
    },
  },
  {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2024, 2021, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'P, Q and R are partners sharing profits in the ratio 4:3:2. Q retires and his share is taken entirely by P. The gaining ratio of P and R is:',
      options: ['1:0 (only P gains)', '4:2', '3:2', '1:1'],
      correctOptionIndex: 0,
      solution:
        'Since R neither gains nor sacrifices and P alone acquires Q’s entire 3/9 share, only P gains (Gaining Ratio 1:0).',
      markingPoints: ['1 mark for 1:0 (only P gains).'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'On dissolution of a firm, a creditor of ₹50,000 accepted furniture (book value ₹45,000) in full settlement of his claim. What journal entry will be passed?',
      options: [
        'No entry will be passed',
        'Realisation A/c Dr. ₹5,000 To Cash A/c ₹5,000',
        'Creditors A/c Dr. ₹50,000 To Realisation A/c ₹50,000',
        'Realisation A/c Dr. ₹45,000 To Furniture A/c ₹45,000',
      ],
      correctOptionIndex: 0,
      solution:
        'When any asset (already transferred to Realisation A/c) is taken over by a liability holder (already transferred to Realisation A/c) in full settlement, no journal entry is passed.',
      markingPoints: ['1 mark for No entry will be passed.'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2022, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'At the time of dissolution, Realisation expenses of ₹6,000 were to be borne by partner Mohan, and were paid by the firm on his behalf. Which account will be debited?',
      options: [
        'Mohan’s Capital Account',
        'Realisation Account',
        'Cash/Bank Account',
        'Profit & Loss Account',
      ],
      correctOptionIndex: 0,
      solution:
        'Since expenses are to be borne by Mohan but paid by the firm, Mohan’s Capital A/c is debited and Bank A/c is credited.',
      markingPoints: ['1 mark for Mohan’s Capital Account.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A company forfeited 400 shares of ₹10 each, ₹8 called up, on which the shareholder had paid application and allotment money of ₹5 per share. Out of these, 300 shares were reissued as ₹8 paid up for ₹7 per share. The amount transferred to Capital Reserve is:',
      options: ['₹1,200', '₹1,500', '₹900', '₹1,800'],
      correctOptionIndex: 0,
      solution:
        'Forfeited amount per share = ₹5. Discount on reissue per share = ₹8 − ₹7 = ₹1. Gain per reissued share = ₹5 − ₹1 = ₹4. For 300 shares, Capital Reserve = 300 × ₹4 = ₹1,200.',
      markingPoints: ['1 mark for ₹1,200.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'As per Section 52 of the Companies Act, 2013, Securities Premium Reserve CANNOT be utilised for:',
      options: [
        'Distribution of cash dividend among equity shareholders',
        'Issuing fully paid bonus shares to members',
        'Writing off preliminary expenses of the company',
        'Buy-back of company’s own shares',
      ],
      correctOptionIndex: 0,
      solution:
        'Securities Premium is a capital receipt and cannot be used to pay cash dividends under Section 52(2) of the Companies Act, 2013.',
      markingPoints: ['1 mark for distribution of cash dividend.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): Maximum discount that can be allowed on reissue of forfeited shares is the amount already received (forfeited) on those shares.\nReason (R): Shares cannot be originally issued at a discount under Section 53 of Companies Act, 2013 except Sweat Equity Shares.',
      options: AR_OPTIONS,
      correctOptionIndex: 1,
      solution:
        'Both (A) and (R) are true statements, but (R) relates to original issue at discount, whereas (A) is the rule governing reissue of forfeited shares.',
      markingPoints: ['1 mark for option (B).'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'XYZ Ltd. issued 10,000, 9% Debentures of ₹100 each at a discount of 6%, redeemable at a premium of 5% after 5 years. Loss on Issue of Debentures will be debited by:',
      options: ['₹1,10,000', '₹60,000', '₹50,000', '₹1,00,000'],
      correctOptionIndex: 0,
      solution:
        'Face value = ₹10,00,000. Discount on issue (6%) = ₹60,000. Premium on redemption (5%) = ₹50,000. Total Loss on Issue of Debentures = ₹60,000 + ₹50,000 = ₹1,10,000.',
      markingPoints: ['1 mark for ₹1,10,000.'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'When debentures are issued as collateral security and the company passes the entry "Debenture Suspense A/c Dr. To Debentures A/c", where is Debenture Suspense Account shown in the Balance Sheet?',
      options: [
        'Deducted from Long-Term Borrowings (Debentures) under Non-Current Liabilities',
        'Under Non-Current Assets',
        'Under Current Assets',
        'Under Reserves & Surplus',
      ],
      correctOptionIndex: 0,
      solution:
        'Debenture Suspense A/c has a debit balance and is shown as a deduction from the concerned Debentures under Long-Term Borrowings in Notes to Accounts.',
      markingPoints: ['1 mark for deduction from Long-Term Borrowings.'],
    },
  },
  {
    chapter: 'Accounting for Partnership Firms - Fundamentals',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Under Fluctuating Capital Method, which of the following items is NOT recorded in the Partner’s Capital Account?',
      options: [
        'Interest on Partner’s Loan',
        'Interest on Capital',
        'Partner’s Salary',
        'Share of Profit',
      ],
      correctOptionIndex: 0,
      solution:
        'Interest on Partner’s Loan is credited to Partner’s Loan Account (not Capital Account) as it is a charge against profit.',
      markingPoints: ['1 mark for Interest on Partner’s Loan.'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Hidden Goodwill is calculated by comparing:',
      options: [
        'Total capitalised value of the firm based on new partner’s share and the combined actual capital of all partners',
        'Average profit and normal profit',
        'Old partner’s capital and drawings',
        'Reserve fund and revaluation profit',
      ],
      correctOptionIndex: 0,
      solution:
        'Hidden Goodwill = (New Partner’s Capital × Reciprocal of his share) − (Total adjusted capitals of all old partners + New Partner’s Capital).',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Debentureholders are:',
      options: [
        'Creditors of the company receiving fixed interest',
        'Owners of the company receiving dividend',
        'Voting members in Annual General Meeting',
        'Guarantors of company loans',
      ],
      correctOptionIndex: 0,
      solution:
        'Debentureholders represent borrowed funds; they are creditors entitled to fixed rate of interest irrespective of profit.',
      markingPoints: ['1 mark for Creditors receiving fixed interest.'],
    },
  },
  {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2022, 2018 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Under Section 37 of the Indian Partnership Act, 1932, if the amount due to an outgoing partner is not settled immediately, the outgoing partner is entitled to:',
      options: [
        'Interest @ 6% p.a. OR proportionate share of profit earned using his unpaid capital, at his option',
        'Fixed 10% p.a. interest only',
        'Equal share of remaining profits forever',
        'No compensation at all',
      ],
      correctOptionIndex: 0,
      solution:
        'Section 37 gives the retiring/deceased partner’s representative the option of 6% p.a. interest or proportionate profit earned by using the unpaid balance.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'If a share of ₹10 issued at a premium of ₹2 (on which ₹8 including premium has been called and ₹6 including premium paid) is forfeited, Share Capital Account will be debited by:',
      options: ['₹6', '₹8', '₹10', '₹12'],
      correctOptionIndex: 0,
      solution:
        'Share Capital A/c is always debited by the called-up face value (excluding premium). Called up = ₹8 including ₹2 premium, so called-up face value = ₹8 − ₹2 = ₹6.',
      markingPoints: ['1 mark for ₹6.'],
    },
  },
  {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which of the following is NOT added back while calculating normal business profit for Goodwill valuation?',
      options: [
        'Abnormal gain such as profit on sale of fixed asset',
        'Abnormal loss by fire',
        'Loss on sale of machinery',
        'Voluntary retirement compensation paid',
      ],
      correctOptionIndex: 0,
      solution:
        'Abnormal losses are added back, whereas abnormal gains (like profit on sale of fixed assets) are deducted to compute normal maintainable profits.',
      markingPoints: ['1 mark for abnormal gain.'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'On dissolution, Partner’s Loan Account (credit balance) is:',
      options: [
        'Paid directly through Bank/Cash A/c after settling outside creditors, not transferred to Realisation A/c',
        'Transferred to Realisation Account',
        'Transferred to Partner’s Capital Account always',
        'Written off to Profit & Loss Account',
      ],
      correctOptionIndex: 0,
      solution:
        'Partner’s Loan is an internal liability settled directly after third-party liabilities under Section 48, and is NOT transferred to Realisation A/c.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
];

const PART_B_MCQ_POOL: PoolQuestion[] = [
  {
    chapter: 'Financial Statements of a Company',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Under Schedule III of the Companies Act, 2013, "Calls-in-Advance" is shown in the Balance Sheet under:',
      options: [
        'Current Liabilities — Other Current Liabilities',
        'Shareholders’ Funds — Share Capital',
        'Non-Current Liabilities',
        'Reserves and Surplus',
      ],
      correctOptionIndex: 0,
      solution:
        'Calls-in-Advance represents money received before call and is classified under Current Liabilities → Other Current Liabilities.',
      markingPoints: ['1 mark for Current Liabilities — Other Current Liabilities.'],
    },
  },
  {
    chapter: 'Accounting Ratios',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'If Current Ratio is 2.5 : 1 and Working Capital is ₹90,000, the amount of Current Liabilities is:',
      options: ['₹60,000', '₹1,50,000', '₹45,000', '₹36,000'],
      correctOptionIndex: 0,
      solution:
        'Let CL = x, then CA = 2.5x. Working Capital = CA − CL = 1.5x = ₹90,000 ⇒ x = ₹60,000.',
      markingPoints: ['1 mark for ₹60,000.'],
    },
  },
  {
    chapter: 'Cash Flow Statement',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'For a non-financing company, "Dividend Paid" and "Interest Received on Investments" are classified respectively as:',
      options: [
        'Financing Activity and Investing Activity',
        'Operating Activity and Financing Activity',
        'Investing Activity and Operating Activity',
        'Both Operating Activities',
      ],
      correctOptionIndex: 0,
      solution:
        'As per AS-3 (Revised), Dividend Paid is always a Financing Activity, while Interest Received on Investments (for non-finance enterprise) is an Investing Activity.',
      markingPoints: ['1 mark for Financing and Investing Activity.'],
    },
  },
  {
    chapter: 'Cash Flow Statement',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which of the following is a "Cash Equivalent" as per AS-3?',
      options: [
        'Commercial Paper maturing within 60 days',
        'Investment in equity shares of another company',
        'Bank Fixed Deposit for 2 years',
        'Trade Receivables due in 45 days',
      ],
      correctOptionIndex: 0,
      solution:
        'Cash equivalents are short-term, highly liquid investments readily convertible into cash with insignificant risk of value change (maturity ≤ 3 months from acquisition).',
      markingPoints: ['1 mark for Commercial Paper maturing within 60 days.'],
    },
  },
  {
    chapter: 'Accounting Ratios',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Purchase of goods for cash (₹20,000) will cause the Quick Ratio (currently 1.2 : 1) to:',
      options: ['Decrease', 'Increase', 'Remain unchanged', 'Cannot be determined'],
      correctOptionIndex: 0,
      solution:
        'Cash (a quick asset) decreases by ₹20,000 while Inventory (excluded from Quick Assets) increases. Quick Assets fall, Current Liabilities stay unchanged, so Quick Ratio decreases.',
      markingPoints: ['1 mark for Decrease.'],
    },
  },
  {
    chapter: 'Tools of Financial Analysis',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): In a Common-Size Balance Sheet, each asset and liability item is expressed as a percentage of Total Assets / Total Equity & Liabilities.\nReason (R): Common-Size statements are tools of vertical analysis.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution:
        'Both (A) and (R) are true and (R) explains why Common-Size statements take Total of Balance Sheet (vertical base) = 100%.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Cash Flow Statement',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Sale of Machinery (Book Value ₹50,000) at a loss of ₹8,000 results in Cash Inflow from Investing Activities of:',
      options: ['₹42,000', '₹50,000', '₹58,000', '₹8,000'],
      correctOptionIndex: 0,
      solution:
        'Sale Proceeds = Book Value − Loss = ₹50,000 − ₹8,000 = ₹42,000 cash inflow under Investing Activities.',
      markingPoints: ['1 mark for ₹42,000.'],
    },
  },
  {
    chapter: 'Accounting Ratios',
    pyqTag: 'CBSE 2022, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'If Operating Ratio of a company is 72%, what is its Operating Profit Ratio?',
      options: ['28%', '72%', '128%', '36%'],
      correctOptionIndex: 0,
      solution: 'Operating Ratio + Operating Profit Ratio = 100%. Therefore, 100% − 72% = 28%.',
      markingPoints: ['1 mark for 28%.'],
    },
  },
];

// Parameterized numerical generators for fresh sets across 10 papers
function make3MQuestions(paperIdx: number): PoolQuestion[] {
  const variants = [
    { a: 'Riya', b: 'Siya', capA: 400000, capB: 300000, ioc: 8, profit: 35000 },
    { a: 'Kabir', b: 'Aarav', capA: 500000, capB: 300000, ioc: 10, profit: 48000 },
    { a: 'Neha', b: 'Pooja', capA: 600000, capB: 400000, ioc: 6, profit: 42000 },
    { a: 'Dev', b: 'Veer', capA: 300000, capB: 200000, ioc: 10, profit: 30000 },
    { a: 'Meera', b: 'Tara', capA: 450000, capB: 350000, ioc: 8, profit: 40000 },
  ];
  const v = variants[paperIdx % variants.length];
  const intA = (v.capA * v.ioc) / 100;
  const intB = (v.capB * v.ioc) / 100;
  const totalInt = intA + intB;
  const ratioIntA = Math.round((v.profit * intA) / totalInt);
  const ratioIntB = v.profit - ratioIntA;

  const assetPrices = [540000, 720000, 900000, 450000, 630000];
  const price = assetPrices[paperIdx % assetPrices.length];
  const premPct = paperIdx % 2 === 0 ? 20 : 25;
  const debPrice = 100 + premPct;
  const numDeb = Math.round(price / debPrice);
  const actualAmt = numDeb * debPrice;
  const faceTotal = numDeb * 100;
  const secPrem = numDeb * premPct;

  const q17: PoolQuestion = {
    chapter: 'Accounting for Partnership Firms - Fundamentals',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `${v.a} and ${v.b} are partners sharing profits in 3:2 with fixed capitals of ₹${v.capA.toLocaleString('en-IN')} and ₹${v.capB.toLocaleString('en-IN')} respectively. Partnership deed provides interest on capital @ ${v.ioc}% p.a. The net profit for the year ended 31st March was ₹${v.profit.toLocaleString('en-IN')}. Prepare Profit & Loss Appropriation Account showing distribution of profit.`,
      solution: `Total Interest on Capital required:\n• ${v.a}: ${v.ioc}% of ₹${v.capA.toLocaleString('en-IN')} = ₹${intA.toLocaleString('en-IN')}\n• ${v.b}: ${v.ioc}% of ₹${v.capB.toLocaleString('en-IN')} = ₹${intB.toLocaleString('en-IN')}\nTotal Required = ₹${totalInt.toLocaleString('en-IN')} > Available Profit (₹${v.profit.toLocaleString('en-IN')}).\n\nSince profits are insufficient and interest on capital is an appropriation, available profit of ₹${v.profit.toLocaleString('en-IN')} is distributed in the ratio of Interest on Capital (${intA}:${intB}):\n• ${v.a}'s Current A/c = ₹${ratioIntA.toLocaleString('en-IN')}\n• ${v.b}'s Current A/c = ₹${ratioIntB.toLocaleString('en-IN')}.`,
      markingPoints: [
        '1 mark for calculating full Interest on Capital and identifying insufficient profit.',
        '1 mark for computing ratio of appropriation.',
        '1 mark for correct Profit & Loss Appropriation A/c format and posting to Current A/c.',
      ],
    },
    orChoice: {
      prompt: `Ram, Shyam and Mohan were partners sharing profits in the ratio 4:3:3. Mohan was guaranteed a minimum profit of ₹40,000 by Ram and Shyam equally. Net profit for the year was ₹1,00,000. Prepare P&L Appropriation A/c.`,
      solution: `Normal distribution of ₹1,00,000 in 4:3:3 → Ram ₹40,000, Shyam ₹30,000, Mohan ₹30,000.\nDeficiency of Mohan = ₹40,000 − ₹30,000 = ₹10,000, borne equally by Ram (₹5,000) and Shyam (₹5,000).\nFinal Share: Ram = ₹35,000; Shyam = ₹25,000; Mohan = ₹40,000.`,
      markingPoints: [
        '1 mark for normal profit division.',
        '1 mark for deficiency sharing (₹5,000 each).',
        '1 mark for P&L Appropriation A/c.',
      ],
    },
  };

  const q18: PoolQuestion = {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2023, 2018 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `Apex Ltd. purchased machinery worth ₹${actualAmt.toLocaleString('en-IN')} from Zenith Ltd. and issued 10% Debentures of ₹100 each at a premium of ${premPct}% in full satisfaction of purchase consideration. Pass necessary Journal Entries in the books of Apex Ltd.`,
      solution: `1. Machinery A/c Dr. ₹${actualAmt.toLocaleString('en-IN')}\n   To Zenith Ltd. A/c ₹${actualAmt.toLocaleString('en-IN')}\n   (Being machinery purchased)\n\n2. Number of Debentures = ${actualAmt} / ${debPrice} = ${numDeb} Debentures\n   Zenith Ltd. A/c Dr. ₹${actualAmt.toLocaleString('en-IN')}\n   To 10% Debentures A/c ₹${faceTotal.toLocaleString('en-IN')}\n   To Securities Premium A/c ₹${secPrem.toLocaleString('en-IN')}\n   (Being ${numDeb} debentures of ₹100 each issued at ${premPct}% premium)`,
      markingPoints: [
        '1 mark for machinery purchase entry.',
        '1 mark for calculating exact number of debentures.',
        '1 mark for debenture allotment entry with Securities Premium.',
      ],
    },
  };

  const avgProfits = [75000, 90000, 120000, 84000, 96000];
  const avgP = avgProfits[paperIdx % avgProfits.length];
  const capEmp = 500000 + (paperIdx % 3) * 100000;
  const nrr = 10;
  const normP = (capEmp * nrr) / 100;
  const superP = avgP - normP;
  const gw = superP * 3;

  const q19: PoolQuestion = {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2023, 2020, 2017 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `A firm earned average profit of ₹${avgP.toLocaleString('en-IN')} during the last few years. Normal rate of return in similar business is ${nrr}%. Total assets of the firm are ₹${(capEmp + 100000).toLocaleString('en-IN')} and outside liabilities are ₹1,00,000. Calculate Goodwill at 3 years' purchase of Super Profit.`,
      solution: `Capital Employed = Total Assets − Outside Liabilities = ₹${(capEmp + 100000).toLocaleString('en-IN')} − ₹1,00,000 = ₹${capEmp.toLocaleString('en-IN')}\nNormal Profit = ${nrr}% of ₹${capEmp.toLocaleString('en-IN')} = ₹${normP.toLocaleString('en-IN')}\nSuper Profit = Average Profit − Normal Profit = ₹${avgP.toLocaleString('en-IN')} − ₹${normP.toLocaleString('en-IN')} = ₹${superP.toLocaleString('en-IN')}\nGoodwill = ₹${superP.toLocaleString('en-IN')} × 3 = ₹${gw.toLocaleString('en-IN')}.`,
      markingPoints: [
        '1 mark for Capital Employed & Normal Profit.',
        '1 mark for Super Profit.',
        '1 mark for final Goodwill valuation.',
      ],
    },
  };

  const q20: PoolQuestion = {
    chapter: 'Accounting for Partnership Firms - Fundamentals',
    pyqTag: 'CBSE 2024, 2021, 2018 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'A, B and C were partners sharing profits in 2:2:1. After closing the books for the year, it was discovered that interest on capital @ 10% p.a. was omitted. Their fixed capitals were A: ₹2,00,000, B: ₹1,50,000, C: ₹1,00,000. Pass a single Adjustment Entry.',
      solution: `Interest on Capital omitted: A = ₹20,000; B = ₹15,000; C = ₹10,000 (Total = ₹45,000).\nDivision of ₹45,000 loss (wrongly credited profit) in 2:2:1 → A ₹18,000, B ₹18,000, C ₹9,000.\nNet Effect:\n• A: Cr ₹20,000 − Dr ₹18,000 = ₹2,000 (Cr)\n• B: Cr ₹15,000 − Dr ₹18,000 = ₹3,000 (Dr)\n• C: Cr ₹10,000 − Dr ₹9,000 = ₹1,000 (Cr)\n\nAdjustment Entry:\nB’s Current A/c Dr. ₹3,000\n   To A’s Current A/c ₹2,000\n   To C’s Current A/c ₹1,000`,
      markingPoints: [
        '1.5 marks for Adjustment Table showing Cr/Dr net effect.',
        '1.5 marks for correct single Journal Entry through Current Accounts (since capitals are fixed).',
      ],
    },
  };

  return [q17, q18, q19, q20];
}

function make4MQuestions(paperIdx: number): PoolQuestion[] {
  const authShares = 100000 + (paperIdx % 4) * 50000;
  const issuedShares = 40000 + (paperIdx % 3) * 10000;
  const subShares = issuedShares - 2000;
  const forfeited = 1000;
  const paidOnForf = 6;
  const paidUpTotal = (subShares - forfeited) * 10 + forfeited * paidOnForf;

  const q21: PoolQuestion = {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: `Starline Ltd. has an Authorised Capital of ₹${(authShares * 10).toLocaleString('en-IN')} divided into ${authShares.toLocaleString('en-IN')} Equity Shares of ₹10 each. It invited applications for ${issuedShares.toLocaleString('en-IN')} shares. Public applied for ${subShares.toLocaleString('en-IN')} shares. All calls were made and duly received except final call of ₹4 per share on ${forfeited.toLocaleString('en-IN')} shares, which were later forfeited. Show "Share Capital" in the Balance Sheet of the company as per Schedule III along with Notes to Accounts.`,
      solution: `Balance Sheet Extract (Equity & Liabilities → Shareholders’ Funds):\nShare Capital = ₹${paidUpTotal.toLocaleString('en-IN')}\n\nNotes to Accounts — 1. Share Capital:\n• Authorised Capital: ${authShares.toLocaleString('en-IN')} Equity Shares of ₹10 each = ₹${(authShares * 10).toLocaleString('en-IN')}\n• Issued Capital: ${issuedShares.toLocaleString('en-IN')} Equity Shares of ₹10 each = ₹${(issuedShares * 10).toLocaleString('en-IN')}\n• Subscribed Capital:\n  Subscribed & Fully Paid: ${(subShares - forfeited).toLocaleString('en-IN')} Equity Shares of ₹10 each = ₹${((subShares - forfeited) * 10).toLocaleString('en-IN')}\n  Add: Share Forfeiture A/c (${forfeited} × ₹${paidOnForf}) = ₹${(forfeited * paidOnForf).toLocaleString('en-IN')}\n  Total Subscribed Capital = ₹${paidUpTotal.toLocaleString('en-IN')}.`,
      markingPoints: [
        '1 mark for Balance Sheet Extract format.',
        '1 mark for Authorised & Issued Capital.',
        '2 marks for Subscribed & Fully Paid + Share Forfeiture addition.',
      ],
    },
  };

  const q22: PoolQuestion = {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2024, 2020, 2018 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'X, Y and Z are partners sharing profits in 3:2:1. Y died on 30th June. Partnership deed provides that deceased partner’s share of profit till death is calculated on the basis of previous year’s sales. Sales for previous year were ₹8,00,000 and profit was ₹1,60,000. Sales from 1st April to 30th June were ₹3,00,000. Goodwill of the firm was valued at ₹1,80,000. Pass necessary Journal Entries for Y’s share of profit and goodwill (continuing partners gain in 3:1).',
      solution: `1. Rate of Profit on Sales = (1,60,000 / 8,00,000) × 100 = 20%.\n   Profit till 30th June = 20% of ₹3,00,000 = ₹60,000.\n   Y’s share of profit (2/6) = ₹60,000 × 2/6 = ₹20,000.\n   Since the continuing ratio of X & Z (3:1) equals their old ratio (3:1), no change in PSR occurs among continuing partners:\n   Profit & Loss Suspense A/c Dr. ₹20,000\n      To Y’s Capital A/c ₹20,000\n\n2. Y’s share of Goodwill = ₹1,80,000 × 2/6 = ₹60,000 (borne by X and Z in gaining ratio 3:1 → ₹45,000 and ₹15,000).\n   X’s Capital A/c Dr. ₹45,000\n   Z’s Capital A/c Dr. ₹15,000\n      To Y’s Capital A/c ₹60,000.`,
      markingPoints: [
        '2 marks for Profit calculation & P&L Suspense entry.',
        '2 marks for Goodwill share & Gaining Ratio entry.',
      ],
    },
  };

  return [q21, q22];
}

function make6MPartAQuestions(paperIdx: number): PoolQuestion[] {
  const names = [
    ['Alpha Ltd.', 'Beta Ltd.', 'Gamma Ltd.', 'Delta Ltd.', 'Sigma Ltd.'],
  ][0];
  const comp = names[paperIdx % names.length];

  const q23: PoolQuestion = {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `${comp} invited applications for issuing 50,000 Equity Shares of ₹10 each at a premium of ₹2 per share. The amount was payable as:\n• On Application: ₹3\n• On Allotment: ₹5 (including ₹2 premium)\n• On First & Final Call: ₹4\nApplications were received for 70,000 shares. Allotment was made on pro-rata basis to applicants of 60,000 shares and remaining applications were rejected. Excess application money was adjusted towards allotment. Rohan, to whom 1,000 shares were allotted, failed to pay allotment and call money; his shares were forfeited after the call. Later, 600 of the forfeited shares were reissued at ₹9 per share as fully paid-up. Pass necessary Journal Entries.`,
      solution: `Key Working Notes:\n1. Applied by Rohan = (60,000 / 50,000) × 1,000 = 1,200 shares.\n   Application money paid = 1,200 × ₹3 = ₹3,600. Required on application = 1,000 × ₹3 = ₹3,000. Excess adjusted on Allotment = ₹600.\n2. Allotment due on Rohan’s 1,000 shares = 1,000 × ₹5 = ₹5,000 (₹3,000 Capital + ₹2,000 Premium).\n   Calls-in-Arrears on Allotment = ₹5,000 − ₹600 = ₹4,400.\n3. Total Allotment Received = (50,000 × ₹5) − (10,000 × ₹3) − ₹4,400 = ₹2,50,000 − ₹30,000 − ₹4,400 = ₹2,15,600.\n4. First & Final Call Received = 49,000 × ₹4 = ₹1,96,000.\n5. Forfeiture Entry (1,000 shares):\n   Share Capital A/c Dr. ₹10,000\n   Securities Premium A/c Dr. ₹2,000 (premium unpaid)\n      To Share Forfeiture A/c ₹3,600\n      To Calls-in-Arrears A/c ₹8,400 (₹4,400 + ₹4,000)\n6. Reissue (600 shares @ ₹9):\n   Bank A/c Dr. ₹5,400; Share Forfeiture A/c Dr. ₹600 To Share Capital A/c ₹6,000.\n7. Capital Reserve: Forfeited on 600 shares = (3,600/1,000)×600 = ₹2,160 − ₹600 = ₹1,560.`,
      markingPoints: [
        '2 marks for Application, Allotment & Call entries with pro-rata adjustment.',
        '2 marks for Forfeiture entry (debiting unpaid Securities Premium).',
        '2 marks for Reissue & exact Capital Reserve transfer (₹1,560).',
      ],
    },
  };

  const q24: PoolQuestion = {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2024, 2023, 2020, 2018 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `A and B are partners sharing profits in 3:2. On 31st March, their Capitals were A: ₹1,80,000, B: ₹1,20,000; General Reserve: ₹40,000; Creditors: ₹50,000. Assets included Cash: ₹30,000, Debtors: ₹80,000 (less Provision ₹4,000), Stock: ₹1,00,000, Machinery: ₹1,84,000. C is admitted for 1/5th share on the following terms:\n(a) C brings ₹1,00,000 as Capital and ₹30,000 as his share of Goodwill.\n(b) Provision for Doubtful Debts is to be maintained at 10% on Debtors.\n(c) Stock is revalued at ₹1,12,000 and Machinery is depreciated by ₹10,000.\n(d) Creditors of ₹6,000 are not likely to be claimed.\nPrepare Revaluation Account and Partners’ Capital Accounts.`,
      solution: `Revaluation Account:\n• Cr: Stock +₹12,000; Creditors written back +₹6,000 (Total Cr = ₹18,000)\n• Dr: Provision on Debtors (8,000 − 4,000) = ₹4,000; Machinery = ₹10,000 (Total Dr = ₹14,000)\n• Revaluation Profit = ₹4,000 → A: ₹2,400; B: ₹1,600.\n\nPartners’ Capital Accounts:\n• A: 1,80,000 + Gen. Res 24,000 + Rev 2,400 + Premium for GW 18,000 = ₹2,24,400\n• B: 1,20,000 + Gen. Res 16,000 + Rev 1,600 + Premium for GW 12,000 = ₹1,49,600\n• C: ₹1,00,000.`,
      markingPoints: [
        '2 marks for Revaluation Account (Profit ₹4,000).',
        '3 marks for Partners’ Capital Accounts (Reserves, Goodwill in Sacrificing Ratio 3:2, Cash).',
        '1 mark for correct balancing figures.',
      ],
    },
    orChoice: {
      prompt:
        'Explain the treatment of Accumulated Profits, Reserves and Goodwill on Retirement of a Partner with imaginary figures and Journal Entries.',
      solution: `1. Accumulated Profits/Reserves (e.g., General Reserve ₹50,000): Credited to ALL partners in Old Profit-Sharing Ratio.\n2. Goodwill: Retiring partner’s share of Goodwill is compensated by Gaining Partners in their Gaining Ratio (Gaining Partners’ Capital A/c Dr. To Retiring Partner’s Capital A/c). Existing Goodwill in Balance Sheet is written off among all partners in Old Ratio.`,
      markingPoints: [
        '3 marks for Reserves/Accumulated Losses treatment & entries.',
        '3 marks for Existing & Valued Goodwill entries.',
      ],
    },
  };

  const q25: PoolQuestion = {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `Pass Journal Entries for the following transactions on dissolution of the firm of P and Q after various assets (other than cash) and third-party liabilities have been transferred to Realisation Account:\n1. Stock of ₹60,000 was taken over by P at 10% discount.\n2. Debtors of ₹40,000 proved bad to the extent of 25% and remaining were realised in full.\n3. Creditors of ₹50,000 were paid at a discount of 5%.\n4. An unrecorded typewriter realised ₹7,500.\n5. Realisation expenses amounted to ₹4,000, paid by Q on behalf of the firm.\n6. Loss on Realisation amounted to ₹18,000 (PSR 2:1).`,
      solution: `1. P’s Capital A/c Dr. ₹54,000 To Realisation A/c ₹54,000\n2. Bank A/c Dr. ₹30,000 To Realisation A/c ₹30,000\n3. Realisation A/c Dr. ₹47,500 To Bank A/c ₹47,500\n4. Bank A/c Dr. ₹7,500 To Realisation A/c ₹7,500\n5. Realisation A/c Dr. ₹4,000 To Q’s Capital A/c ₹4,000\n6. P’s Capital A/c Dr. ₹12,000; Q’s Capital A/c Dr. ₹6,000 To Realisation A/c ₹18,000.`,
      markingPoints: ['1 mark for each correct Journal Entry with proper narration (6 × 1 = 6 marks).'],
    },
  };

  const q26: PoolQuestion = {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `Pass Journal Entries for the following cases of Issue of Debentures (Face Value ₹100 each):\nCase (a): Issued 2,000, 9% Debentures at a discount of 5%, redeemable at par.\nCase (b): Issued 3,000, 9% Debentures at par, redeemable at a premium of 10%.\nCase (c): Issued 5,000, 9% Debentures at a premium of 5%, redeemable at a premium of 10%.\nAlso prepare "Loss on Issue of Debentures Account" assuming Securities Premium has a balance of ₹40,000.`,
      solution: `Case (a): Bank Dr ₹1,90,000; Discount on Issue Dr ₹10,000 To 9% Debentures ₹2,00,000 (via App & Allotment A/c).\nCase (b): Bank Dr ₹3,00,000; Loss on Issue Dr ₹30,000 To 9% Debentures ₹3,00,000 To Premium on Redemption ₹30,000.\nCase (c): Bank Dr ₹5,25,000; Loss on Issue Dr ₹50,000 To 9% Debentures ₹5,00,000 To Sec. Prem. ₹25,000 To Prem. on Redemption ₹50,000.\nTotal Discount/Loss = ₹10,000 + ₹30,000 + ₹50,000 = ₹90,000.\nWritten off first from Securities Premium (₹40,000 + ₹25,000 = ₹65,000) and balance ₹25,000 from Statement of Profit & Loss.`,
      markingPoints: [
        '1.5 marks each for Cases (a), (b), (c) = 4.5 marks.',
        '1.5 marks for Loss on Issue A/c write-off from Securities Premium & Statement of P&L.',
      ],
    },
  };

  return [q23, q24, q25, q26];
}

function makePartBSubjective(paperIdx: number): PoolQuestion[] {
  const q31: PoolQuestion = {
    chapter: 'Financial Statements of a Company',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'Under which Major Heads and Sub-heads will the following items be presented in the Balance Sheet of a company as per Schedule III, Part I of the Companies Act, 2013?\n(i) Loose Tools\n(ii) Patents\n(iii) Calls-in-Advance\n(iv) Provision for Tax\n(v) Capital Reserve\n(vi) Cheques in Hand',
      solution: `(i) Loose Tools → Current Assets | Inventories\n(ii) Patents → Non-Current Assets | Property, Plant & Equipment and Intangible Assets (Intangible Assets)\n(iii) Calls-in-Advance → Current Liabilities | Other Current Liabilities\n(iv) Provision for Tax → Current Liabilities | Short-term Provisions\n(v) Capital Reserve → Shareholders’ Funds | Reserves and Surplus\n(vi) Cheques in Hand → Current Assets | Cash and Cash Equivalents.`,
      markingPoints: ['½ mark for each correct Major Head & Sub-head (6 × ½ = 3 marks).'],
    },
  };

  const rev23 = 1000000 + (paperIdx % 3) * 200000;
  const rev24 = Math.round(rev23 * 1.25);
  const exp23 = Math.round(rev23 * 0.6);
  const exp24 = Math.round(rev24 * 0.6);

  const q32: PoolQuestion = {
    chapter: 'Tools of Financial Analysis',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `Prepare a Comparative Statement of Profit & Loss from the following:\n• Revenue from Operations: Year 1 = ₹${rev23.toLocaleString('en-IN')}, Year 2 = ₹${rev24.toLocaleString('en-IN')}\n• Expenses: Year 1 = ₹${exp23.toLocaleString('en-IN')}, Year 2 = ₹${exp24.toLocaleString('en-IN')}\n• Tax Rate: 40% in both years.`,
      solution: `1. Revenue from Operations: Y1 = ₹${rev23.toLocaleString('en-IN')}, Y2 = ₹${rev24.toLocaleString('en-IN')}, Abs Change = +₹${(rev24 - rev23).toLocaleString('en-IN')} (+25%)\n2. Expenses: Y1 = ₹${exp23.toLocaleString('en-IN')}, Y2 = ₹${exp24.toLocaleString('en-IN')}, Abs Change = +₹${(exp24 - exp23).toLocaleString('en-IN')} (+25%)\n3. Profit Before Tax: Y1 = ₹${(rev23 - exp23).toLocaleString('en-IN')}, Y2 = ₹${(rev24 - exp24).toLocaleString('en-IN')} (+25%)\n4. Tax @ 40%: Y1 = ₹${((rev23 - exp23) * 0.4).toLocaleString('en-IN')}, Y2 = ₹${((rev24 - exp24) * 0.4).toLocaleString('en-IN')} (+25%)\n5. Profit After Tax: Y1 = ₹${((rev23 - exp23) * 0.6).toLocaleString('en-IN')}, Y2 = ₹${((rev24 - exp24) * 0.6).toLocaleString('en-IN')} (+25%).`,
      markingPoints: [
        '1 mark for PBT & PAT computation.',
        '1 mark for Absolute Change column.',
        '1 mark for Percentage Change column.',
      ],
    },
  };

  const q33: PoolQuestion = {
    chapter: 'Accounting Ratios',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: `From the following information, calculate (a) Debt-Equity Ratio and (b) Inventory Turnover Ratio:\n• Equity Share Capital: ₹6,00,000; Reserves & Surplus: ₹2,00,000\n• 10% Debentures: ₹4,00,000; Current Liabilities: ₹1,50,000\n• Revenue from Operations: ₹12,00,000; Gross Profit: 25% on Cost\n• Opening Inventory: ₹1,40,000; Closing Inventory: ₹1,80,000.`,
      solution: `(a) Debt-Equity Ratio = Long-term Debt / Shareholders’ Funds\n    Long-term Debt = 10% Debentures = ₹4,00,000\n    Shareholders’ Funds = ₹6,00,000 + ₹2,00,000 = ₹8,00,000\n    Debt-Equity Ratio = 4,00,000 / 8,00,000 = 0.5 : 1.\n\n(b) Inventory Turnover Ratio = Cost of Revenue from Operations / Average Inventory\n    Let Cost = 100, GP = 25, Sales = 125.\n    Cost of RFO = 12,00,000 × (100/125) = ₹9,60,000\n    Average Inventory = (1,40,000 + 1,80,000)/2 = ₹1,60,000\n    ITR = 9,60,000 / 1,60,000 = 6 times.`,
      markingPoints: [
        '2 marks for Debt-Equity Ratio (0.5 : 1).',
        '2 marks for Inventory Turnover Ratio (6 times).',
      ],
    },
    orChoice: {
      prompt:
        'From Current Assets ₹4,50,000, Inventories ₹90,000, Prepaid Expenses ₹10,000 and Working Capital ₹2,50,000, calculate Current Ratio and Quick Ratio.',
      solution: `Current Liabilities = Current Assets − Working Capital = ₹4,50,000 − ₹2,50,000 = ₹2,00,000.\nCurrent Ratio = 4,50,000 / 2,00,000 = 2.25 : 1.\nQuick Assets = 4,50,000 − 90,000 − 10,000 = ₹3,50,000.\nQuick Ratio = 3,50,000 / 2,00,000 = 1.75 : 1.`,
      markingPoints: ['2 marks for Current Ratio; 2 marks for Quick Ratio.'],
    },
  };

  const np = 150000 + (paperIdx % 4) * 50000;
  const dep = 40000;
  const npbt = np + 50000 + 50000; // + Proposed Dividend paid 50k + Tax Provision made 50k
  const opBeforeWC = npbt + dep + 8000;
  const cfOp = opBeforeWC - 20000 + 15000 - 35000;
  const cfInv = -200000 + 32000;
  const cfFin = 100000 - 40000 - 50000;

  const q34: PoolQuestion = {
    chapter: 'Cash Flow Statement',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `Prepare Cash Flow Statement (AS-3 Revised) from the following summary for the year ended 31st March:\n• Surplus (Balance in Statement of P&L): Opening ₹1,00,000; Closing ₹${(100000 + np).toLocaleString('en-IN')}\n• Proposed Dividend (Previous Year, paid during current year): ₹50,000\n• Equity Share Capital increased by ₹1,00,000; 10% Debentures redeemed: ₹40,000\n• Plant & Machinery: Opening ₹3,00,000; Closing ₹4,20,000 (Depreciation charged during year ₹40,000; a machine with book value ₹40,000 was sold for ₹32,000)\n• Trade Receivables increased by ₹20,000; Trade Payables increased by ₹15,000\n• Provision for Tax: Opening ₹30,000; Closing ₹45,000 (Tax paid during year ₹35,000).`,
      contextBox:
        'Note: Show Working Notes clearly for Net Profit Before Tax & Extraordinary Items, Provision for Tax Account, and Plant & Machinery Account.',
      solution: `Working Notes:\n1. Provision for Tax made = Closing (₹45,000) + Tax Paid (₹35,000) − Opening (₹30,000) = ₹50,000.\n2. Net Profit Before Tax = Increase in Surplus (₹${np.toLocaleString('en-IN')}) + Proposed Dividend (₹50,000) + Provision for Tax made (₹50,000) = ₹${npbt.toLocaleString('en-IN')}.\n3. Plant & Machinery A/c: Closing (₹4,20,000) + Dep (₹40,000) + Sale (₹32,000) + Loss (₹8,000) − Opening (₹3,00,000) = Purchase ₹2,00,000.\n\nA. Cash Flow from Operating Activities:\n   Net Profit Before Tax = ₹${npbt.toLocaleString('en-IN')}\n   Add: Depreciation ₹40,000 + Loss on Sale ₹8,000\n   Operating Profit before Working Capital changes = ₹${opBeforeWC.toLocaleString('en-IN')}\n   Less: Increase in Trade Receivables (₹20,000)\n   Add: Increase in Trade Payables ₹15,000\n   Less: Income Tax Paid (₹35,000)\n   Net Cash Flow from Operating Activities = ₹${cfOp.toLocaleString('en-IN')}.\n\nB. Cash Flow from Investing Activities:\n   Purchase of Machinery (−₹2,00,000) + Sale of Machinery (+₹32,000) = (−) ₹${Math.abs(cfInv).toLocaleString('en-IN')}.\n\nC. Cash Flow from Financing Activities:\n   Issue of Shares (+₹1,00,000) − Redemption of Debentures (−₹40,000) − Dividend Paid (−₹50,000) = (+) ₹${cfFin.toLocaleString('en-IN')}.\n\nNet Increase/Decrease in Cash & Cash Equivalents = A + B + C = ₹${(cfOp + cfInv + cfFin).toLocaleString('en-IN')}.`,
      markingPoints: [
        '2.5 marks for Operating Activities & Working Notes (NPBT, Provision for Tax).',
        '2 marks for Investing Activities & Plant & Machinery Account.',
        '1.5 marks for Financing Activities & Net Increase/Decrease.',
      ],
    },
  };

  return [q31, q32, q33, q34];
}

export const ACCOUNTANCY_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `acc-paper-${idx + 1}`;
  const partAMcqs = pickFromPool(PART_A_MCQ_POOL, 16, idx, 1);
  const partAShort3 = make3MQuestions(idx);
  const partAShort4 = make4MQuestions(idx);
  const partALong6 = make6MPartAQuestions(idx);
  const partBMcqs = pickFromPool(PART_B_MCQ_POOL, 4, idx, 1);
  const partBSubj = makePartBSubjective(idx);

  const questions = [
    ...partAMcqs.map((q, i) => buildQuestion(paperId, i + 1, 'Part A (1 Mark MCQs)', q)),
    ...partAShort3.map((q, i) => buildQuestion(paperId, 17 + i, 'Part A (3 Marks)', q)),
    ...partAShort4.map((q, i) => buildQuestion(paperId, 21 + i, 'Part A (4 Marks)', q)),
    ...partALong6.map((q, i) => buildQuestion(paperId, 23 + i, 'Part A (6 Marks)', q)),
    ...partBMcqs.map((q, i) => buildQuestion(paperId, 27 + i, 'Part B (1 Mark MCQs)', q)),
    ...partBSubj.map((q, i) => buildQuestion(paperId, 31 + i, 'Part B (Subjective)', q)),
  ];

  return {
    id: paperId,
    subjectId: 'accountancy',
    paperNumber: idx + 1,
    title: `Accountancy — ${meta.titleSuffix}`,
    subtitle: meta.subtitle,
    yearCoverage: meta.yearCoverage,
    difficulty: meta.difficulty,
    maxMarks: 80,
    recommendedMinutes: 180,
    generalInstructions: [
      'This question paper contains 34 questions. All questions are compulsory.',
      'This question paper is divided into two parts: Part A (60 Marks) and Part B (20 Marks).',
      'Questions 1 to 16 and 27 to 30 carry 1 mark each.',
      'Questions 17 to 20, 31 and 32 carry 3 marks each.',
      'Questions 21, 22 and 33 carry 4 marks each.',
      'Questions 23 to 26 and 34 carry 6 marks each.',
      'There is no overall choice; however, internal choices (OR) have been provided in selected questions.',
    ],
    sections: [
      {
        name: 'Part A (1 Mark MCQs)',
        title: 'Part A: Accounting for Partnership Firms & Companies — MCQs (Q1–Q16)',
        instructions: '16 × 1 = 16 Marks',
      },
      {
        name: 'Part A (3 Marks)',
        title: 'Part A: Short Answer Questions I (Q17–Q20)',
        instructions: '4 × 3 = 12 Marks',
      },
      {
        name: 'Part A (4 Marks)',
        title: 'Part A: Short Answer Questions II (Q21–Q22)',
        instructions: '2 × 4 = 8 Marks',
      },
      {
        name: 'Part A (6 Marks)',
        title: 'Part A: Long Answer Questions (Q23–Q26)',
        instructions: '4 × 6 = 24 Marks',
      },
      {
        name: 'Part B (1 Mark MCQs)',
        title: 'Part B: Analysis of Financial Statements — MCQs (Q27–Q30)',
        instructions: '4 × 1 = 4 Marks',
      },
      {
        name: 'Part B (Subjective)',
        title: 'Part B: Financial Statement Analysis, Ratios & Cash Flow (Q31–Q34)',
        instructions: '3 + 3 + 4 + 6 = 16 Marks',
      },
    ],
    questions,
  };
});
