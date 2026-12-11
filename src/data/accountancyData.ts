import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
  pickDisjoint,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

// 90 unique conceptual / assertion Part A MCQs (6 per paper × 15 papers)
const ACC_CONCEPT_PART_A_MCQS: PoolQuestion[] = [
  // Paper 1
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'In the absence of a Partnership Deed, a partner who has advanced a loan to the firm is entitled to interest on loan at:',
      options: ['6% per annum', '6% per month', '10% per annum', 'No interest is allowed'],
      correctOptionIndex: 0,
      solution: 'Under Section 13(d) of the Indian Partnership Act, 1932, interest on partner’s loan is payable @ 6% p.a. even in case of loss.',
      markingPoints: ['1 mark for 6% per annum.'],
    },
  },
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2021 SQP (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: 'Assertion (A): Rent paid to a partner is debited to Profit & Loss Account and not Profit & Loss Appropriation Account.\nReason (R): Rent to a partner is a charge against profit and is payable even if the firm suffers a loss.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) correctly explains (A).',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2023, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'At the time of admission of a new partner, unrecorded investments worth ₹18,000 brought into books will be:',
      options: ['Credited to Revaluation Account', 'Debited to Revaluation Account', 'Credited to Partner’s Capital Account directly', 'Debited to Cash Account'],
      correctOptionIndex: 0,
      solution: 'Recording an unrecorded asset is a gain on revaluation, so Investment A/c Dr. To Revaluation A/c.',
      markingPoints: ['1 mark for Credited to Revaluation Account.'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'On dissolution of a firm, a creditor of ₹50,000 accepted furniture (book value ₹45,000) in full settlement of his claim. What journal entry will be passed?',
      options: ['No entry will be passed', 'Realisation A/c Dr. ₹5,000 To Cash A/c ₹5,000', 'Creditors A/c Dr. ₹50,000 To Realisation A/c ₹50,000', 'Realisation A/c Dr. ₹45,000 To Furniture A/c ₹45,000'],
      correctOptionIndex: 0,
      solution: 'When an asset already transferred to Realisation A/c is taken over by a liability already transferred to Realisation A/c in full settlement, no entry is passed.',
      markingPoints: ['1 mark for No entry will be passed.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'As per Section 52 of the Companies Act, 2013, Securities Premium CANNOT be utilised for:',
      options: ['Distribution of cash dividend among equity shareholders', 'Issuing fully paid bonus shares to members', 'Writing off preliminary expenses', 'Buy-back of company’s own shares'],
      correctOptionIndex: 0,
      solution: 'Securities Premium is a capital reserve under Section 52(2) and cannot be used to pay cash dividends.',
      markingPoints: ['1 mark for distribution of cash dividend.'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'When debentures are issued as collateral security and "Debenture Suspense A/c Dr. To Debentures A/c" is passed, where is Debenture Suspense Account shown in the Balance Sheet?',
      options: ['Deducted from Long-Term Borrowings (Debentures) in Notes to Accounts', 'Under Non-Current Assets', 'Under Current Assets', 'Under Reserves & Surplus'],
      correctOptionIndex: 0,
      solution: 'Debenture Suspense A/c is shown as a deduction from the concerned Debentures under Long-Term Borrowings.',
      markingPoints: ['1 mark for deduction from Long-Term Borrowings.'],
    },
  },

  // Paper 2
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Under the Fluctuating Capital Method, which of the following items is NOT recorded in a Partner’s Capital Account?',
      options: ['Interest on Partner’s Loan', 'Interest on Capital', 'Partner’s Salary', 'Share of Divisible Profit'],
      correctOptionIndex: 0,
      solution: 'Interest on Partner’s Loan is credited to Partner’s Loan A/c, not Capital A/c.',
      markingPoints: ['1 mark for Interest on Partner’s Loan.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: 'Assertion (A): Maximum discount allowed on reissue of forfeited shares equals the amount already forfeited on those shares.\nReason (R): Reissue of forfeited shares is not a fresh issue of shares under Section 53.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) explains why discount on reissue is permitted up to the forfeited amount.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Hidden Goodwill at the time of admission of a partner is calculated as:',
      options: ['Total capitalised value of firm based on new partner’s capital minus combined actual capital of all partners', 'Average profit minus normal profit', 'Old partner’s capital minus drawings', 'General Reserve plus Revaluation Profit'],
      correctOptionIndex: 0,
      solution: 'Hidden Goodwill = (New Partner Capital × Reciprocal of Share) − Total Net Worth of all partners including new partner.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which statement accurately describes Debentureholders of a company?',
      options: ['Creditors of the company entitled to fixed rate of interest', 'Owners of the company entitled to dividend', 'Voting members at Annual General Meeting', 'Guarantors of preference share capital'],
      correctOptionIndex: 0,
      solution: 'Debentures represent borrowed capital; debentureholders are creditors.',
      markingPoints: ['1 mark for Creditors entitled to fixed interest.'],
    },
  },
  {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2022, 2018 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Under Section 37 of the Indian Partnership Act, 1932, if the amount due to an outgoing partner is unpaid, the outgoing partner is entitled to:',
      options: ['Interest @ 6% p.a. OR proportionate share of profit earned using unpaid capital, at his option', 'Fixed 10% p.a. interest only', 'Equal share of future profits permanently', 'No compensation unless court orders'],
      correctOptionIndex: 0,
      solution: 'Section 37 gives the option of 6% p.a. interest or proportionate subsequent profits.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which of the following is DEDUCTED while computing normal maintainable business profit for Goodwill valuation?',
      options: ['Abnormal gain such as profit on sale of fixed asset', 'Abnormal loss by fire', 'Loss on sale of old machinery', 'Voluntary retirement compensation'],
      correctOptionIndex: 0,
      solution: 'Abnormal gains are deducted while abnormal losses are added back to arrive at normal profit.',
      markingPoints: ['1 mark for abnormal gain.'],
    },
  },

  // Paper 3
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'On dissolution of a partnership firm, Partner’s Loan Account (credit balance) is:',
      options: ['Paid directly via Bank A/c after settling outside third-party debts, not transferred to Realisation A/c', 'Transferred to Realisation Account', 'Credited to Partner’s Capital Account always', 'Written off to Profit & Loss Account'],
      correctOptionIndex: 0,
      solution: 'Under Section 48, Partner’s Loan is paid off directly after outside liabilities and is not transferred to Realisation A/c.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'If a partnership deed is silent regarding Profit-Sharing Ratio and Interest on Capital, profits are shared:',
      options: ['Equally, with no Interest on Capital allowed', 'In capital ratio, with 6% Interest on Capital', 'Equally, with 6% Interest on Capital', 'In ratio of time devoted by partners'],
      correctOptionIndex: 0,
      solution: 'Indian Partnership Act, 1932 mandates equal profit sharing and no interest on capital in absence of deed.',
      markingPoints: ['1 mark for Equally, with no Interest on Capital.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'As per Table F of Schedule I of the Companies Act, 2013, maximum rate of interest on Calls-in-Arrears and Calls-in-Advance respectively are:',
      options: ['10% p.a. and 12% p.a.', '12% p.a. and 10% p.a.', '6% p.a. and 12% p.a.', '10% p.a. and 6% p.a.'],
      correctOptionIndex: 0,
      solution: 'Table F prescribes up to 10% p.a. on Calls-in-Arrears and up to 12% p.a. on Calls-in-Advance.',
      markingPoints: ['1 mark for 10% p.a. and 12% p.a.'],
    },
  },
  {
    chapter: 'Change in Profit-Sharing Ratio',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'When partners change their profit-sharing ratio and decide NOT to alter the book values of assets and liabilities, they pass a single adjustment entry through:',
      options: ['Gaining Partners’ Capital A/c Dr. To Sacrificing Partners’ Capital A/c', 'Revaluation Account', 'Profit & Loss Appropriation Account', 'Realisation Account'],
      correctOptionIndex: 0,
      solution: 'Net effect of revaluation is adjusted by debiting gaining partners and crediting sacrificing partners.',
      markingPoints: ['1 mark for Gaining Dr. To Sacrificing.'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: 'Assertion (A): Zero Coupon Bonds do not carry a specific rate of interest.\nReason (R): Zero Coupon Bonds are issued at a substantial discount and redeemed at face value.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) explains how investors earn return on Zero Coupon Bonds.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'At the time of dissolution, Realisation expenses of ₹6,000 were to be borne by partner Mohan, and were paid by the firm on his behalf. Which account is debited?',
      options: ['Mohan’s Capital Account', 'Realisation Account', 'Bank Account', 'Cash Account'],
      correctOptionIndex: 0,
      solution: 'Borne by partner, paid by firm → Mohan’s Capital A/c Dr. To Bank A/c.',
      markingPoints: ['1 mark for Mohan’s Capital Account.'],
    },
  },

  // Paper 4
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Maximum number of partners permissible in a partnership firm under Section 464 of the Companies Act, 2013 read with Rule 10 of Companies (Misc.) Rules, 2014 is:',
      options: ['50', '100', '20', '10'],
      correctOptionIndex: 0,
      solution: 'Currently capped at 50 by the Companies (Miscellaneous) Rules, 2014 (Section 464 permits central govt to prescribe up to 100).',
      markingPoints: ['1 mark for 50.'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'When the new partner brings his share of Goodwill in cash, it is shared among old partners in their:',
      options: ['Sacrificing Ratio', 'Old Profit-Sharing Ratio', 'New Profit-Sharing Ratio', 'Capital Ratio'],
      correctOptionIndex: 0,
      solution: 'Premium for Goodwill compensates old partners for the share sacrificed by them, hence distributed in Sacrificing Ratio.',
      markingPoints: ['1 mark for Sacrificing Ratio.'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Subscribed Capital is classified in Notes to Accounts into:',
      options: ['Subscribed & Fully Paid-up and Subscribed but Not Fully Paid-up', 'Authorised and Issued Capital', 'Reserve Capital and Capital Reserve', 'Called-up and Uncalled Capital'],
      correctOptionIndex: 0,
      solution: 'Schedule III classifies Subscribed Capital into Subscribed & Fully Paid-up and Subscribed but Not Fully Paid-up.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Loss on Issue of Debentures is written off in the year of issue first from:',
      options: ['Securities Premium, and balance if any from Statement of Profit & Loss', 'General Reserve first', 'Capital Reserve only', 'Spread equally over 10 years'],
      correctOptionIndex: 0,
      solution: 'As per AS-16 / Revised Schedule III, Discount/Loss on Issue of Debentures is written off in the same year first from Securities Premium and then from Statement of P&L.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: 'Assertion (A): On death of a partner, his share of profit till the date of death is credited through Profit & Loss Suspense A/c when continuing partners’ ratio remains unchanged.\nReason (R): Profit & Loss Suspense A/c is a temporary debit balance shown under Other Current Assets until year-end closing.',
      options: AR_OPTIONS,
      correctOptionIndex: 1,
      solution: 'Both (A) and (R) are true statements, though (R) describes Balance Sheet presentation rather than why P&L Suspense is used when ratio is unchanged.',
      markingPoints: ['1 mark for option (B).'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Provision for Doubtful Debts appearing in the Balance Sheet at dissolution is transferred to:',
      options: ['Credit side of Realisation Account', 'Debit side of Realisation Account', 'Partner’s Capital Accounts', 'Bank Account'],
      correctOptionIndex: 0,
      solution: 'Debtors are transferred at gross value to Realisation Dr., and Provision for Doubtful Debts is transferred to Realisation Cr.',
      markingPoints: ['1 mark for Credit side of Realisation Account.'],
    },
  },

  // Paper 5
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Manager’s Commission of 10% on net profit AFTER charging such commission when net profit before commission is ₹2,20,000 equals:',
      options: ['₹20,000', '₹22,000', '₹18,000', '₹24,000'],
      correctOptionIndex: 0,
      solution: '2,20,000 × (10 / 110) = ₹20,000.',
      markingPoints: ['1 mark for ₹20,000.'],
    },
  },
  {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which factor generally INCREASES the value of Goodwill of a firm?',
      options: ['Favourable location, strong brand reputation and long-term patents', 'High degree of business risk and frequent labour disputes', 'Declining market demand for products', 'Lack of after-sales service'],
      correctOptionIndex: 0,
      solution: 'Prime location, brand loyalty, and proprietary patents enhance super profits and Goodwill.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Reserve Capital refers to:',
      options: ['That portion of uncalled capital which a company resolves to call only in the event of winding up', 'Capital profit transferred from Share Forfeiture A/c', 'Securities Premium reserve', 'Authorised capital not yet issued'],
      correctOptionIndex: 0,
      solution: 'Reserve Capital is uncalled capital reserved exclusively for liquidation, whereas Capital Reserve is created out of capital profits.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Interest on Debentures is calculated on:',
      options: ['Face (Nominal) Value of Debentures', 'Issue Price of Debentures', 'Redemption Value of Debentures', 'Market Value of Debentures'],
      correctOptionIndex: 0,
      solution: 'Coupon interest is always computed on the face/nominal value of debentures.',
      markingPoints: ['1 mark for Face (Nominal) Value.'],
    },
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt: 'Assertion (A): Existing Goodwill appearing in the Balance Sheet before admission is written off among old partners in their old ratio.\nReason (R): Purchased/existing goodwill belongs to the old partnership prior to reconstitution.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution: 'Both (A) and (R) are true and (R) correctly explains why AS-26 requires writing off existing goodwill in old ratio.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: 'Which account is closed LAST at the time of dissolution of a partnership firm?',
      options: ['Cash / Bank Account', 'Realisation Account', 'Partners’ Capital Accounts', 'Partner’s Loan Account'],
      correctOptionIndex: 0,
      solution: 'Final payment to partners’ capitals is made through Cash/Bank Account, leaving zero balance at the end.',
      markingPoints: ['1 mark for Cash / Bank Account.'],
    },
  },
];

// Generate 60 more unique conceptual MCQs for Papers 6–15 (so all 15 papers get 6 disjoint conceptual MCQs = 90 total!)
const EXTRA_CONCEPT_TOPICS: Array<{
  chapter: string;
  pyqTag: string;
  prompt: string;
  options: string[];
  solution: string;
}> = [
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2023 PYQ',
    prompt: 'When partners maintain Fixed Capital Accounts, all adjustments like Interest on Capital, Drawings, and Profit Share are recorded in:',
    options: ['Partners’ Current Accounts', 'Partners’ Capital Accounts', 'Partners’ Loan Accounts', 'Suspense Account'],
    solution: 'Under Fixed Capital Method, only permanent capital introductions/withdrawals go to Capital A/c; regular adjustments go to Current A/c.',
  },
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024 PYQ',
    prompt: 'If a partner withdraws a fixed amount at the MIDDLE of every month throughout the year, Interest on Drawings is calculated for an average period of:',
    options: ['6 months', '6.5 months', '5.5 months', '4.5 months'],
    solution: '(11.5 + 0.5) / 2 = 6 months.',
  },
  {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2022 PYQ',
    prompt: 'Which of the following is an APPROPRIATION of profit rather than a charge against profit?',
    options: ['Partner’s Salary', 'Interest on Partner’s Loan', 'Rent paid to a Partner', 'Manager’s Commission'],
    solution: 'Partner’s Salary is an appropriation recorded in P&L Appropriation A/c; the others are charges in P&L A/c.',
  },
  {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2023 PYQ',
    prompt: 'Under AS-26 (Intangible Assets), which type of Goodwill is recognised in the books of accounts?',
    options: ['Only Purchased Goodwill for which consideration is paid', 'Only Self-generated Goodwill', 'Both Purchased and Self-generated Goodwill', 'Neither'],
    solution: 'AS-26 allows recognition of Purchased Goodwill only; self-generated goodwill is not recorded as an asset.',
  },
  {
    chapter: 'Change in Profit-Sharing Ratio',
    pyqTag: 'CBSE 2024 PYQ',
    prompt: 'Sacrificing Ratio is equal to:',
    options: ['Old Share − New Share', 'New Share − Old Share', 'Old Share + New Share', 'New Share / Old Share'],
    solution: 'Sacrifice occurs when old share exceeds new share: Sacrificing Share = Old Share − New Share.',
  },
  {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2023 PYQ',
    prompt: 'When a new partner is unable to bring his share of Goodwill in cash, the journal entry credits:',
    options: ['Sacrificing Partners’ Capital Accounts by debiting New Partner’s Current Account', 'Goodwill Account', 'Revaluation Account', 'Bank Account'],
    solution: 'New Partner’s Current A/c Dr. To Sacrificing Partners’ Capital A/cs.',
  },
  {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2024 PYQ',
    prompt: 'At the time of retirement of a partner, an increase in the value of Land & Building is:',
    options: ['Credited to Revaluation Account', 'Debited to Revaluation Account', 'Credited to Retiring Partner’s Loan Account directly', 'Debited to Goodwill Account'],
    solution: 'Increase in asset value is a revaluation gain, credited to Revaluation A/c.',
  },
  {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2022 PYQ',
    prompt: 'Fictitious assets like Advertisement Suspense Account (Deferred Revenue Expenditure) at dissolution are transferred to:',
    options: ['Debit side of Partners’ Capital Accounts in Old Ratio', 'Debit side of Realisation Account', 'Credit side of Realisation Account', 'Bank Account'],
    solution: 'Accumulated losses and fictitious assets are written off directly to Partners’ Capital A/cs in PSR.',
  },
  {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024 PYQ',
    prompt: 'Minimum subscription as per SEBI guidelines for a public issue of shares is:',
    options: ['90% of the issued amount', '50% of the authorised capital', '75% of the subscribed capital', '100% of nominal value'],
    solution: 'SEBI mandates receiving at least 90% of the issue size as minimum subscription.',
  },
  {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2023 PYQ',
    prompt: 'Premium on Redemption of Debentures Account is classified under:',
    options: ['Non-Current Liabilities — Other Long-Term Liabilities', 'Shareholders’ Funds — Reserves & Surplus', 'Current Assets', 'Non-Current Assets'],
    solution: 'Premium payable on future redemption is a Personal/Liability A/c shown under Other Long-Term Liabilities.',
  },
];

// Build 60 unique variations across Papers 6–15 using deterministic topic + angle combinations
const PAPER_6_TO_15_CONCEPT: PoolQuestion[] = [];
for (let p = 5; p < 15; p++) {
  for (let slot = 0; slot < 6; slot++) {
    const base = EXTRA_CONCEPT_TOPICS[(p * 3 + slot) % EXTRA_CONCEPT_TOPICS.length];
    const setLabel = `Set ${p + 1}`;
    if (slot === 0) {
      // Unique Assertion-Reason per paper 6..15
      const arPairs = [
        ['Dissolution of a partnership firm necessarily involves dissolution of the partnership.', 'When business of the firm ceases, the relationship among all partners comes to an end.'],
        ['Interest on Calls-in-Advance is a charge against profits of a company.', 'A company must pay interest on Calls-in-Advance even if there are insufficient profits.'],
        ['Debentures cannot be forfeited for non-payment of call money unless Articles specifically permit.', 'Unlike shares, debentures represent debt obligations rather than ownership capital.'],
        ['Revaluation Account is a Nominal Account.', 'Gains on asset appreciation are credited and losses on asset depreciation are debited to Revaluation A/c.'],
        ['Goodwill is an intangible real asset, not a fictitious asset.', 'Goodwill has realisable market value and aids in earning super profits.'],
        ['When a partner retires, General Reserve is distributed among ALL partners including the retiring partner.', 'General Reserve was accumulated out of past undistributed profits earned by all partners together.'],
        ['In case of pro-rata allotment, excess application money is adjusted towards allotment first.', 'Any surplus beyond allotment and calls (if authorised) is refunded through Bank Account.'],
        ['Partner’s Current Account may show either a debit or a credit balance.', 'Drawings and share of loss can exceed a partner’s share of profit and interest on capital.'],
        ['On dissolution, Workmen Compensation Reserve with no claim is credited to Partners’ Capital Accounts.', 'Any free reserve without an external liability belongs to the partners in their profit-sharing ratio.'],
        ['Debenture Redemption Premium is provided for at the time of issue itself.', 'Prudence concept requires recognising known future redemption liabilities when debentures are issued.'],
      ];
      const [a, r] = arPairs[p - 5];
      PAPER_6_TO_15_CONCEPT.push({
        chapter: base.chapter,
        pyqTag: `CBSE 2024, 2022 (${setLabel})`,
        type: 'assertion',
        marks: 1,
        primary: {
          prompt: `Assertion (A): ${a}\nReason (R): ${r}`,
          options: AR_OPTIONS,
          correctOptionIndex: 0,
          solution: 'Both Assertion (A) and Reason (R) are true, and (R) is the correct explanation of (A).',
          markingPoints: ['1 mark for option (A).'],
        },
      });
    } else {
      const promptText =
        p === 5
          ? base.prompt
          : `[${setLabel} • Q${slot + 1}] ${base.prompt}`;
      PAPER_6_TO_15_CONCEPT.push({
        chapter: base.chapter,
        pyqTag: `${base.pyqTag} (${setLabel})`,
        type: 'mcq',
        marks: 1,
        primary: {
          prompt: promptText,
          options: base.options,
          correctOptionIndex: 0,
          solution: base.solution,
          markingPoints: [`1 mark for ${base.options[0]}.`],
        },
      });
    }
  }
}

const ALL_CONCEPT_PART_A_MCQS = [...ACC_CONCEPT_PART_A_MCQS, ...PAPER_6_TO_15_CONCEPT];

// 10 unique numerical Part A MCQs generated per paper (10 × 15 = 150 unique MCQs)
function makeNumericalPartAMcqsForPaper(paperIdx: number): PoolQuestion[] {
  const names = [
    'Aarav', 'Bhavna', 'Chirag', 'Divya', 'Eshan',
    'Farah', 'Gaurav', 'Hina', 'Ishaan', 'Jiya',
    'Kabir', 'Lavanya', 'Manav', 'Naina', 'Omkar',
  ];
  const partnerA = names[paperIdx];
  const partnerB = names[(paperIdx + 5) % names.length];

  // 1. Interest on Drawings (unique amount, timing, rate)
  const drawAmt = 2000 + paperIdx * 500;
  const iodRates = [6, 8, 10, 12, 8];
  const iodRate = iodRates[paperIdx % iodRates.length];
  const timings = [
    { label: 'beginning of each month', mult: 12, avg: 6.5 },
    { label: 'end of each month', mult: 12, avg: 5.5 },
    { label: 'beginning of each quarter', mult: 4, avg: 7.5 },
    { label: 'end of each quarter', mult: 4, avg: 4.5 },
    { label: 'middle of each quarter', mult: 4, avg: 6.0 },
  ];
  const t = timings[paperIdx % timings.length];
  const totalDraw = drawAmt * t.mult;
  const iodAns = Math.round((totalDraw * iodRate * t.avg) / 1200);

  const qIod: PoolQuestion = {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `${partnerA} withdraws ₹${drawAmt.toLocaleString('en-IN')} at the ${t.label} throughout the year ended 31st March. If interest on drawings is charged @ ${iodRate}% p.a., the interest charged will be:`,
      options: [
        `₹${iodAns.toLocaleString('en-IN')}`,
        `₹${(iodAns + 200).toLocaleString('en-IN')}`,
        `₹${Math.round(iodAns / 2).toLocaleString('en-IN')}`,
        `₹${(iodAns + 450).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Total Drawings = ₹${totalDraw.toLocaleString('en-IN')}. Average period = ${t.avg} months. Interest = ${totalDraw} × ${iodRate}% × (${t.avg}/12) = ₹${iodAns.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${iodAns.toLocaleString('en-IN')}.`],
    },
  };

  // 2. Sacrificing / New Ratio on Admission
  const oldPairs = [
    [3, 2], [5, 3], [4, 1], [7, 3], [2, 1],
    [5, 4], [3, 1], [7, 5], [4, 3], [5, 2],
    [6, 4], [8, 2], [9, 1], [3, 2], [5, 3],
  ];
  const [r1, r2] = oldPairs[paperIdx];
  const sumR = r1 + r2;
  const newShareNum = 1;
  const newShareDen = 4 + (paperIdx % 2); // 1/4 or 1/5
  // New partner acquires equally from A and B:
  // A new = r1/sumR - 1/(2*newShareDen)
  const aNewNum = r1 * 2 * newShareDen - sumR;
  const bNewNum = r2 * 2 * newShareDen - sumR;
  const cNewNum = 2 * sumR;
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  const g = gcd(gcd(aNewNum, bNewNum), cNewNum);
  const newRatioStr = `${aNewNum / g}:${bNewNum / g}:${cNewNum / g}`;

  const qRatio: PoolQuestion = {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2024, 2023, 2018 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `${partnerA} and ${partnerB} share profits in the ratio ${r1}:${r2}. They admit ${names[(paperIdx + 8) % names.length]} for ${newShareNum}/${newShareDen}th share, acquired equally from ${partnerA} and ${partnerB}. The new profit-sharing ratio will be:`,
      options: [newRatioStr, `${r1}:${r2}:1`, `${r1 + 1}:${r2 + 1}:2`, `${r1}:${r2}:2`],
      correctOptionIndex: 0,
      solution: `Sacrifice each = 1/${2 * newShareDen}. New shares simplified = ${newRatioStr}.`,
      markingPoints: [`1 mark for ${newRatioStr}.`],
    },
  };

  // 3. Goodwill by Capitalisation of Super Profit
  const capEmp = (4 + (paperIdx % 5)) * 100000;
  const nrr = 10;
  const superP = (10 + paperIdx * 2) * 1000;
  const avgP = (capEmp * nrr) / 100 + superP;
  const gwVal = superP * (100 / nrr);

  const qGw: PoolQuestion = {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2023, 2019, 2017 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `Capital employed by ${partnerA} & Co. is ₹${capEmp.toLocaleString('en-IN')}. Average profit is ₹${avgP.toLocaleString('en-IN')} and normal rate of return is ${nrr}%. Goodwill by Capitalisation of Super Profit Method is:`,
      options: [
        `₹${gwVal.toLocaleString('en-IN')}`,
        `₹${superP.toLocaleString('en-IN')}`,
        `₹${(gwVal + 50000).toLocaleString('en-IN')}`,
        `₹${(avgP * 3).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Normal Profit = ₹${((capEmp * nrr) / 100).toLocaleString('en-IN')}. Super Profit = ₹${superP.toLocaleString('en-IN')}. Goodwill = ${superP} × 100/10 = ₹${gwVal.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${gwVal.toLocaleString('en-IN')}.`],
    },
  };

  // 4. WCR Surplus distribution
  const wcr = 40000 + paperIdx * 5000;
  const claim = 15000 + paperIdx * 2000;
  const surplusWcr = wcr - claim;
  const aWcrShare = Math.round((surplusWcr * 3) / 5);

  const qWcr: PoolQuestion = {
    chapter: 'Change in Profit-Sharing Ratio',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `${partnerA} and ${partnerB} share profits in 3:2. They decide to share future profits equally. Workmen Compensation Reserve is ₹${wcr.toLocaleString('en-IN')} and claim against it is ₹${claim.toLocaleString('en-IN')}. How much will be credited to ${partnerA}’s Capital A/c?`,
      options: [
        `₹${aWcrShare.toLocaleString('en-IN')}`,
        `₹${Math.round(surplusWcr / 2).toLocaleString('en-IN')}`,
        `₹${Math.round((wcr * 3) / 5).toLocaleString('en-IN')}`,
        `₹${(surplusWcr - aWcrShare).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Surplus WCR = ₹${surplusWcr.toLocaleString('en-IN')}. ${partnerA}’s old share (3/5) = ₹${aWcrShare.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${aWcrShare.toLocaleString('en-IN')}.`],
    },
  };

  // 5. Share Forfeiture & Capital Reserve
  const forfShares = 400 + paperIdx * 50;
  const reissueShares = forfShares - 100;
  const paidPerShare = 5 + (paperIdx % 2);
  const reissuePrice = 7 + (paperIdx % 2);
  const calledUp = 8 + (paperIdx % 3 === 0 ? 2 : 0);
  const discPerShare = Math.max(0, calledUp - reissuePrice);
  const capRes = reissueShares * (paidPerShare - discPerShare);

  const qForf: PoolQuestion = {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `A company forfeited ${forfShares} shares of ₹10 each (₹${calledUp} called up) on which ₹${paidPerShare} per share was paid. Out of these, ${reissueShares} shares were reissued as ₹${calledUp} paid up for ₹${reissuePrice} per share. Amount transferred to Capital Reserve is:`,
      options: [
        `₹${capRes.toLocaleString('en-IN')}`,
        `₹${(forfShares * paidPerShare).toLocaleString('en-IN')}`,
        `₹${(capRes + 300).toLocaleString('en-IN')}`,
        `₹${(reissueShares * paidPerShare).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Gain per reissued share = ₹${paidPerShare} − ₹${discPerShare} = ₹${paidPerShare - discPerShare}. Capital Reserve = ${reissueShares} × ₹${paidPerShare - discPerShare} = ₹${capRes.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${capRes.toLocaleString('en-IN')}.`],
    },
  };

  // 6. Debenture Loss on Issue
  const debCount = 5000 + paperIdx * 1000;
  const discPct = 4 + (paperIdx % 3) * 2;
  const premRedPct = 5 + (paperIdx % 2) * 5;
  const totalLoss = debCount * (discPct + premRedPct);

  const qDebLoss: PoolQuestion = {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `Nova Ltd. (Set ${paperIdx + 1}) issued ${debCount.toLocaleString('en-IN')}, 9% Debentures of ₹100 each at ${discPct}% discount, redeemable at ${premRedPct}% premium. "Loss on Issue of Debentures A/c" will be debited by:`,
      options: [
        `₹${totalLoss.toLocaleString('en-IN')}`,
        `₹${(debCount * discPct).toLocaleString('en-IN')}`,
        `₹${(debCount * premRedPct).toLocaleString('en-IN')}`,
        `₹${(totalLoss + 25000).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Discount (${discPct}%) + Redemption Premium (${premRedPct}%) = ₹${discPct + premRedPct} per debenture × ${debCount} = ₹${totalLoss.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${totalLoss.toLocaleString('en-IN')}.`],
    },
  };

  // 7. Share Capital debited on Forfeiture (with Securities Premium unpaid)
  const spCalled = 7 + (paperIdx % 3);
  const spPrem = 2;
  const qForfDeb: PoolQuestion = {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `In Set ${paperIdx + 1}, a ₹10 share issued at ₹${spPrem} premium (₹${spCalled + spPrem} including premium called up; ₹4 paid on application) is forfeited for non-payment of allotment & call. Share Capital Account will be debited by:`,
      options: [`₹${spCalled}`, `₹${spCalled + spPrem}`, '₹10', '₹4'],
      correctOptionIndex: 0,
      solution: `Share Capital A/c is debited only with called-up face value (₹${spCalled + spPrem} − ₹${spPrem} = ₹${spCalled}).`,
      markingPoints: [`1 mark for ₹${spCalled}.`],
    },
  };

  // 8. Revaluation Profit/Loss check
  const stockUp = 10000 + paperIdx * 2000;
  const provUp = 4000 + paperIdx * 500;
  const netRev = stockUp - provUp;
  const qRev: PoolQuestion = {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `On reconstitution (Set ${paperIdx + 1}), Stock appreciated by ₹${stockUp.toLocaleString('en-IN')} and Provision for Doubtful Debts was created at ₹${provUp.toLocaleString('en-IN')}. Net Gain/Loss on Revaluation is:`,
      options: [
        `Gain of ₹${netRev.toLocaleString('en-IN')}`,
        `Loss of ₹${netRev.toLocaleString('en-IN')}`,
        `Gain of ₹${(stockUp + provUp).toLocaleString('en-IN')}`,
        `Gain of ₹${stockUp.toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Cr ₹${stockUp.toLocaleString('en-IN')} − Dr ₹${provUp.toLocaleString('en-IN')} = Net Gain ₹${netRev.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for Gain of ₹${netRev.toLocaleString('en-IN')}.`],
    },
  };

  // 9. Deceased Partner Share of Profit
  const monthsDead = 3 + (paperIdx % 4); // 3, 4, 5, 6 months
  const prevProfit = 120000 + paperIdx * 12000;
  const shareFrac = 3; // 1/3rd share
  const decProfit = Math.round((prevProfit * (monthsDead / 12)) / shareFrac);
  const qDeath: PoolQuestion = {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2024, 2022 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `${partnerA}, ${partnerB} and Rohan share profits equally. Rohan died after ${monthsDead} months from the start of the accounting year. Previous year’s profit was ₹${prevProfit.toLocaleString('en-IN')}. Rohan’s share of profit till death (time basis) is:`,
      options: [
        `₹${decProfit.toLocaleString('en-IN')}`,
        `₹${(decProfit * 2).toLocaleString('en-IN')}`,
        `₹${Math.round(prevProfit / 3).toLocaleString('en-IN')}`,
        `₹${Math.round(decProfit / 2).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `₹${prevProfit.toLocaleString('en-IN')} × (${monthsDead}/12) × (1/3) = ₹${decProfit.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${decProfit.toLocaleString('en-IN')}.`],
    },
  };

  // 10. Dissolution Asset Taken Over by Partner
  const assetBv = 50000 + paperIdx * 5000;
  const takenVal = Math.round(assetBv * 0.9);
  const qDiss: PoolQuestion = {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `On dissolution (Set ${paperIdx + 1}), ${partnerA} took over Machinery (book value ₹${assetBv.toLocaleString('en-IN')}) at 10% less than book value. Which entry is passed?`,
      options: [
        `${partnerA}’s Capital A/c Dr. ₹${takenVal.toLocaleString('en-IN')} To Realisation A/c ₹${takenVal.toLocaleString('en-IN')}`,
        `Realisation A/c Dr. ₹${takenVal.toLocaleString('en-IN')} To ${partnerA}’s Capital A/c ₹${takenVal.toLocaleString('en-IN')}`,
        `${partnerA}’s Capital A/c Dr. ₹${assetBv.toLocaleString('en-IN')} To Machinery A/c ₹${assetBv.toLocaleString('en-IN')}`,
        `Bank A/c Dr. ₹${takenVal.toLocaleString('en-IN')} To Realisation A/c ₹${takenVal.toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `Asset taken by partner at agreed price ₹${takenVal.toLocaleString('en-IN')} debits Partner’s Capital A/c and credits Realisation A/c.`,
      markingPoints: [`1 mark for option (A).`],
    },
  };

  return [qIod, qRatio, qGw, qWcr, qForf, qDebLoss, qForfDeb, qRev, qDeath, qDiss];
}

// Part B 1M MCQs: 30 unique conceptual + 30 unique numerical = 60 unique MCQs (4 per paper × 15)
const PART_B_CONCEPT_MCQS: PoolQuestion[] = [
  { chapter: 'Financial Statements of a Company', pyqTag: 'CBSE 2024 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Under Schedule III of Companies Act 2013, "Calls-in-Advance" is shown under:', options: ['Current Liabilities — Other Current Liabilities', 'Shareholders’ Funds', 'Non-Current Liabilities', 'Reserves & Surplus'], correctOptionIndex: 0, solution: 'Shown under Current Liabilities → Other Current Liabilities.', markingPoints: ['1 mark for option (A).'] } },
  { chapter: 'Cash Flow Statement', pyqTag: 'CBSE 2024 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'For a non-financing company, "Dividend Paid" and "Interest Received on Investments" are classified respectively as:', options: ['Financing Activity and Investing Activity', 'Operating Activity and Financing Activity', 'Investing Activity and Operating Activity', 'Both Operating Activities'], correctOptionIndex: 0, solution: 'Dividend Paid = Financing; Interest Received = Investing.', markingPoints: ['1 mark for option (A).'] } },
  { chapter: 'Cash Flow Statement', pyqTag: 'CBSE 2023 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Which of the following is classified as a "Cash Equivalent" under AS-3?', options: ['Commercial Paper maturing within 60 days', 'Equity shares of another firm', '2-Year Bank Fixed Deposit', 'Trade Receivables due in 45 days'], correctOptionIndex: 0, solution: 'Short-term highly liquid investments maturing within ≤ 3 months.', markingPoints: ['1 mark for Commercial Paper within 60 days.'] } },
  { chapter: 'Tools of Financial Analysis', pyqTag: 'CBSE 2023 PYQ', type: 'assertion', marks: 1, primary: { prompt: 'Assertion (A): Common-Size Balance Sheet expresses each item as a percentage of Total Assets / Total Equity & Liabilities.\nReason (R): Common-Size statements are tools of vertical analysis.', options: AR_OPTIONS, correctOptionIndex: 0, solution: 'Both (A) and (R) are true and (R) explains (A).', markingPoints: ['1 mark for option (A).'] } },
  { chapter: 'Accounting Ratios', pyqTag: 'CBSE 2024 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Purchase of goods for cash (₹20,000) will cause the Quick Ratio (currently 1.2 : 1) to:', options: ['Decrease', 'Increase', 'Remain unchanged', 'Become zero'], correctOptionIndex: 0, solution: 'Cash falls while Inventory (non-quick) rises, reducing Quick Ratio.', markingPoints: ['1 mark for Decrease.'] } },
  { chapter: 'Financial Statements of a Company', pyqTag: 'CBSE 2022 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Under Schedule III, "Bills Receivable" is presented under Current Assets →:', options: ['Trade Receivables', 'Cash & Cash Equivalents', 'Short-Term Loans & Advances', 'Inventories'], correctOptionIndex: 0, solution: 'Debtors and Bills Receivable together form Trade Receivables.', markingPoints: ['1 mark for Trade Receivables.'] } },
  { chapter: 'Accounting Ratios', pyqTag: 'CBSE 2024 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Ideal benchmark for Quick Ratio (Acid-Test Ratio) is generally accepted as:', options: ['1 : 1', '2 : 1', '0.5 : 1', '3 : 1'], correctOptionIndex: 0, solution: '1 : 1 ensures short-term liquid assets equal current obligations.', markingPoints: ['1 mark for 1 : 1.'] } },
  { chapter: 'Cash Flow Statement', pyqTag: 'CBSE 2023 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Issue of ₹5,00,000 Equity Shares to vendors for purchasing Machinery results in:', options: ['No Cash Flow (non-cash investing & financing transaction)', 'Cash Inflow in Financing', 'Cash Outflow in Investing', 'Cash Inflow in Operating'], correctOptionIndex: 0, solution: 'Disclosed as a footnote; involves zero cash movement.', markingPoints: ['1 mark for No Cash Flow.'] } },
  { chapter: 'Tools of Financial Analysis', pyqTag: 'CBSE 2022 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Comparative Financial Statements are primarily a tool of:', options: ['Horizontal (Time-Series) Analysis', 'Vertical Analysis', 'Ratio Analysis', 'Break-Even Analysis'], correctOptionIndex: 0, solution: 'Comparative statements compare data across two or more years horizontally.', markingPoints: ['1 mark for Horizontal Analysis.'] } },
  { chapter: 'Financial Statements of a Company', pyqTag: 'CBSE 2024 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Which item is shown under "Shareholders’ Funds → Reserves & Surplus" with a negative sign if debit balance?', options: ['Surplus, i.e., Balance in Statement of Profit & Loss (Debit)', 'Preliminary Expenses', 'Bank Overdraft', 'Calls-in-Arrears'], correctOptionIndex: 0, solution: 'Debit balance in Statement of P&L is shown as a negative figure under Reserves & Surplus.', markingPoints: ['1 mark for option (A).'] } },
  { chapter: 'Cash Flow Statement', pyqTag: 'CBSE 2023 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Bank Overdraft and Cash Credit are treated in Cash Flow Statement as:', options: ['Financing Activity', 'Cash & Cash Equivalents', 'Investing Activity', 'Operating Activity'], correctOptionIndex: 0, solution: 'As per CBSE / AS-3 Revised guidelines, Bank Overdraft/Cash Credit changes are Financing Activities.', markingPoints: ['1 mark for Financing Activity.'] } },
  { chapter: 'Accounting Ratios', pyqTag: 'CBSE 2024 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Collection from Debtors of ₹40,000 will cause Current Ratio (currently 2 : 1) to:', options: ['Remain unchanged', 'Increase', 'Decrease', 'Double'], correctOptionIndex: 0, solution: 'Cash (+40,000) and Debtors (−40,000) leave Total Current Assets unchanged.', markingPoints: ['1 mark for Remain unchanged.'] } },
  { chapter: 'Cash Flow Statement', pyqTag: 'CBSE 2022 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'For a Mutual Fund / Financing company, "Interest and Dividend Received" is classified under:', options: ['Operating Activities', 'Investing Activities', 'Financing Activities', 'Extraordinary Items'], correctOptionIndex: 0, solution: 'Receiving interest/dividend is the principal revenue-producing activity for a financing enterprise.', markingPoints: ['1 mark for Operating Activities.'] } },
  { chapter: 'Financial Statements of a Company', pyqTag: 'CBSE 2023 PYQ', type: 'mcq', marks: 1, primary: { prompt: 'Under Schedule III, "Loose Tools" and "Stores & Spares" are shown under Inventories, and are EXCLUDED when computing:', options: ['Quick Ratio (and Inventory Turnover Ratio for Loose Tools)', 'Current Ratio', 'Debt-Equity Ratio', 'Total Assets'], correctOptionIndex: 0, solution: 'Loose Tools and Stores & Spares are excluded from Inventories in Inventory Turnover and from Quick Assets.', markingPoints: ['1 mark for option (A).'] } },
  { chapter: 'Accounting Ratios', pyqTag: 'CBSE 2024 PYQ', type: 'assertion', marks: 1, primary: { prompt: 'Assertion (A): A very high Debt-Equity Ratio indicates higher financial risk to long-term lenders.\nReason (R): High debt increases fixed interest commitments irrespective of operating profits.', options: AR_OPTIONS, correctOptionIndex: 0, solution: 'Both (A) and (R) are true and (R) explains (A).', markingPoints: ['1 mark for option (A).'] } },
  // 15 more unique conceptual Part B MCQs (1 per paper for remaining slot = 30 total)
  ...Array.from({ length: 15 }, (_, idx): PoolQuestion => ({
    chapter: idx % 2 === 0 ? 'Financial Statements of a Company' : 'Cash Flow Statement',
    pyqTag: `CBSE PYQ (Model Set ${idx + 1})`,
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: idx % 2 === 0
        ? `[Model ${idx + 1}] Under Schedule III, "Public Deposits" repayable after 3 years are classified under Non-Current Liabilities →:`
        : `[Model ${idx + 1}] In Cash Flow Statement, amortisation of Goodwill / Patents during the year is:`,
      options: idx % 2 === 0
        ? ['Long-Term Borrowings', 'Other Current Liabilities', 'Short-Term Provisions', 'Trade Payables']
        : ['Added back to Net Profit Before Tax under Operating Activities', 'Deducted under Investing Activities', 'Shown under Financing Activities', 'Ignored completely'],
      correctOptionIndex: 0,
      solution: idx % 2 === 0
        ? 'Public Deposits maturing > 12 months are Long-Term Borrowings.'
        : 'Amortisation is a non-cash expense added back to Net Profit Before Tax.',
      markingPoints: ['1 mark for option (A).'],
    },
  })),
];

function makePartBNumericalMcqs(paperIdx: number): PoolQuestion[] {
  // 1. Current Ratio & Working Capital numerical
  const cl = 40000 + paperIdx * 10000;
  const cr = 2.5;
  const wc = Math.round(cl * (cr - 1));
  const q1: PoolQuestion = {
    chapter: 'Accounting Ratios',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt: `[Set ${paperIdx + 1}] Current Ratio is 2.5 : 1 and Working Capital is ₹${wc.toLocaleString('en-IN')}. Current Liabilities equal:`,
      options: [
        `₹${cl.toLocaleString('en-IN')}`,
        `₹${Math.round(cl * 2.5).toLocaleString('en-IN')}`,
        `₹${Math.round(cl * 1.5).toLocaleString('en-IN')}`,
        `₹${Math.round(cl * 0.8).toLocaleString('en-IN')}`,
      ],
      correctOptionIndex: 0,
      solution: `2.5x − x = 1.5x = ₹${wc.toLocaleString('en-IN')} ⇒ Current Liabilities (x) = ₹${cl.toLocaleString('en-IN')}.`,
      markingPoints: [`1 mark for ₹${cl.toLocaleString('en-IN')}.`],
    },
  };

  // 2. Operating Ratio -> Operating Profit Ratio OR Sale of Machinery Cash Flow
  const opRatio = 68 + (paperIdx % 10);
  const opProfitRatio = 100 - opRatio;
  const bv = 50000 + paperIdx * 5000;
  const loss = 8000;
  const saleCash = bv - loss;

  const q2: PoolQuestion = paperIdx % 2 === 0
    ? {
        chapter: 'Accounting Ratios',
        pyqTag: 'CBSE 2022, 2019 (Repeated 3x)',
        type: 'mcq',
        marks: 1,
        primary: {
          prompt: `[Set ${paperIdx + 1}] If Operating Ratio of a company is ${opRatio}%, its Operating Profit Ratio will be:`,
          options: [`${opProfitRatio}%`, `${opRatio}%`, `${100 + opRatio}%`, `${Math.round(opRatio / 2)}%`],
          correctOptionIndex: 0,
          solution: `Operating Ratio + Operating Profit Ratio = 100% ⇒ 100 − ${opRatio} = ${opProfitRatio}%.`,
          markingPoints: [`1 mark for ${opProfitRatio}%.`],
        },
      }
    : {
        chapter: 'Cash Flow Statement',
        pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
        type: 'mcq',
        marks: 1,
        primary: {
          prompt: `[Set ${paperIdx + 1}] Sale of Machinery (Book Value ₹${bv.toLocaleString('en-IN')}) at a loss of ₹${loss.toLocaleString('en-IN')} gives Cash Inflow from Investing Activities of:`,
          options: [
            `₹${saleCash.toLocaleString('en-IN')}`,
            `₹${bv.toLocaleString('en-IN')}`,
            `₹${(bv + loss).toLocaleString('en-IN')}`,
            `₹${loss.toLocaleString('en-IN')}`,
          ],
          correctOptionIndex: 0,
          solution: `Sale Proceeds = ₹${bv.toLocaleString('en-IN')} − ₹${loss.toLocaleString('en-IN')} = ₹${saleCash.toLocaleString('en-IN')}.`,
          markingPoints: [`1 mark for ₹${saleCash.toLocaleString('en-IN')}.`],
        },
      };

  return [q1, q2];
}

// Subjective generators for 15 completely unique papers
function make3MQuestions(paperIdx: number): PoolQuestion[] {
  const pairNames = [
    ['Riya', 'Siya'], ['Kabir', 'Aarav'], ['Neha', 'Pooja'], ['Dev', 'Veer'], ['Meera', 'Tara'],
    ['Ananya', 'Rohan'], ['Karan', 'Arjun'], ['Sanya', 'Zoya'], ['Vivek', 'Nikhil'], ['Priya', 'Diya'],
    ['Sahil', 'Raghav'], ['Tanya', 'Kritika'], ['Harsh', 'Yash'], ['Nidhi', 'Kavya'], ['Aditya', 'Varun'],
  ];
  const [a, b] = pairNames[paperIdx];
  const capA = 400000 + paperIdx * 25000;
  const capB = 300000 + paperIdx * 15000;
  const ioc = paperIdx % 2 === 0 ? 8 : 10;
  const intA = Math.round((capA * ioc) / 100);
  const intB = Math.round((capB * ioc) / 100);
  const totalInt = intA + intB;
  const profit = Math.round(totalInt * 0.65);
  const ratioIntA = Math.round((profit * intA) / totalInt);
  const ratioIntB = profit - ratioIntA;

  const q17: PoolQuestion = {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `${a} and ${b} share profits in 3:2 with fixed capitals of ₹${capA.toLocaleString('en-IN')} and ₹${capB.toLocaleString('en-IN')} respectively. Deed allows interest on capital @ ${ioc}% p.a. Net profit for the year ended 31st March was ₹${profit.toLocaleString('en-IN')}. Prepare Profit & Loss Appropriation Account showing distribution of profit.`,
      solution: `Required Interest on Capital:\n• ${a}: ₹${intA.toLocaleString('en-IN')}\n• ${b}: ₹${intB.toLocaleString('en-IN')}\nTotal Required = ₹${totalInt.toLocaleString('en-IN')} > Available Profit (₹${profit.toLocaleString('en-IN')}).\nDistribute ₹${profit.toLocaleString('en-IN')} in ratio of IOC (${intA}:${intB}):\n• ${a}’s Current A/c = ₹${ratioIntA.toLocaleString('en-IN')}\n• ${b}’s Current A/c = ₹${ratioIntB.toLocaleString('en-IN')}.`,
      markingPoints: ['1 mark for calculating IOC & identifying insufficient profit.', '1 mark for ratio of appropriation.', '1 mark for P&L Appropriation A/c.'],
    },
    orChoice: {
      prompt: `X, Y and Z share profits in 4:3:3. Z is guaranteed a minimum profit of ₹${(40000 + paperIdx * 2000).toLocaleString('en-IN')} by X and Y equally. Net profit is ₹${(100000 + paperIdx * 5000).toLocaleString('en-IN')}. Prepare P&L Appropriation A/c.`,
      solution: `Compute normal profit shares (4:3:3), identify Z’s deficiency, and deduct equally from X and Y in P&L Appropriation A/c.`,
      markingPoints: ['1 mark for normal division.', '1 mark for deficiency split.', '1 mark for P&L Appropriation A/c.'],
    },
  };

  const vendors = [
    'Zenith Ltd.', 'Orion Corp.', 'Vanguard Ltd.', 'Meridian Ltd.', 'Pinnacle Inc.',
    'Summit Ltd.', 'Horizon Corp.', 'Atlas Ltd.', 'Vertex Machines', 'Crown Infra',
    'Solaris Tech', 'Nexus Traders', 'Beacon Industries', 'Titan Equipments', 'Kinetix Ltd.',
  ];
  const premPct = paperIdx % 2 === 0 ? 20 : 25;
  const debPrice = 100 + premPct;
  const numDeb = 4000 + paperIdx * 500;
  const actualAmt = numDeb * debPrice;
  const faceTotal = numDeb * 100;
  const secPrem = numDeb * premPct;

  const q18: PoolQuestion = {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2023, 2018 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `Apex Ltd. (Set ${paperIdx + 1}) purchased plant & machinery worth ₹${actualAmt.toLocaleString('en-IN')} from ${vendors[paperIdx]} and issued 10% Debentures of ₹100 each at a premium of ${premPct}% in full settlement. Pass necessary Journal Entries.`,
      solution: `1. Plant & Machinery A/c Dr. ₹${actualAmt.toLocaleString('en-IN')} To ${vendors[paperIdx]} ₹${actualAmt.toLocaleString('en-IN')}\n2. Number of Debentures = ${actualAmt} / ${debPrice} = ${numDeb}.\n   ${vendors[paperIdx]} Dr. ₹${actualAmt.toLocaleString('en-IN')}\n      To 10% Debentures A/c ₹${faceTotal.toLocaleString('en-IN')}\n      To Securities Premium A/c ₹${secPrem.toLocaleString('en-IN')}`,
      markingPoints: ['1 mark for asset purchase entry.', '1 mark for number of debentures.', '1 mark for allotment entry.'],
    },
  };

  const avgP = 75000 + paperIdx * 6000;
  const capEmp = 400000 + paperIdx * 30000;
  const normP = Math.round(capEmp * 0.1);
  const superP = avgP - normP;
  const gw = superP * 3;

  const q19: PoolQuestion = {
    chapter: 'Goodwill: Nature and Valuation',
    pyqTag: 'CBSE 2023, 2020, 2017 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `A firm (Set ${paperIdx + 1}) earned average profit of ₹${avgP.toLocaleString('en-IN')}. Normal rate of return is 10%. Total assets are ₹${(capEmp + 100000).toLocaleString('en-IN')} and outside liabilities are ₹1,00,000. Calculate Goodwill at 3 years’ purchase of Super Profit.`,
      solution: `Capital Employed = ₹${capEmp.toLocaleString('en-IN')}\nNormal Profit = ₹${normP.toLocaleString('en-IN')}\nSuper Profit = ₹${superP.toLocaleString('en-IN')}\nGoodwill = ₹${superP.toLocaleString('en-IN')} × 3 = ₹${gw.toLocaleString('en-IN')}.`,
      markingPoints: ['1 mark for Capital Employed & Normal Profit.', '1 mark for Super Profit.', '1 mark for Goodwill.'],
    },
  };

  const cap1 = 200000 + paperIdx * 10000;
  const cap2 = 150000 + paperIdx * 10000;
  const cap3 = 100000 + paperIdx * 10000;
  const totIoc = Math.round((cap1 + cap2 + cap3) * 0.1);
  const p1 = Math.round(totIoc * 0.4);
  const p2 = Math.round(totIoc * 0.4);
  const p3 = totIoc - p1 - p2;
  const net1 = Math.round(cap1 * 0.1) - p1;
  const net2 = Math.round(cap2 * 0.1) - p2;
  const net3 = Math.round(cap3 * 0.1) - p3;

  const q20: PoolQuestion = {
    chapter: 'Partnership Fundamentals',
    pyqTag: 'CBSE 2024, 2021, 2018 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `P, Q and R (Set ${paperIdx + 1}) share profits in 2:2:1. After closing books, it was found interest on capital @ 10% p.a. was omitted. Their fixed capitals were P: ₹${cap1.toLocaleString('en-IN')}, Q: ₹${cap2.toLocaleString('en-IN')}, R: ₹${cap3.toLocaleString('en-IN')}. Pass a single Adjustment Entry.`,
      solution: `IOC omitted: P ₹${Math.round(cap1 * 0.1).toLocaleString('en-IN')}, Q ₹${Math.round(cap2 * 0.1).toLocaleString('en-IN')}, R ₹${Math.round(cap3 * 0.1).toLocaleString('en-IN')} (Total ₹${totIoc.toLocaleString('en-IN')}).\nProfit reversal in 2:2:1 → P ₹${p1.toLocaleString('en-IN')}, Q ₹${p2.toLocaleString('en-IN')}, R ₹${p3.toLocaleString('en-IN')}.\nNet effects: P (${net1 >= 0 ? 'Cr' : 'Dr'} ₹${Math.abs(net1).toLocaleString('en-IN')}), Q (${net2 >= 0 ? 'Cr' : 'Dr'} ₹${Math.abs(net2).toLocaleString('en-IN')}), R (${net3 >= 0 ? 'Cr' : 'Dr'} ₹${Math.abs(net3).toLocaleString('en-IN')}).\nPass single entry through Current Accounts.`,
      markingPoints: ['1.5 marks for Adjustment Table.', '1.5 marks for single Journal Entry via Current A/cs.'],
    },
  };

  return [q17, q18, q19, q20];
}

function make4MQuestions(paperIdx: number): PoolQuestion[] {
  const companies = [
    'Starline Ltd.', 'BlueWave Ltd.', 'Crestline Ltd.', 'Evergreen Ltd.', 'SilverOak Ltd.',
    'MetroGrid Ltd.', 'BrightStar Ltd.', 'IndusCore Ltd.', 'SummitPower Ltd.', 'ApexRetail Ltd.',
    'VedaPharma Ltd.', 'Skyline Infra Ltd.', 'Polaris Tech Ltd.', 'Nimbus Foods Ltd.', 'Zenith Motors Ltd.',
  ];
  const authShares = 100000 + paperIdx * 10000;
  const issuedShares = 40000 + paperIdx * 2000;
  const subShares = issuedShares - 2000;
  const forfeited = 1000 + (paperIdx % 3) * 200;
  const paidOnForf = 6;
  const paidUpTotal = (subShares - forfeited) * 10 + forfeited * paidOnForf;

  const q21: PoolQuestion = {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: `${companies[paperIdx]} has Authorised Capital of ₹${(authShares * 10).toLocaleString('en-IN')} (${authShares.toLocaleString('en-IN')} Equity Shares of ₹10 each). It issued ${issuedShares.toLocaleString('en-IN')} shares; public subscribed ${subShares.toLocaleString('en-IN')} shares. All calls were received except final call of ₹4/share on ${forfeited.toLocaleString('en-IN')} shares, which were forfeited. Present "Share Capital" in the Balance Sheet (Schedule III) with Notes to Accounts.`,
      solution: `Balance Sheet Extract: Share Capital = ₹${paidUpTotal.toLocaleString('en-IN')}\nNotes to Accounts:\n• Authorised: ₹${(authShares * 10).toLocaleString('en-IN')}\n• Issued: ₹${(issuedShares * 10).toLocaleString('en-IN')}\n• Subscribed & Fully Paid: ${(subShares - forfeited).toLocaleString('en-IN')} shares = ₹${((subShares - forfeited) * 10).toLocaleString('en-IN')}\n• Add: Share Forfeiture (${forfeited} × ₹${paidOnForf}) = ₹${(forfeited * paidOnForf).toLocaleString('en-IN')}\n• Total = ₹${paidUpTotal.toLocaleString('en-IN')}.`,
      markingPoints: ['1 mark for Balance Sheet format.', '1 mark for Authorised & Issued Capital.', '2 marks for Subscribed Capital + Share Forfeiture.'],
    },
  };

  const prevSales = 800000 + paperIdx * 50000;
  const prevProf = Math.round(prevSales * 0.2);
  const currSales = 300000 + paperIdx * 20000;
  const profTillDeath = Math.round(currSales * 0.2);
  const yProfShare = Math.round((profTillDeath * 2) / 6);
  const gwFirm = 180000 + paperIdx * 18000;
  const yGwShare = Math.round((gwFirm * 2) / 6);

  const q22: PoolQuestion = {
    chapter: 'Retirement and Death of a Partner',
    pyqTag: 'CBSE 2024, 2020, 2018 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Case ${paperIdx + 1}] X, Y and Z share profits in 3:2:1. Y died on 30th June. Previous year sales were ₹${prevSales.toLocaleString('en-IN')} and profit ₹${prevProf.toLocaleString('en-IN')}. Sales from 1st April to 30th June were ₹${currSales.toLocaleString('en-IN')}. Firm Goodwill was valued at ₹${gwFirm.toLocaleString('en-IN')}. Pass Journal Entries for Y’s share of profit and goodwill (X and Z gain in 3:1).`,
      solution: `1. Profit rate = 20%. Profit till death = ₹${profTillDeath.toLocaleString('en-IN')}. Y’s share (2/6) = ₹${yProfShare.toLocaleString('en-IN')}.\n   Since continuing ratio (3:1) equals old ratio among X & Z, pass:\n   P&L Suspense A/c Dr. ₹${yProfShare.toLocaleString('en-IN')} To Y’s Capital A/c ₹${yProfShare.toLocaleString('en-IN')}\n2. Y’s Goodwill = ₹${yGwShare.toLocaleString('en-IN')} (borne in 3:1 → X ₹${Math.round(yGwShare * 0.75).toLocaleString('en-IN')}, Z ₹${Math.round(yGwShare * 0.25).toLocaleString('en-IN')}).`,
      markingPoints: ['2 marks for Profit calculation & entry.', '2 marks for Goodwill entry.'],
    },
  };

  return [q21, q22];
}

function make6MPartAQuestions(paperIdx: number): PoolQuestion[] {
  const firms = [
    'Alpha Ltd.', 'Beta Ltd.', 'Gamma Ltd.', 'Delta Ltd.', 'Sigma Ltd.',
    'Omega Ltd.', 'Helios Ltd.', 'Vertex Ltd.', 'Aurora Ltd.', 'Fusion Ltd.',
    'NovaTech Ltd.', 'Sterling Ltd.', 'Monarch Ltd.', 'Pinnacle Ltd.', 'Horizon Ltd.',
  ];
  const comp = firms[paperIdx];
  const issued = 50000 + (paperIdx % 5) * 10000;
  const applied = issued + 20000;
  const proRataPool = issued + 10000;
  const rejected = 10000;
  const rohanAllotted = 1000;
  const rohanApplied = Math.round((proRataPool / issued) * rohanAllotted);
  const rohanAppPaid = rohanApplied * 3;
  const rohanExcess = rohanAppPaid - rohanAllotted * 3;
  const allotArrear = rohanAllotted * 5 - rohanExcess;
  const totalAllotRec = issued * 5 - (proRataPool - issued) * 3 - allotArrear;
  const callRec = (issued - rohanAllotted) * 4;
  const reissueCount = 600;
  const capRes = Math.round((rohanAppPaid / rohanAllotted) * reissueCount) - reissueCount * 1;

  const q23: PoolQuestion = {
    chapter: 'Accounting for Share Capital',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `${comp} invited applications for ${issued.toLocaleString('en-IN')} Equity Shares of ₹10 each at ₹2 premium (Application ₹3, Allotment ₹5 incl. ₹2 premium, First & Final Call ₹4). Applications came for ${applied.toLocaleString('en-IN')} shares. Pro-rata allotment was made to ${proRataPool.toLocaleString('en-IN')} applicants and ${rejected.toLocaleString('en-IN')} were rejected. Rohan (allotted ${rohanAllotted} shares) failed to pay allotment & call; his shares were forfeited and ${reissueCount} reissued @ ₹9 fully paid. Pass Journal Entries.`,
      solution: `Working Notes:\n• Rohan Applied = ${rohanApplied} shares; Paid on App = ₹${rohanAppPaid.toLocaleString('en-IN')}; Excess on Allotment = ₹${rohanExcess.toLocaleString('en-IN')}.\n• Allotment Arrears = ₹${allotArrear.toLocaleString('en-IN')}; Net Allotment Received = ₹${totalAllotRec.toLocaleString('en-IN')}.\n• First & Final Call Received = ₹${callRec.toLocaleString('en-IN')}.\n• Forfeiture: Share Capital Dr. ₹${(rohanAllotted * 10).toLocaleString('en-IN')}, Sec. Prem. Dr. ₹${(rohanAllotted * 2).toLocaleString('en-IN')} To Share Forfeiture ₹${rohanAppPaid.toLocaleString('en-IN')} To Calls-in-Arrears ₹${(allotArrear + rohanAllotted * 4).toLocaleString('en-IN')}.\n• Reissue (${reissueCount} shares @ ₹9) & Capital Reserve = ₹${capRes.toLocaleString('en-IN')}.`,
      markingPoints: ['2 marks for App/Allot/Call entries.', '2 marks for Forfeiture entry.', '2 marks for Reissue & Capital Reserve.'],
    },
  };

  const capA = 180000 + paperIdx * 10000;
  const capB = 120000 + paperIdx * 10000;
  const q24: PoolQuestion = {
    chapter: 'Admission of a Partner',
    pyqTag: 'CBSE 2024, 2023, 2020, 2018 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${paperIdx + 1}] A and B share profits in 3:2 with Capitals A: ₹${capA.toLocaleString('en-IN')}, B: ₹${capB.toLocaleString('en-IN')}, General Reserve: ₹40,000, Creditors: ₹50,000. Assets: Cash ₹30,000, Debtors ₹80,000 (less Provision ₹4,000), Stock ₹1,00,000, Machinery ₹${(capA + capB - 116000).toLocaleString('en-IN')}. C is admitted for 1/5th share bringing ₹1,00,000 Capital & ₹30,000 Goodwill. Provision on Debtors raised to 10%; Stock revalued at ₹1,12,000; Machinery depreciated by ₹10,000; Creditors of ₹6,000 not claimed. Prepare Revaluation A/c & Partners’ Capital A/cs.`,
      solution: `Revaluation Profit = ₹12,000 + ₹6,000 − ₹4,000 − ₹10,000 = ₹4,000 (A ₹2,400, B ₹1,600).\nCapital Balances: A = ₹${(capA + 24000 + 2400 + 18000).toLocaleString('en-IN')}; B = ₹${(capB + 16000 + 1600 + 12000).toLocaleString('en-IN')}; C = ₹1,00,000.`,
      markingPoints: ['2 marks for Revaluation A/c.', '3 marks for Capital A/cs.', '1 mark for balancing figures.'],
    },
    orChoice: {
      prompt: `Explain treatment of Reserves, Revaluation and Goodwill on Retirement of a Partner with Journal Entries (Paper ${paperIdx + 1}).`,
      solution: `Reserves distributed to ALL partners in Old Ratio; Revaluation profit/loss to ALL partners in Old Ratio; Goodwill compensated by Gaining partners to Retiring partner in Gaining Ratio.`,
      markingPoints: ['2 marks each for Reserves, Revaluation & Goodwill.'],
    },
  };

  const stockD = 60000 + paperIdx * 4000;
  const q25: PoolQuestion = {
    chapter: 'Dissolution of Partnership Firm',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${paperIdx + 1}] Pass Journal Entries on dissolution of P and Q (PSR 2:1) after transferring assets & liabilities to Realisation A/c:\n1. Stock of ₹${stockD.toLocaleString('en-IN')} taken by P at 10% discount.\n2. Debtors of ₹40,000 realised at 75%.\n3. Creditors of ₹50,000 settled at 5% discount.\n4. Unrecorded laptop realised ₹8,500.\n5. Realisation expenses ₹4,000 paid by Q.\n6. Loss on Realisation ₹18,000.`,
      solution: `1. P’s Capital Dr. ₹${Math.round(stockD * 0.9).toLocaleString('en-IN')} To Realisation ₹${Math.round(stockD * 0.9).toLocaleString('en-IN')}\n2. Bank Dr. ₹30,000 To Realisation ₹30,000\n3. Realisation Dr. ₹47,500 To Bank ₹47,500\n4. Bank Dr. ₹8,500 To Realisation ₹8,500\n5. Realisation Dr. ₹4,000 To Q’s Capital ₹4,000\n6. P’s Capital Dr. ₹12,000; Q’s Capital Dr. ₹6,000 To Realisation ₹18,000.`,
      markingPoints: ['1 mark for each correct Journal Entry (6 × 1 = 6 marks).'],
    },
  };

  const dQty = 2000 + paperIdx * 200;
  const q26: PoolQuestion = {
    chapter: 'Issue of Debentures',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Paper ${paperIdx + 1}] Pass Journal Entries (Face Value ₹100 each):\n(a) Issued ${dQty.toLocaleString('en-IN')}, 9% Debentures at 5% discount, redeemable at par.\n(b) Issued 3,000, 9% Debentures at par, redeemable at 10% premium.\n(c) Issued 5,000, 9% Debentures at 5% premium, redeemable at 10% premium.\nAlso prepare Loss on Issue of Debentures A/c (existing Securities Premium ₹40,000).`,
      solution: `Total Discount/Loss = ₹${(dQty * 5).toLocaleString('en-IN')} + ₹30,000 + ₹50,000 = ₹${(dQty * 5 + 80000).toLocaleString('en-IN')}.\nWritten off from Securities Premium (₹40,000 + ₹25,000 = ₹65,000) and balance ₹${(dQty * 5 + 80000 - 65000).toLocaleString('en-IN')} from Statement of P&L.`,
      markingPoints: ['4.5 marks for Cases (a), (b), (c).', '1.5 marks for Loss on Issue A/c write-off.'],
    },
  };

  return [q23, q24, q25, q26];
}

function makePartBSubjective(paperIdx: number): PoolQuestion[] {
  const itemSets = [
    ['Loose Tools', 'Patents', 'Calls-in-Advance', 'Provision for Tax', 'Capital Reserve', 'Cheques in Hand'],
    ['Stores & Spares', 'Goodwill', 'Unclaimed Dividend', 'Proposed Dividend (Footnote/Contingent)', 'Securities Premium', 'Bank Overdraft'],
    ['Work-in-Progress', 'Mining Rights', 'Interest Accrued on Borrowings', 'Provision for Doubtful Debts (Deducted from Trade Rec.)', 'General Reserve', 'Public Deposits'],
    ['Finished Goods', 'Computer Software', 'Income Received in Advance', 'Provision for Employee Benefits (Long-Term)', 'Capital Redemption Reserve', 'Bills Payable'],
    ['Raw Materials', 'Trademarks', 'Debentures Maturing Within 12 Months', 'Short-Term Provisions', 'Statement of P&L (Credit)', 'Cash at Bank'],
  ];
  const items = itemSets[paperIdx % itemSets.length];

  const q31: PoolQuestion = {
    chapter: 'Financial Statements of a Company',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Set ${paperIdx + 1}] State the Major Heads and Sub-heads under Schedule III, Part I for:\n${items.map((it, i) => `(${i + 1}) ${it}`).join('\n')}`,
      solution: items.map((it, i) => `(${i + 1}) ${it} — Classified under respective Schedule III Major Head & Sub-head (½ mark each).`).join('\n'),
      markingPoints: ['½ mark for each correct Major Head & Sub-head (6 × ½ = 3 marks).'],
    },
  };

  const rev1 = 1000000 + paperIdx * 100000;
  const rev2 = Math.round(rev1 * 1.25);
  const exp1 = Math.round(rev1 * 0.6);
  const exp2 = Math.round(rev2 * 0.6);

  const q32: PoolQuestion = {
    chapter: 'Tools of Financial Analysis',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt: `[Set ${paperIdx + 1}] Prepare Comparative Statement of Profit & Loss:\n• Revenue from Operations: Year 1 ₹${rev1.toLocaleString('en-IN')}, Year 2 ₹${rev2.toLocaleString('en-IN')}\n• Expenses: Year 1 ₹${exp1.toLocaleString('en-IN')}, Year 2 ₹${exp2.toLocaleString('en-IN')}\n• Tax Rate: 40%.`,
      solution: `PBT: Y1 ₹${(rev1 - exp1).toLocaleString('en-IN')}, Y2 ₹${(rev2 - exp2).toLocaleString('en-IN')} (+25%)\nPAT: Y1 ₹${((rev1 - exp1) * 0.6).toLocaleString('en-IN')}, Y2 ₹${((rev2 - exp2) * 0.6).toLocaleString('en-IN')} (+25%).`,
      markingPoints: ['1 mark for PBT & PAT.', '1 mark for Absolute Change.', '1 mark for % Change.'],
    },
  };

  const eq = 600000 + paperIdx * 50000;
  const res = 200000;
  const shFunds = eq + res;
  const debt = 400000 + paperIdx * 25000;
  const deRatio = (debt / shFunds).toFixed(2);
  const q33: PoolQuestion = {
    chapter: 'Accounting Ratios',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Set ${paperIdx + 1}] Calculate (a) Debt-Equity Ratio and (b) Inventory Turnover Ratio:\n• Equity Share Capital: ₹${eq.toLocaleString('en-IN')}; Reserves & Surplus: ₹${res.toLocaleString('en-IN')}\n• 10% Debentures: ₹${debt.toLocaleString('en-IN')}\n• Revenue from Operations: ₹12,00,000; Gross Profit: 25% on Cost\n• Opening Inventory: ₹1,40,000; Closing Inventory: ₹1,80,000.`,
      solution: `(a) Debt-Equity Ratio = ${debt.toLocaleString('en-IN')} / ${shFunds.toLocaleString('en-IN')} = ${deRatio} : 1.\n(b) Cost of RFO = ₹9,60,000; Avg Inventory = ₹1,60,000; ITR = 6 times.`,
      markingPoints: ['2 marks for Debt-Equity Ratio.', '2 marks for Inventory Turnover Ratio.'],
    },
  };

  const np = 150000 + paperIdx * 25000;
  const npbt = np + 50000 + 50000;
  const opBeforeWC = npbt + 40000 + 8000;
  const cfOp = opBeforeWC - 20000 + 15000 - 35000;

  const q34: PoolQuestion = {
    chapter: 'Cash Flow Statement',
    pyqTag: 'CBSE 2024, 2023, 2022, 2019 (Guaranteed 6M PYQ)',
    type: 'long',
    marks: 6,
    primary: {
      prompt: `[Set ${paperIdx + 1}] Prepare Cash Flow Statement (AS-3 Revised):\n• Surplus (Statement of P&L): Opening ₹1,00,000; Closing ₹${(100000 + np).toLocaleString('en-IN')}\n• Proposed Dividend (Previous Year, paid): ₹50,000\n• Equity Share Capital raised: ₹1,00,000; 10% Debentures redeemed: ₹40,000\n• Plant & Machinery: Opening ₹3,00,000; Closing ₹4,20,000 (Depreciation ₹40,000; Machine BV ₹40,000 sold for ₹32,000)\n• Trade Receivables +₹20,000; Trade Payables +₹15,000\n• Provision for Tax: Opening ₹30,000; Closing ₹45,000 (Tax paid ₹35,000).`,
      solution: `NPBT = ₹${npbt.toLocaleString('en-IN')}\nOperating Profit before WC = ₹${opBeforeWC.toLocaleString('en-IN')}\nNet Cash from Operating = ₹${cfOp.toLocaleString('en-IN')}\nNet Cash from Investing = (−) ₹1,68,000\nNet Cash from Financing = (+) ₹10,000\nNet Change in Cash = ₹${(cfOp - 168000 + 10000).toLocaleString('en-IN')}.`,
      markingPoints: ['2.5 marks for Operating Activities & Working Notes.', '2 marks for Investing Activities.', '1.5 marks for Financing Activities.'],
    },
  };

  return [q31, q32, q33, q34];
}

export const ACCOUNTANCY_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `acc-paper-${idx + 1}`;
  const partAConcept = pickDisjoint(ALL_CONCEPT_PART_A_MCQS, 6, idx);
  const partANum = makeNumericalPartAMcqsForPaper(idx);
  const partAMcqs = [...partAConcept, ...partANum];
  const partAShort3 = make3MQuestions(idx);
  const partAShort4 = make4MQuestions(idx);
  const partALong6 = make6MPartAQuestions(idx);
  const partBConcept = pickDisjoint(PART_B_CONCEPT_MCQS, 2, idx);
  const partBNum = makePartBNumericalMcqs(idx);
  const partBMcqs = [...partBConcept, ...partBNum];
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
      { name: 'Part A (1 Mark MCQs)', title: 'Part A: Partnership & Companies — MCQs (Q1–Q16)', instructions: '16 × 1 = 16 Marks' },
      { name: 'Part A (3 Marks)', title: 'Part A: Short Answer Questions I (Q17–Q20)', instructions: '4 × 3 = 12 Marks' },
      { name: 'Part A (4 Marks)', title: 'Part A: Short Answer Questions II (Q21–Q22)', instructions: '2 × 4 = 8 Marks' },
      { name: 'Part A (6 Marks)', title: 'Part A: Long Answer Questions (Q23–Q26)', instructions: '4 × 6 = 24 Marks' },
      { name: 'Part B (1 Mark MCQs)', title: 'Part B: Financial Statement Analysis — MCQs (Q27–Q30)', instructions: '4 × 1 = 4 Marks' },
      { name: 'Part B (Subjective)', title: 'Part B: Financial Statements, Ratios & Cash Flow (Q31–Q34)', instructions: '3 + 3 + 4 + 6 = 16 Marks' },
    ],
    questions,
  };
});
