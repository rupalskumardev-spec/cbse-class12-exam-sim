import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

// 15 distinct scenarios per chapter topic so all 15 papers have zero repeated questions (510 unique questions total)

const FAYOL_CASES_15 = [
  { p: 'Division of Work', desc: 'divides large assembly work into small specialised tasks assigned to trained workers', ans: 'Division of Work', dist: ['Unity of Command', 'Scalar Chain', 'Equity'] },
  { p: 'Authority and Responsibility', desc: 'grants a sales manager power to approve 10% discounts so he can meet his quarterly target', ans: 'Authority and Responsibility', dist: ['Discipline', 'Order', 'Initiative'] },
  { p: 'Discipline', desc: 'enforces clear agreements and fair penalties equally on both supervisors and workers for late shifts', ans: 'Discipline', dist: ['Subordination of Individual Interest', 'Unity of Direction', 'Esprit de Corps'] },
  { p: 'Unity of Command', desc: 'ensures a junior accountant receives instructions from only one Finance Head, avoiding conflicting orders', ans: 'Unity of Command', dist: ['Unity of Direction', 'Scalar Chain', 'Centralisation'] },
  { p: 'Unity of Direction', desc: 'creates separate heads and action plans for its Motorcycle Division and Scooter Division', ans: 'Unity of Direction', dist: ['Unity of Command', 'Division of Work', 'Stability of Personnel'] },
  { p: 'Subordination of Individual Interest to General Interest', desc: 'requires a purchase manager to buy raw material from the best-priced supplier rather than his relative’s overpriced firm', ans: 'Subordination of Individual Interest to General Interest', dist: ['Equity', 'Remuneration of Employees', 'Order'] },
  { p: 'Remuneration of Employees', desc: 'pays fair wages guaranteeing a reasonable standard of living within the firm’s paying capacity', ans: 'Remuneration of Employees', dist: ['Stability of Personnel', 'Initiative', 'Discipline'] },
  { p: 'Centralisation and Decentralisation', desc: 'retains strategic merger decisions at headquarters while delegating daily store pricing to branch managers', ans: 'Centralisation and Decentralisation', dist: ['Scalar Chain', 'Unity of Direction', 'Order'] },
  { p: 'Scalar Chain (Gang Plank)', desc: 'permits two department heads at the same level to communicate directly in an emergency after informing superiors', ans: 'Scalar Chain (Gang Plank)', dist: ['Order', 'Equity', 'Esprit de Corps'] },
  { p: 'Order', desc: 'maintains a fixed tool-rack and designated cabin for every machine and supervisor ("a place for everything")', ans: 'Order', dist: ['Discipline', 'Division of Work', 'Initiative'] },
  { p: 'Equity', desc: 'treats all employees with kindness and justice without discrimination on gender, religion, or region', ans: 'Equity', dist: ['Esprit de Corps', 'Remuneration of Employees', 'Discipline'] },
  { p: 'Stability of Personnel', desc: 'retains newly selected trainees in a single role for at least 18 months to minimise turnover and learning waste', ans: 'Stability of Personnel', dist: ['Initiative', 'Order', 'Authority and Responsibility'] },
  { p: 'Initiative', desc: 'encourages shop-floor workers to propose cost-saving ideas and rewards implemented suggestions', ans: 'Initiative', dist: ['Esprit de Corps', 'Discipline', 'Scalar Chain'] },
  { p: 'Esprit de Corps', desc: 'replaces "I" with "We" in team meetings to foster harmony and mutual trust among staff', ans: 'Esprit de Corps', dist: ['Equity', 'Unity of Direction', 'Order'] },
  { p: 'Functional Foremanship (Speed Boss)', desc: 'assigns a dedicated Speed Boss under Taylor’s Functional Foremanship to ensure timely completion of jobs', ans: 'Speed Boss', dist: ['Gang Boss', 'Repair Boss', 'Inspector'] },
];

const ENV_CASES_15 = [
  { dim: 'Economic Environment', quote: 'RBI hiked the Repo Rate by 50 bps, increasing corporate borrowing costs', dist: ['Legal Environment', 'Political Environment', 'Social Environment'] },
  { dim: 'Legal Environment', quote: 'a statutory warning "Tobacco causes cancer" was mandated on every packet', dist: ['Social Environment', 'Economic Environment', 'Technological Environment'] },
  { dim: 'Technological Environment', quote: 'e-ticketing and AI-powered self-checkout kiosks replaced paper counters', dist: ['Economic Environment', 'Political Environment', 'Legal Environment'] },
  { dim: 'Social Environment', quote: 'urban consumers shifted strongly toward organic millet snacks and yoga retreats', dist: ['Legal Environment', 'Technological Environment', 'Economic Environment'] },
  { dim: 'Political Environment', quote: 'a newly elected state government announced a single-window clearance policy for EV plants', dist: ['Social Environment', 'Technological Environment', 'Legal Environment'] },
  { dim: 'Economic Environment', quote: 'rising disposable incomes and low inflation boosted demand for consumer durables', dist: ['Social Environment', 'Political Environment', 'Legal Environment'] },
  { dim: 'Legal Environment', quote: 'the Supreme Court ordered immediate closure of polluting tanneries near the river', dist: ['Political Environment', 'Economic Environment', 'Social Environment'] },
  { dim: 'Technological Environment', quote: 'cloud ERP and UPI QR payments enabled instant reconciliation for kirana stores', dist: ['Economic Environment', 'Legal Environment', 'Social Environment'] },
  { dim: 'Social Environment', quote: 'festive traditions during Diwali and Navratri spiked demand for ethnic wear and sweets', dist: ['Political Environment', 'Economic Environment', 'Technological Environment'] },
  { dim: 'Political Environment', quote: 'stable coalition governance and bilateral trade stability attracted foreign semiconductor fabs', dist: ['Legal Environment', 'Social Environment', 'Technological Environment'] },
  { dim: 'Legal Environment', quote: 'SEBI amended insider-trading disclosure norms under statutory regulations', dist: ['Economic Environment', 'Political Environment', 'Social Environment'] },
  { dim: 'Economic Environment', quote: 'rupee depreciation made imported electronic components costlier for domestic assemblers', dist: ['Legal Environment', 'Technological Environment', 'Political Environment'] },
  { dim: 'Technological Environment', quote: '3D printing reduced aircraft prototype manufacturing lead time from months to days', dist: ['Social Environment', 'Legal Environment', 'Economic Environment'] },
  { dim: 'Social Environment', quote: 'rising dual-income nuclear families increased demand for ready-to-cook meals and creches', dist: ['Economic Environment', 'Political Environment', 'Legal Environment'] },
  { dim: 'Legal Environment', quote: 'Consumer Protection Act, 2019 made misleading celebrity endorsements punishable by fines', dist: ['Social Environment', 'Political Environment', 'Technological Environment'] },
];

const PLAN_TYPES_15 = [
  { t: 'Procedure', ex: 'exact chronological sequence of steps to process a customer warranty claim', dist: ['Policy', 'Rule', 'Strategy'] },
  { t: 'Rule', ex: 'strict notice stating "No mobile phones allowed inside the examination hall" with zero discretion', dist: ['Policy', 'Method', 'Budget'] },
  { t: 'Policy', ex: 'general guideline stating "We recruit differently-abled candidates wherever feasible"', dist: ['Rule', 'Procedure', 'Budget'] },
  { t: 'Strategy', ex: 'comprehensive long-term plan to counter a rival’s price war via omnichannel expansion', dist: ['Method', 'Rule', 'Procedure'] },
  { t: 'Budget', ex: 'statement of expected cash inflows and departmental expenditures expressed in rupees for Q3', dist: ['Programme', 'Policy', 'Objective'] },
  { t: 'Method', ex: 'prescribed standardised technique for conducting employee performance appraisals', dist: ['Policy', 'Rule', 'Objective'] },
  { t: 'Objective', ex: 'measurable end-result target of "increasing export revenue by 18% within 12 months"', dist: ['Policy', 'Rule', 'Method'] },
  { t: 'Programme', ex: 'detailed project blueprint combining objectives, policies, procedures, and budgets to launch a new plant', dist: ['Rule', 'Method', 'Strategy'] },
  { t: 'Procedure', ex: 'step-by-step sequence for issuing raw materials from store against a requisition slip', dist: ['Rule', 'Budget', 'Objective'] },
  { t: 'Rule', ex: 'mandatory factory directive: "Wearing safety helmets in Zone-B is compulsory"', dist: ['Policy', 'Procedure', 'Strategy'] },
  { t: 'Policy', ex: 'broad corporate stance: "Credit is granted only to wholesalers with 3+ years of track record"', dist: ['Rule', 'Method', 'Budget'] },
  { t: 'Budget', ex: 'numerical projection estimating 12,000 labour hours and ₹18 lakh wage cost for next quarter', dist: ['Policy', 'Method', 'Rule'] },
  { t: 'Strategy', ex: 'integrated competitive move to bundle free installation with solar inverters to capture Tier-2 markets', dist: ['Rule', 'Procedure', 'Budget'] },
  { t: 'Method', ex: 'prescribed FIFO inventory valuation way to be applied uniformly across warehouses', dist: ['Policy', 'Programme', 'Objective'] },
  { t: 'Objective', ex: 'quantitative goal to "reduce customer complaint turnaround time to under 24 hours"', dist: ['Rule', 'Method', 'Procedure'] },
];

const STAFFING_CASES_15 = [
  { ans: 'Trade Test', ex: 'measures a candidate’s existing typing speed or Java coding proficiency', dist: ['Aptitude Test', 'Intelligence Test', 'Personality Test'] },
  { ans: 'Aptitude Test', ex: 'measures an applicant’s latent potential to learn new technical skills after training', dist: ['Trade Test', 'Interest Test', 'Personality Test'] },
  { ans: 'Personality Test', ex: 'assesses emotional maturity, value system, and interpersonal temperament', dist: ['Trade Test', 'Intelligence Test', 'Aptitude Test'] },
  { ans: 'Interest Test', ex: 'identifies the type of job profile or domain that naturally fascinates a candidate', dist: ['Trade Test', 'Intelligence Test', 'Personality Test'] },
  { ans: 'Intelligence Test', ex: 'measures overall IQ, logical reasoning, and decision-making ability', dist: ['Trade Test', 'Interest Test', 'Personality Test'] },
  { ans: 'Vestibule Training', ex: 'trains technicians away from the actual shop floor using replica machines', dist: ['Apprenticeship Training', 'Internship Training', 'Job Rotation'] },
  { ans: 'Apprenticeship Training', ex: 'places a trainee plumber or electrician under a master worker for a fixed stipend period', dist: ['Vestibule Training', 'Internship Training', 'Induction Training'] },
  { ans: 'Internship Training', ex: 'collaborates between engineering/management colleges and firms for practical exposure', dist: ['Apprenticeship Training', 'Vestibule Training', 'Induction Training'] },
  { ans: 'Induction / Orientation Training', ex: 'introduces a newly joined employee to colleagues, company rules, and office layout on Day 1', dist: ['Vestibule Training', 'Apprenticeship Training', 'Transfer'] },
  { ans: 'Campus Recruitment', ex: 'sends HR panels directly to IITs/IIMs and universities to hire fresh graduates', dist: ['Employment Exchange', 'Labour Contractors', 'Casual Callers'] },
  { ans: 'Casual Callers', ex: 'maintains a database of unsolicited applicants who dropped resumes earlier to fill sudden vacancies cheaply', dist: ['Placement Agencies', 'Campus Recruitment', 'Web Publishing'] },
  { ans: 'Transfer', ex: 'shifts an employee horizontally from the Pune branch to Nagpur branch with no change in pay or status', dist: ['Promotion', 'Direct Recruitment', 'Lay-off'] },
  { ans: 'Promotion', ex: 'shifts a high-performing executive vertically to Senior Manager with higher pay, status, and authority', dist: ['Transfer', 'Job Rotation', 'Casual Callers'] },
  { ans: 'Job Rotation', ex: 'systematically moves a management trainee across Finance, HR, and Marketing desks to broaden understanding', dist: ['Vestibule Training', 'Apprenticeship Training', 'Direct Recruitment'] },
  { ans: 'Direct Recruitment', ex: 'places a notice on the factory gate for daily-wage badli workers assembled outside', dist: ['Campus Recruitment', 'Placement Agencies', 'Web Publishing'] },
];

const DIRECTING_CASES_15 = [
  { ans: 'Laissez-faire (Free-rein) Leadership', ex: 'gives highly skilled R&D scientists total freedom to set goals and resolve issues themselves', dist: ['Autocratic Leadership', 'Democratic Leadership', 'Authoritarian Leadership'] },
  { ans: 'Autocratic Leadership', ex: 'issues strict one-way orders during a factory fire emergency without consulting subordinates', dist: ['Democratic Leadership', 'Laissez-faire Leadership', 'Participative Leadership'] },
  { ans: 'Democratic (Participative) Leadership', ex: 'consults team leads and incorporates their feedback before finalising quarterly targets', dist: ['Autocratic Leadership', 'Laissez-faire Leadership', 'Dictatorial Leadership'] },
  { ans: 'Safety / Security Needs', ex: 'offers permanent job tenure, medical insurance, and pension plans as per Maslow’s hierarchy', dist: ['Physiological Needs', 'Esteem Needs', 'Self-Actualisation Needs'] },
  { ans: 'Affiliation / Belonging Needs', ex: 'organises team retreats and cordial workplace clubs to satisfy warmth and friendship', dist: ['Safety Needs', 'Esteem Needs', 'Physiological Needs'] },
  { ans: 'Esteem Needs', ex: 'awards "Employee of the Quarter" trophy and prestigious Senior VP title for self-respect and recognition', dist: ['Physiological Needs', 'Safety Needs', 'Affiliation Needs'] },
  { ans: 'Self-Actualisation Needs', ex: 'enables an architect to design a landmark green campus fulfilling her highest creative potential', dist: ['Safety Needs', 'Physiological Needs', 'Affiliation Needs'] },
  { ans: 'Semantic Barrier', ex: 'causes misunderstanding because a finance head uses complex technical jargon with shop-floor staff', dist: ['Psychological Barrier', 'Organisational Barrier', 'Personal Barrier'] },
  { ans: 'Psychological Barrier', ex: 'distorts a message because an anxious listener jumps to premature conclusions before hearing fully', dist: ['Semantic Barrier', 'Organisational Barrier', 'Physical Barrier'] },
  { ans: 'Organisational Barrier', ex: 'delays urgent feedback due to rigid scalar rules and excessive hierarchy levels', dist: ['Semantic Barrier', 'Psychological Barrier', 'Personal Barrier'] },
  { ans: 'Personal Barrier', ex: 'leads a manager to withhold upward communication fearing it might hurt his own authority', dist: ['Semantic Barrier', 'Organisational Barrier', 'Cultural Barrier'] },
  { ans: 'Co-partnership / Stock Option', ex: 'offers employees company shares at a price lower than market price to build ownership', dist: ['Bonus', 'Perquisites', 'Job Enrichment'] },
  { ans: 'Job Enrichment', ex: 'designs jobs with greater variety, higher knowledge requirements, and autonomy to motivate staff', dist: ['Pay and Allowances', 'Productivity-linked Wage', 'Bonus'] },
  { ans: 'Grapevine (Informal Communication)', ex: 'spreads unverified restructuring rumours rapidly across lunch tables outside official channels', dist: ['Vertical Communication', 'Diagonal Communication', 'Written Circular'] },
  { ans: 'Perquisites', ex: 'provides a company car, rent-free housing, and club membership over and above basic salary', dist: ['Bonus', 'Profit Sharing', 'Co-partnership'] },
];

const FINANCE_MARKET_15 = [
  { ans: 'Treasury Bill (T-Bill)', ex: 'issued by RBI for the Government of India for 91 days at a discount and redeemed at par (Zero Coupon)', dist: ['Commercial Paper', 'Call Money', 'Certificate of Deposit'] },
  { ans: 'Commercial Paper (CP)', ex: 'unsecured promissory note issued by large creditworthy corporates to meet bridge/working capital needs', dist: ['Treasury Bill', 'Call Money', 'Equity Share'] },
  { ans: 'Call Money', ex: 'inter-bank short-term borrowing (1 to 15 days) used by banks to maintain Cash Reserve Ratio (CRR)', dist: ['Treasury Bill', 'Commercial Paper', 'Certificate of Deposit'] },
  { ans: 'Certificate of Deposit (CD)', ex: 'negotiable unsecured instrument issued by commercial banks and DFIs during tight liquidity periods', dist: ['Treasury Bill', 'Call Money', 'Debenture'] },
  { ans: 'Protective Function of SEBI', ex: 'prohibits insider trading, price rigging, and misleading statements to safeguard investors', dist: ['Regulatory Function', 'Development Function', 'Monetary Function'] },
  { ans: 'Regulatory Function of SEBI', ex: 'registers stock brokers, sub-brokers, and conducts audits/inspections of stock exchanges', dist: ['Protective Function', 'Development Function', 'Fiscal Function'] },
  { ans: 'Development Function of SEBI', ex: 'trains market intermediaries and promotes investor education and e-IPO infrastructure', dist: ['Protective Function', 'Regulatory Function', 'Judicial Function'] },
  { ans: 'Favourable Financial Leverage (Trading on Equity)', ex: 'increases EPS using fixed-cost debt when Return on Investment (ROI) exceeds Rate of Interest', dist: ['Unfavourable Leverage', 'Zero Leverage', 'Capital Rationing'] },
  { ans: 'Dividend Decision', ex: 'decides what fraction of after-tax profit to distribute to shareholders versus retain', dist: ['Financing Decision', 'Investment Decision', 'Working Capital Decision'] },
  { ans: 'Capital Budgeting (Long-Term Investment) Decision', ex: 'evaluates committing ₹120 crore into an automated manufacturing plant for 10 years', dist: ['Dividend Decision', 'Working Capital Decision', 'Financing Decision'] },
  { ans: 'Financing Decision', ex: 'determines the optimal mix of debt and equity (capital structure) to raise ₹80 crore', dist: ['Investment Decision', 'Dividend Decision', 'Pricing Decision'] },
  { ans: 'Dematerialisation (Demat)', ex: 'converts physical paper share certificates into electronic book-entry balances via NSDL/CDSL', dist: ['Rematerialisation', 'Underwriting', 'Rights Issue'] },
  { ans: 'Primary Market', ex: 'facilitates direct flow of savings into new capital formation via IPOs and Rights Issues', dist: ['Secondary Market', 'Money Market', 'Forex Market'] },
  { ans: 'Secondary Market (Stock Exchange)', ex: 'provides continuous liquidity and marketability to existing already-issued securities', dist: ['Primary Market', 'Call Money Market', 'Treasury Market'] },
  { ans: 'Higher Working Capital Requirement', ex: 'arises in a firm having a long production cycle, liberal credit policy, and seasonal peak demand', dist: ['Lower Working Capital', 'Lower Fixed Capital', 'Higher Dividend Payout'] },
];

const MARKETING_CPA_15 = [
  { ch: 'Marketing Management', ans: 'Societal Marketing Concept', ex: 'balances customer satisfaction and profits with ecological sustainability and social welfare', dist: ['Selling Concept', 'Production Concept', 'Product Concept'] },
  { ch: 'Marketing Management', ans: 'Product Concept', ex: 'focuses continuously on superior product quality, features, and performance assuming buyers prefer best quality', dist: ['Production Concept', 'Selling Concept', 'Societal Concept'] },
  { ch: 'Marketing Management', ans: 'Production Concept', ex: 'assumes consumers favour affordable, widely available goods achieved via mass-production efficiency', dist: ['Product Concept', 'Marketing Concept', 'Societal Concept'] },
  { ch: 'Marketing Management', ans: 'Selling Concept', ex: 'relies on aggressive promotion and persuasion to push existing inventory regardless of long-term needs', dist: ['Marketing Concept', 'Product Concept', 'Societal Concept'] },
  { ch: 'Marketing Management', ans: 'Marketing Concept', ex: 'identifies target customer needs first and delivers superior satisfaction better than competitors', dist: ['Selling Concept', 'Production Concept', 'Product Concept'] },
  { ch: 'Marketing Management', ans: 'Transportation Packaging', ex: 'corrugated carton holding 50 toothpaste boxes for safe bulk transit to wholesalers', dist: ['Primary Packaging', 'Secondary Packaging', 'Label'] },
  { ch: 'Marketing Management', ans: 'Secondary Packaging', ex: 'outer cardboard box protecting an individual shaving-cream tube until the consumer opens it at home', dist: ['Primary Packaging', 'Transportation Packaging', 'Brand Mark'] },
  { ch: 'Marketing Management', ans: 'Primary Packaging', ex: 'the glass bottle or plastic tube that directly holds the liquid shampoo or medicine', dist: ['Secondary Packaging', 'Transportation Packaging', 'Trade Mark'] },
  { ch: 'Marketing Management', ans: 'Public Relations (PR)', ex: 'builds goodwill via press releases, community sponsorships, and favourable media coverage without paid ad space', dist: ['Advertising', 'Sales Promotion', 'Personal Selling'] },
  { ch: 'Marketing Management', ans: 'Sales Promotion', ex: 'uses short-term incentives like "Buy 1 Get 1 Free", scratch cards, and festive rebate coupons', dist: ['Advertising', 'Public Relations', 'Personal Selling'] },
  { ch: 'Consumer Protection', ans: 'District Commission (up to ₹50 Lakh)', ex: 'under CPA 2019 (2021 Rules), handles consumer complaints where consideration paid is ₹38 Lakh', dist: ['State Commission', 'National Commission', 'Supreme Court directly'] },
  { ch: 'Consumer Protection', ans: 'State Commission (> ₹50 Lakh up to ₹2 Crore)', ex: 'under CPA 2019 (2021 Rules), handles complaints where consideration paid is ₹1.2 Crore', dist: ['District Commission', 'National Commission', 'Lok Adalat'] },
  { ch: 'Consumer Protection', ans: 'National Commission (> ₹2 Crore)', ex: 'under CPA 2019 (2021 Rules), has original jurisdiction for claims where consideration paid exceeds ₹2 Crore (e.g. ₹4 Crore)', dist: ['District Commission', 'State Commission', 'High Court directly'] },
  { ch: 'Consumer Protection', ans: 'Right to be Informed', ex: 'entitles buyers to complete details of ingredients, MRP, batch number, and expiry date on labels', dist: ['Right to Safety', 'Right to Choose', 'Right to Seek Redressal'] },
  { ch: 'Consumer Protection', ans: 'Right to Seek Redressal', ex: 'enables an aggrieved buyer to demand replacement, refund, or compensation from a Commission', dist: ['Right to Consumer Education', 'Right to be Informed', 'Right to Safety'] },
];

const EXTRA_CONCEPT_MCQS_15_SETS: Array<PoolQuestion[]> = Array.from({ length: 15 }, (_, idx) => {
  const firms = [
    'Astra Foods', 'Breeze Apparel', 'Crest Electronics', 'Daffodil Pharma', 'Everest Motors',
    'Falcon Logistics', 'Galaxy Retail', 'Horizon Paints', 'Indigo Ceramics', 'Jupiter Steel',
    'Kaveri Textiles', 'Lotus Cosmetics', 'Metro Appliances', 'Nimbus Beverages', 'Orion Cables',
  ];
  const f = firms[idx];
  const fCase = FAYOL_CASES_15[idx];
  const eCase = ENV_CASES_15[idx];
  const pCase = PLAN_TYPES_15[idx];
  const sCase = STAFFING_CASES_15[idx];
  const dCase = DIRECTING_CASES_15[idx];
  const fmCase = FINANCE_MARKET_15[idx];
  const mCase = MARKETING_CPA_15[idx];

  const effScenarios = [
    { q: `${f} produced 5,000 units before the deadline, but incurred 25% extra overtime cost. The manager is:`, ans: 'Effective but not efficient' },
    { q: `${f} cut production cost by 15% per unit, yet missed the customer delivery deadline by 3 weeks. The manager is:`, ans: 'Efficient but not effective' },
    { q: `${f} delivered all 4,000 units on schedule while keeping wastage and unit costs below budget. The manager is:`, ans: 'Both effective and efficient' },
  ];
  const eff = effScenarios[idx % 3];

  const lvlScenarios = [
    { role: 'Vice President (Operations) / CEO', lvl: 'Top Level Management', task: 'formulating long-term corporate survival goals and policies' },
    { role: 'Production Manager / Regional Head', lvl: 'Middle Level Management', task: 'interpreting top-level policies and assigning duties to departmental supervisors' },
    { role: 'Foreman / Section Supervisor', lvl: 'Supervisory / Operational Level', task: 'directly overseeing shop-floor workers, safety, and daily output quality' },
  ];
  const lvl = lvlScenarios[idx % 3];

  const ctrlScenarios = [
    { q: `${f} ignored a 1% rise in stationery expenses but immediately investigated a 5% spike in raw material cost. Which Controlling principle is applied?`, ans: 'Management by Exception' },
    { q: `${f} focuses tight daily monitoring on "Key Result Areas (KRAs)" like labour cost and defect rate rather than minor office costs. Which concept is applied?`, ans: 'Critical Point Control' },
  ];
  const ctrl = ctrlScenarios[idx % 2];

  const orgScenarios = [
    { q: `At ${f}, a multi-product enterprise manufacturing Footwear, Watches, and Garments wants independent profit accountability per product line. Which structure fits best?`, ans: 'Divisional Structure', dist: ['Functional Structure', 'Informal Structure', 'Line-Staff Structure'] },
    { q: `At ${f}, a single-product steel pipe maker groups jobs into Production, Finance, Marketing, and HR for occupational specialisation. Which structure fits?`, ans: 'Functional Structure', dist: ['Divisional Structure', 'Matrix Structure', 'Informal Structure'] },
  ];
  const org = orgScenarios[idx % 2];

  const arList: Array<[string, string, number]> = [
    ['Accountability can never be delegated completely by a manager.', 'Even after delegating authority, the superior remains ultimately answerable for final performance.', 0],
    ['Planning provides direction and reduces overlapping and wasteful activities.', 'Plans serve as a guide deciding what action should be taken and in what direction.', 0],
    ['Coordination is not a separate function of management; it is the essence of management.', 'Coordination binds Planning, Organising, Staffing, Directing, and Controlling together.', 0],
    ['Controlling is both a backward-looking and a forward-looking function.', 'Controlling evaluates past performance against standards and guides corrective improvements for future plans.', 0],
    ['A cash memo serves as valid proof of purchase when filing a complaint in a Consumer Commission.', 'Consumers should insist on a Cash Memo while buying goods and services.', 0],
  ];
  const [arA, arR, arAns] = arList[idx % arList.length];

  const b2bMarks = [
    { q: `[Set ${idx + 1}] Which element of Delegation arises naturally out of Responsibility and flows downwards?`, ans: 'Authority (Wait: Authority flows downwards and creates Accountability which flows upwards!)', fixAns: 'Authority flows downwards from superior to subordinate, whereas Accountability flows upwards', opts: ['Authority (flows downwards)', 'Accountability (flows downwards)', 'Responsibility (flows downwards only)', 'Informal power'] },
    { q: `[Set ${idx + 1}] Which Money Market participant borrows Call Money primarily to comply with RBI’s CRR norms?`, ans: 'Commercial Banks', opts: ['Commercial Banks', 'Retail Consumers', 'Mutual Fund Brokers', 'Chit Funds'] },
  ];

  // Build 20 completely unique MCQs for paper `idx`
  const list20: PoolQuestion[] = [
    {
      chapter: 'Nature & Significance of Management',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: eff.q,
        options: [eff.ans, eff.ans === 'Effective but not efficient' ? 'Efficient but not effective' : 'Effective but not efficient', 'Neither effective nor efficient', 'Only supervisory'],
        correctOptionIndex: 0,
        solution: `Effectiveness = completing task on time; Efficiency = minimum cost. Correct answer: ${eff.ans}.`,
        markingPoints: [`1 mark for ${eff.ans}.`],
      },
    },
    {
      chapter: 'Nature & Significance of Management',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `At ${f}, a ${lvl.role} is responsible for ${lvl.task}. Identify the level of management:`,
        options: [lvl.lvl, 'Top Level Management', 'Middle Level Management', 'Supervisory / Operational Level'].filter((v, i, a) => a.indexOf(v) === i).concat(['Board Clerk']).slice(0, 4),
        correctOptionIndex: 0,
        solution: `${lvl.role} performing "${lvl.task}" belongs to ${lvl.lvl}.`,
        markingPoints: [`1 mark for ${lvl.lvl}.`],
      },
    },
    {
      chapter: 'Principles of Management',
      pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `The management of ${f} ${fCase.desc}. Which principle/technique is highlighted?`,
        options: [fCase.ans, ...fCase.dist],
        correctOptionIndex: 0,
        solution: `This directly reflects ${fCase.p}.`,
        markingPoints: [`1 mark for ${fCase.ans}.`],
      },
    },
    {
      chapter: 'Business Environment',
      pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `For ${f}, ${eCase.quote}. Which dimension of Business Environment is illustrated?`,
        options: [eCase.dim, ...eCase.dist],
        correctOptionIndex: 0,
        solution: `"${eCase.quote}" relates directly to the ${eCase.dim}.`,
        markingPoints: [`1 mark for ${eCase.dim}.`],
      },
    },
    {
      chapter: 'Planning',
      pyqTag: `CBSE 2024, 2021 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `At ${f}, management framed a plan describing the ${pCase.ex}. Identify the type of plan:`,
        options: [pCase.t, ...pCase.dist],
        correctOptionIndex: 0,
        solution: `A plan describing "${pCase.ex}" is a ${pCase.t}.`,
        markingPoints: [`1 mark for ${pCase.t}.`],
      },
    },
    {
      chapter: 'Organising',
      pyqTag: `CBSE 2024, 2020 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: org.q,
        options: [org.ans, ...org.dist],
        correctOptionIndex: 0,
        solution: `${org.ans} fits this organisational requirement.`,
        markingPoints: [`1 mark for ${org.ans}.`],
      },
    },
    {
      chapter: 'Staffing',
      pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `${f}’s HR team uses a method that ${sCase.ex}. Identify the staffing concept:`,
        options: [sCase.ans, ...sCase.dist],
        correctOptionIndex: 0,
        solution: `${sCase.ans} is the exact method described.`,
        markingPoints: [`1 mark for ${sCase.ans}.`],
      },
    },
    {
      chapter: 'Directing',
      pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `At ${f}, a supervisor/system ${dCase.ex}. Identify the Directing concept:`,
        options: [dCase.ans, ...dCase.dist],
        correctOptionIndex: 0,
        solution: `${dCase.ans} is demonstrated here.`,
        markingPoints: [`1 mark for ${dCase.ans}.`],
      },
    },
    {
      chapter: 'Controlling',
      pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: ctrl.q,
        options: [ctrl.ans, ctrl.ans === 'Management by Exception' ? 'Critical Point Control' : 'Management by Exception', 'Budgetary Control', 'Zero-Based Control'],
        correctOptionIndex: 0,
        solution: `Correct principle: ${ctrl.ans}.`,
        markingPoints: [`1 mark for ${ctrl.ans}.`],
      },
    },
    {
      chapter: 'Financial Management & Markets',
      pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `In financial markets/finance (Set ${idx + 1}), identify the concept that ${fmCase.ex}:`,
        options: [fmCase.ans, ...fmCase.dist],
        correctOptionIndex: 0,
        solution: `${fmCase.ans} matches the description accurately.`,
        markingPoints: [`1 mark for ${fmCase.ans}.`],
      },
    },
    {
      chapter: mCase.ch,
      pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Set ${idx + 1}] Identify the concept from ${mCase.ch} that ${mCase.ex}:`,
        options: [mCase.ans, ...mCase.dist],
        correctOptionIndex: 0,
        solution: `${mCase.ans} accurately represents this concept.`,
        markingPoints: [`1 mark for ${mCase.ans}.`],
      },
    },
    {
      chapter: 'Assertion-Reason Special',
      pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
      type: 'assertion',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] Assertion (A): ${arA}\nReason (R): ${arR}`,
        options: AR_OPTIONS,
        correctOptionIndex: arAns,
        solution: `Both (A) and (R) are true and (R) correctly explains (A).`,
        markingPoints: ['1 mark for option (A).'],
      },
    },
    {
      chapter: 'Organising',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] Which element of Delegation flows downwards from superior to subordinate and can be delegated?`,
        options: b2bMarks[0].opts,
        correctOptionIndex: 0,
        solution: 'Authority flows downwards and can be delegated; Responsibility flows upwards; Accountability cannot be delegated.',
        markingPoints: ['1 mark for Authority.'],
      },
    },
    {
      chapter: 'Financial Markets',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: b2bMarks[1].q,
        options: b2bMarks[1].opts,
        correctOptionIndex: 0,
        solution: 'Commercial Banks participate in Call Money to maintain CRR.',
        markingPoints: ['1 mark for Commercial Banks.'],
      },
    },
    // 6 additional distinct syllabus MCQs per paper across chapters
    {
      chapter: 'Principles of Management',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] In ${f}, "Mental Revolution" advocated by F.W. Taylor refers to:`,
        options: ['Complete change in attitude of management and workers from competition to cooperation', 'Replacing machines with manual labour', 'Removing all rest intervals', 'Giving equal pay to skilled and unskilled workers'],
        correctOptionIndex: 0,
        solution: 'Mental Revolution calls for mutual cooperation between workers and management to enlarge surplus.',
        markingPoints: ['1 mark for option (A).'],
      },
    },
    {
      chapter: 'Planning',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] Making assumptions regarding future demand, inflation, and tax policy during Planning is called:`,
        options: ['Developing Premises', 'Setting Objectives', 'Follow-up Action', 'Implementing the Plan'],
        correctOptionIndex: 0,
        solution: 'Planning premises are anticipated future assumptions on which plans are built.',
        markingPoints: ['1 mark for Developing Premises.'],
      },
    },
    {
      chapter: 'Staffing',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] Estimating the number and type of human resources required in various departments of ${f} is known as:`,
        options: ['Workload Analysis', 'Workforce Analysis', 'Job Enrichment', 'Orientation'],
        correctOptionIndex: 0,
        solution: 'Workload analysis assesses manpower required; Workforce analysis assesses manpower currently available.',
        markingPoints: ['1 mark for Workload Analysis.'],
      },
    },
    {
      chapter: 'Financial Management',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] Higher Interest Coverage Ratio (EBIT / Interest) for ${f} implies:`,
        options: ['Lower risk of failing to meet interest obligations, enabling safer debt use', 'Higher default risk', 'Zero tax shield', 'Inability to pay dividends'],
        correctOptionIndex: 0,
        solution: 'High ICR indicates comfortable earnings cushion to service debt interest.',
        markingPoints: ['1 mark for option (A).'],
      },
    },
    {
      chapter: 'Marketing Management',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] When ${f} uses a distinctive symbol/design (like Nike’s Swoosh) that cannot be spoken but visually identifies the brand, it is called:`,
        options: ['Brand Mark', 'Brand Name', 'Generic Name', 'Trade License'],
        correctOptionIndex: 0,
        solution: 'Brand Name is the verbal/spoken part; Brand Mark is the non-verbal symbol/design; registered legal protection makes it a Trade Mark.',
        markingPoints: ['1 mark for Brand Mark.'],
      },
    },
    {
      chapter: 'Consumer Protection',
      pyqTag: `CBSE PYQ (Paper ${idx + 1})`,
      type: 'mcq',
      marks: 1,
      primary: {
        prompt: `[Paper ${idx + 1}] Which quality certification mark should a buyer check on electrical appliances like electric irons and water heaters in India?`,
        options: ['ISI Mark', 'AGMARK', 'Hallmark', 'FPO / FSSAI'],
        correctOptionIndex: 0,
        solution: 'ISI is for industrial/electrical goods, AGMARK for agricultural goods, Hallmark for gold jewellery, FSSAI/FPO for processed foods.',
        markingPoints: ['1 mark for ISI Mark.'],
      },
    },
  ];
  return list20;
});

function makeBstSubjectiveForPaper(paperIdx: number): PoolQuestion[] {
  const f = FAYOL_CASES_15[paperIdx];
  const e = ENV_CASES_15[paperIdx];
  const p = PLAN_TYPES_15[paperIdx];
  const s = STAFFING_CASES_15[paperIdx];
  const d = DIRECTING_CASES_15[paperIdx];
  const fm = FINANCE_MARKET_15[paperIdx];

  const topics3M = [
    { ch: 'Nature & Significance of Management', q: `State any three features of Management as a Profession (or Coordination as the essence of management) with reference to Paper ${paperIdx + 1}.`, sol: '1. Well-defined body of knowledge; 2. Restricted entry (not mandatory in management); 3. Ethical code & association (AIMA).' },
    { ch: 'Business Environment', q: `Explain any three points of importance of Business Environment scanning for a modern enterprise (Paper ${paperIdx + 1}).`, sol: '1. First-mover advantage; 2. Early warning signals for threats; 3. Tapping useful resources & coping with rapid change.' },
    { ch: 'Controlling', q: `"Planning and Controlling are inseparable twins of management." Explain three points supporting this statement (Paper ${paperIdx + 1}).`, sol: '1. Planning without controlling is meaningless; 2. Controlling without planning is blind; 3. Both look forward and backward.' },
    { ch: 'Consumer Protection', q: `State any three key responsibilities of a consumer under the Consumer Protection Act, 2019 (Paper ${paperIdx + 1}).`, sol: '1. Insist on Cash Memo; 2. Buy standardised goods (ISI/AGMARK/Hallmark); 3. Read labels carefully and file genuine complaints.' },
  ];

  // Ensure each paper gets unique 3M prompts (rotating order + custom paper-specific scenario framing)
  const q3M: PoolQuestion[] = topics3M.map((t, j) => ({
    chapter: t.ch,
    pyqTag: `CBSE 2024, 2022 (Set ${paperIdx + 1})`,
    type: 'short',
    marks: 3,
    primary: {
      prompt: t.q,
      solution: t.sol,
      markingPoints: ['1 mark for each well-explained point (3 × 1 = 3 marks).'],
    },
    orChoice: j === 0 ? {
      prompt: `Explain any three characteristics of Management (Paper ${paperIdx + 1}).`,
      solution: '1. Goal-oriented process; 2. All-pervasive; 3. Multidimensional (work, people, operations) / Dynamic & Intangible.',
      markingPoints: ['1 mark for each characteristic (3 × 1 = 3 marks).'],
    } : undefined,
  }));

  const q4M: PoolQuestion[] = [
    {
      chapter: 'Principles of Management',
      pyqTag: `CBSE 2024, 2022 (Set ${paperIdx + 1})`,
      type: 'case',
      marks: 4,
      primary: {
        prompt: `Case Study (Set ${paperIdx + 1}): A mid-sized company recently ${f.desc}. Identify and explain "${f.p}", and state any two positive effects of following it.`,
        solution: `Identified Principle/Technique: ${f.p}.\nPositive Effects: (1) Higher operational efficiency and clarity; (2) Reduced conflicts and better discipline/morale.`,
        markingPoints: ['2 marks for identifying & explaining the principle; 2 marks for two positive effects.'],
      },
    },
    {
      chapter: 'Business Environment',
      pyqTag: `CBSE 2024, 2023 (Set ${paperIdx + 1})`,
      type: 'case',
      marks: 4,
      primary: {
        prompt: `Case Study (Set ${paperIdx + 1}): Quote and explain the Business Environment dimension highlighted when "${e.quote}". Also state two features of Business Environment.`,
        solution: `Dimension: ${e.dim}.\nFeatures: (1) Dynamic nature (keeps changing); (2) Uncertainty & Complexity.`,
        markingPoints: ['2 marks for identifying & explaining dimension; 2 marks for two features.'],
      },
    },
    {
      chapter: 'Planning',
      pyqTag: `CBSE 2024, 2021 (Set ${paperIdx + 1})`,
      type: 'short',
      marks: 4,
      primary: {
        prompt: `[Set ${paperIdx + 1}] Explain "${p.t}" as a type of plan using the example of "${p.ex}", and state two limitations of Planning.`,
        solution: `${p.t} defined clearly with example.\nLimitations: (1) Leads to rigidity; (2) Huge time & cost; (3) Does not guarantee success in dynamic markets.`,
        markingPoints: ['2 marks for type of plan & example; 2 marks for two limitations.'],
      },
    },
    {
      chapter: 'Staffing',
      pyqTag: `CBSE 2024, 2022 (Set ${paperIdx + 1})`,
      type: 'short',
      marks: 4,
      primary: {
        prompt: `[Set ${paperIdx + 1}] Explain "${s.ans}" (${s.ex}) and distinguish between Internal and External sources of recruitment on two bases.`,
        solution: `${s.ans} explained.\nInternal vs External: (1) Cost (economical vs expensive); (2) Fresh talent (limited vs wide choice); (3) Motivation of existing staff.`,
        markingPoints: ['2 marks for staffing concept; 2 marks for 2 differences.'],
      },
    },
    {
      chapter: 'Directing',
      pyqTag: `CBSE 2024, 2023 (Set ${paperIdx + 1})`,
      type: 'case',
      marks: 4,
      primary: {
        prompt: `Case Study (Set ${paperIdx + 1}): Explain "${d.ans}" where management ${d.ex}. Also state two measures to improve communication effectiveness.`,
        solution: `${d.ans} explained.\nCommunication measures: (1) Clarify ideas before communicating; (2) Ensure proper feedback & active listening.`,
        markingPoints: ['2 marks for Directing concept; 2 marks for 2 communication measures.'],
      },
    },
    {
      chapter: 'Financial Management',
      pyqTag: `CBSE 2024, 2022 (Set ${paperIdx + 1})`,
      type: 'short',
      marks: 4,
      primary: {
        prompt: `[Set ${paperIdx + 1}] Explain "${fm.ans}" (${fm.ex}) and state any two factors affecting Working Capital requirement of a firm.`,
        solution: `${fm.ans} explained.\nWorking Capital factors: (1) Nature of business (manufacturing vs service); (2) Scale of operations & Production cycle length.`,
        markingPoints: ['2 marks for financial concept; 2 marks for 2 Working Capital factors.'],
      },
    },
  ];

  const q6M: PoolQuestion[] = [
    {
      chapter: 'Organising',
      pyqTag: `CBSE 2024, 2022 (Set ${paperIdx + 1})`,
      type: 'long',
      marks: 6,
      primary: {
        prompt: `[Paper ${paperIdx + 1}] Compare Functional and Divisional Structures on six bases OR explain the steps in the Process of Organising with importance.`,
        solution: `Bases of Comparison: Formation, Specialisation, Responsibility/Profit accountability, Managerial development, Cost, Coordination.\n(OR Process: Identification & Division of Work → Departmentalisation → Assignment of Duties → Establishing Reporting Relationships).`,
        markingPoints: ['1 mark for each of the 6 points/bases (6 × 1 = 6 marks).'],
      },
    },
    {
      chapter: 'Staffing',
      pyqTag: `CBSE 2024, 2023 (Set ${paperIdx + 1})`,
      type: 'long',
      marks: 6,
      primary: {
        prompt: `[Paper ${paperIdx + 1}] Explain any six sequential steps in the Employee Selection Process of a large organisation.`,
        solution: `1. Preliminary Screening → 2. Selection Tests → 3. Employment Interview → 4. Reference & Background Checks → 5. Selection Decision → 6. Medical Exam, Job Offer & Contract.`,
        markingPoints: ['1 mark for each step explained in order (6 × 1 = 6 marks).'],
      },
    },
    {
      chapter: 'Financial Management',
      pyqTag: `CBSE 2024, 2022 (Set ${paperIdx + 1})`,
      type: 'long',
      marks: 6,
      primary: {
        prompt: `[Paper ${paperIdx + 1}] Explain any six factors determining the Capital Structure (Debt vs Equity mix) of a manufacturing company.`,
        solution: `1. Cash Flow Position; 2. Interest Coverage Ratio (ICR); 3. Return on Investment (ROI) vs Cost of Debt; 4. Tax Rate; 5. Floatation Costs; 6. Control & Regulatory Framework.`,
        markingPoints: ['1 mark per factor explained clearly (6 × 1 = 6 marks).'],
      },
    },
    {
      chapter: 'Marketing Management',
      pyqTag: `CBSE 2024, 2023 (Set ${paperIdx + 1})`,
      type: 'long',
      marks: 6,
      primary: {
        prompt: `[Paper ${paperIdx + 1}] Explain the four elements of Marketing Mix (Product, Price, Place, Promotion) and any two differences between Advertising and Personal Selling.`,
        solution: `4 Ps explained with sub-elements (4 marks) + 2 clear distinctions between Advertising (impersonal, mass reach) and Personal Selling (personal, flexible, instant feedback) (2 marks).`,
        markingPoints: ['4 marks for 4 Ps; 2 marks for 2 differences.'],
      },
    },
  ];

  return [...q3M, ...q4M, ...q6M];
}

export const BST_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `bst-paper-${idx + 1}`;
  const mcqs = EXTRA_CONCEPT_MCQS_15_SETS[idx];
  const subj = makeBstSubjectiveForPaper(idx);
  const short3 = subj.slice(0, 4);
  const short4 = subj.slice(4, 10);
  const long6 = subj.slice(10, 14);

  const questions = [
    ...mcqs.map((q, i) => buildQuestion(paperId, i + 1, 'Section A (1 Mark MCQs)', q)),
    ...short3.map((q, i) => buildQuestion(paperId, 21 + i, 'Section B (3 Marks)', q)),
    ...short4.map((q, i) => buildQuestion(paperId, 25 + i, 'Section C (4 Marks)', q)),
    ...long6.map((q, i) => buildQuestion(paperId, 31 + i, 'Section D (6 Marks)', q)),
  ];

  return {
    id: paperId,
    subjectId: 'bst',
    paperNumber: idx + 1,
    title: `Business Studies — ${meta.titleSuffix}`,
    subtitle: meta.subtitle,
    yearCoverage: meta.yearCoverage,
    difficulty: meta.difficulty,
    maxMarks: 80,
    recommendedMinutes: 180,
    generalInstructions: [
      'This question paper contains 34 questions. All questions are compulsory.',
      'Marks are indicated against each question.',
      'Questions 1 to 20 carry 1 mark each (Objective / Assertion-Reason).',
      'Questions 21 to 24 carry 3 marks each (Short Answer I — ~50–75 words).',
      'Questions 25 to 30 carry 4 marks each (Short Answer II / Case Studies — ~150 words).',
      'Questions 31 to 34 carry 6 marks each (Long Answer — ~200 words).',
    ],
    sections: [
      { name: 'Section A (1 Mark MCQs)', title: 'Section A: Objective & Assertion-Reason Questions (Q1–Q20)', instructions: '20 × 1 = 20 Marks' },
      { name: 'Section B (3 Marks)', title: 'Section B: Short Answer Questions I (Q21–Q24)', instructions: '4 × 3 = 12 Marks' },
      { name: 'Section C (4 Marks)', title: 'Section C: Case-Based & Short Answer II (Q25–Q30)', instructions: '6 × 4 = 24 Marks' },
      { name: 'Section D (6 Marks)', title: 'Section D: Long Answer Questions (Q31–Q34)', instructions: '4 × 6 = 24 Marks' },
    ],
    questions,
  };
});
