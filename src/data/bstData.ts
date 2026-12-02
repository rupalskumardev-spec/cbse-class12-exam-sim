import type { SamplePaper } from '../types/exam';
import {
  AR_OPTIONS,
  PAPER_META_THEMES,
  buildQuestion,
  pickFromPool,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

const BST_MCQ_POOL: PoolQuestion[] = [
  {
    chapter: 'Nature and Significance of Management',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A production manager was able to produce the targeted output of 5,000 units within the scheduled deadline, but at a higher cost due to excessive overtime. The manager is:',
      options: [
        'Effective but not efficient',
        'Efficient but not effective',
        'Both effective and efficient',
        'Neither effective nor efficient',
      ],
      correctOptionIndex: 0,
      solution:
        'Effectiveness means completing the task on time (achieving the end result), while efficiency means doing the task correctly with minimum cost. Since target was achieved at higher cost, he is effective but not efficient.',
      markingPoints: ['1 mark for Effective but not efficient.'],
    },
  },
  {
    chapter: 'Nature and Significance of Management',
    pyqTag: 'CBSE 2024, 2021, 2018 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which force binds all other functions of management and is known as the "essence of management"?',
      options: ['Coordination', 'Cooperation', 'Controlling', 'Planning'],
      correctOptionIndex: 0,
      solution:
        'Coordination is the essence of management because it synchronises activities across planning, organising, staffing, directing, and controlling.',
      markingPoints: ['1 mark for Coordination.'],
    },
  },
  {
    chapter: 'Principles of Management',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Under Taylor’s Functional Foremanship, which boss is responsible for ensuring timely and accurate completion of a job under the Production Incharge?',
      options: ['Speed Boss', 'Gang Boss', 'Repair Boss', 'Inspector'],
      correctOptionIndex: 0,
      solution:
        'Speed Boss is responsible for timely and accurate completion of the job. Gang Boss keeps machines and tools ready; Repair Boss ensures proper working condition; Inspector checks quality.',
      markingPoints: ['1 mark for Speed Boss.'],
    },
  },
  {
    chapter: 'Principles of Management',
    pyqTag: 'CBSE 2023, 2020, 2017 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which principle of Fayol states that an employee should receive orders from and be accountable to only one superior?',
      options: [
        'Unity of Command',
        'Unity of Direction',
        'Scalar Chain',
        'Subordination of Individual Interest to General Interest',
      ],
      correctOptionIndex: 0,
      solution:
        'Unity of Command prevents dual subordination and confusion by ensuring one boss for every subordinate.',
      markingPoints: ['1 mark for Unity of Command.'],
    },
  },
  {
    chapter: 'Principles of Management',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A company replaced "Rule of Thumb" with scientific enquiry and standardised tools, methods, and working conditions. Which principle of Scientific Management is highlighted?',
      options: [
        'Science, Not Rule of Thumb',
        'Harmony, Not Discord',
        'Cooperation, Not Individualism',
        'Development of Each and Every Person to His/Her Greatest Efficiency',
      ],
      correctOptionIndex: 0,
      solution:
        'Taylor advocated replacing hit-and-miss trial methods ("rule of thumb") with scientifically investigated best methods.',
      markingPoints: ['1 mark for Science, Not Rule of Thumb.'],
    },
  },
  {
    chapter: 'Business Environment',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'The Reserve Bank of India (RBI) increased the Repo Rate by 50 basis points, leading to costlier home and auto loans. Which dimension of Business Environment is affected?',
      options: [
        'Economic Environment',
        'Political Environment',
        'Legal Environment',
        'Social Environment',
      ],
      correctOptionIndex: 0,
      solution:
        'Interest rates, inflation, GDP, and monetary policy decisions form part of the Economic Environment.',
      markingPoints: ['1 mark for Economic Environment.'],
    },
  },
  {
    chapter: 'Business Environment',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Statutory warning "Smoking is injurious to health" printed on cigarette packets is an example of:',
      options: [
        'Legal Environment',
        'Social Environment',
        'Technological Environment',
        'Economic Environment',
      ],
      correctOptionIndex: 0,
      solution:
        'Laws, government orders, court judgments, and mandatory statutory warnings fall under Legal Environment.',
      markingPoints: ['1 mark for Legal Environment.'],
    },
  },
  {
    chapter: 'Planning',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which type of plan specifies the exact chronological steps to be followed for performing a routine task (e.g., admission procedure in a school)?',
      options: ['Procedure', 'Policy', 'Rule', 'Strategy'],
      correctOptionIndex: 0,
      solution:
        'A Procedure details the exact manner and chronological sequence in which an activity must be performed.',
      markingPoints: ['1 mark for Procedure.'],
    },
  },
  {
    chapter: 'Planning',
    pyqTag: 'CBSE 2023, 2020 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): Planning reduces creativity among middle and lower-level managers.\nReason (R): Once plans are made by top management, managers are expected to blindly implement them without deviation.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution:
        'Both (A) and (R) are true and (R) is the correct explanation of (A). Rigidity of top-down plans stifles initiative and creativity.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Organising',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which element of Delegation CANNOT be delegated completely by a superior to a subordinate?',
      options: [
        'Accountability',
        'Authority',
        'Responsibility (partially)',
        'Power to sign routine bills',
      ],
      correctOptionIndex: 0,
      solution:
        'Accountability is absolute and cannot be delegated; even after delegating authority, the superior remains answerable for the final outcome.',
      markingPoints: ['1 mark for Accountability.'],
    },
  },
  {
    chapter: 'Organising',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A large conglomerate manufacturing Textiles, Electronics, Pharmaceuticals and Automobiles should adopt which organisational structure?',
      options: [
        'Divisional Structure',
        'Functional Structure',
        'Informal Structure',
        'Matrix Structure',
      ],
      correctOptionIndex: 0,
      solution:
        'Divisional Structure is suitable for multi-product enterprises where each product line operates as an independent profit centre.',
      markingPoints: ['1 mark for Divisional Structure.'],
    },
  },
  {
    chapter: 'Staffing',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which selection test measures a candidate’s existing level of knowledge and proficiency in a specific area or profession?',
      options: [
        'Trade Test',
        'Aptitude Test',
        'Intelligence Test',
        'Personality Test',
      ],
      correctOptionIndex: 0,
      solution:
        'Trade Test measures existing skills/knowledge (e.g., typing speed, coding skill), whereas Aptitude Test measures potential to learn new skills.',
      markingPoints: ['1 mark for Trade Test.'],
    },
  },
  {
    chapter: 'Staffing',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Training new employees away from the actual work floor using duplicate models of sophisticated machinery is called:',
      options: [
        'Vestibule Training',
        'Apprenticeship Training',
        'Internship Training',
        'Induction Training',
      ],
      correctOptionIndex: 0,
      solution:
        'Vestibule Training is an off-the-job method where employees learn on dummy/identical equipment away from actual production floor.',
      markingPoints: ['1 mark for Vestibule Training.'],
    },
  },
  {
    chapter: 'Directing',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which leadership style gives complete freedom to subordinates to set their own objectives and solve problems independently, with the leader acting only as a facilitator?',
      options: [
        'Laissez-faire (Free-rein) Leadership',
        'Autocratic Leadership',
        'Democratic Leadership',
        'Authoritarian Leadership',
      ],
      correctOptionIndex: 0,
      solution:
        'In Laissez-faire leadership, the leader avoids use of power unless absolutely essential and empowers highly competent subordinates.',
      markingPoints: ['1 mark for Laissez-faire Leadership.'],
    },
  },
  {
    chapter: 'Directing',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'According to Maslow’s Need Hierarchy Theory, "Job Security and Pension Plan" satisfy which level of needs?',
      options: [
        'Safety / Security Needs',
        'Basic Physiological Needs',
        'Affiliation / Belonging Needs',
        'Esteem Needs',
      ],
      correctOptionIndex: 0,
      solution:
        'Safety/Security needs provide protection from physical and economic harm (job stability, pension, insurance).',
      markingPoints: ['1 mark for Safety / Security Needs.'],
    },
  },
  {
    chapter: 'Controlling',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'A production manager ignored a 2% increase in postal charges but immediately investigated a 4% increase in raw material cost. Which principle of Controlling is applied?',
      options: [
        'Management by Exception (Control by Exception)',
        'Critical Point Control',
        'Setting Performance Standards',
        'Sample Checking',
      ],
      correctOptionIndex: 0,
      solution:
        'Management by Exception states that only significant deviations crossing permissible limits should be brought to management’s notice, while Critical Point Control focuses on Key Result Areas (KRAs).',
      markingPoints: ['1 mark for Management by Exception.'],
    },
  },
  {
    chapter: 'Financial Management',
    pyqTag: 'CBSE 2024, 2023, 2018 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Use of fixed-cost debt capital along with equity capital will result in "Favourable Financial Leverage" (Trading on Equity) only when:',
      options: [
        'Return on Investment (ROI) > Rate of Interest on Debt',
        'Rate of Interest on Debt > Return on Investment (ROI)',
        'Tax rate is zero',
        'Debt-Equity ratio is 0 : 1',
      ],
      correctOptionIndex: 0,
      solution:
        'Trading on equity increases EPS only when ROI exceeds the cost of debt (interest rate).',
      markingPoints: ['1 mark for ROI > Rate of Interest on Debt.'],
    },
  },
  {
    chapter: 'Financial Markets',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which money market instrument is issued by RBI on behalf of the Central Government to meet short-term funding requirements (also known as Zero Coupon Bonds)?',
      options: [
        'Treasury Bill (T-Bill)',
        'Commercial Paper',
        'Certificate of Deposit',
        'Call Money',
      ],
      correctOptionIndex: 0,
      solution:
        'Treasury Bills are short-term borrowing instruments issued by RBI for the Government of India at a discount and redeemed at par (Zero Coupon Bonds).',
      markingPoints: ['1 mark for Treasury Bill.'],
    },
  },
  {
    chapter: 'Financial Markets',
    pyqTag: 'CBSE 2023, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Prohibiting insider trading and fraudulent/unfair trade practices in securities market falls under which function of SEBI?',
      options: [
        'Protective Function',
        'Regulatory Function',
        'Development Function',
        'Administrative Function',
      ],
      correctOptionIndex: 0,
      solution:
        'Protecting investors from price rigging, insider trading, and misleading statements is SEBI’s Protective Function.',
      markingPoints: ['1 mark for Protective Function.'],
    },
  },
  {
    chapter: 'Marketing Management',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which marketing management philosophy focuses on earning profit through customer satisfaction while also paying attention to social, ethical, and ecological concerns?',
      options: [
        'Societal Marketing Concept',
        'Product Concept',
        'Selling Concept',
        'Production Concept',
      ],
      correctOptionIndex: 0,
      solution:
        'Societal Marketing Concept extends the Marketing Concept by balancing customer satisfaction with long-term social welfare and sustainability.',
      markingPoints: ['1 mark for Societal Marketing Concept.'],
    },
  },
  {
    chapter: 'Marketing Management',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Corrugated cardboard box containing 20 tubes of toothpaste sent to a wholesaler is an example of which level of packaging?',
      options: [
        'Transportation Packaging',
        'Primary Package',
        'Secondary Packaging',
        'Display Packaging',
      ],
      correctOptionIndex: 0,
      solution:
        'Tube = Primary; individual paper box = Secondary; large carton for storage/transit = Transportation Packaging.',
      markingPoints: ['1 mark for Transportation Packaging.'],
    },
  },
  {
    chapter: 'Consumer Protection',
    pyqTag: 'CBSE 2024, 2023, 2022 (Repeated 5x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Under the Consumer Protection Act, 2019, the pecuniary jurisdiction of the District Consumer Disputes Redressal Commission covers complaints where the value of goods or services paid as consideration does not exceed:',
      options: ['₹50 Lakh', '₹1 Crore', '₹2 Crore', '₹10 Crore'],
      correctOptionIndex: 0,
      solution:
        'Under Consumer Protection (Jurisdiction) Rules 2021 (under CPA 2019), District Commission handles cases up to ₹50 Lakh; State Commission > ₹50 Lakh up to ₹2 Crore; National Commission > ₹2 Crore.',
      markingPoints: ['1 mark for ₹50 Lakh.'],
    },
  },
  {
    chapter: 'Consumer Protection',
    pyqTag: 'CBSE 2023, 2019 (Repeated 3x)',
    type: 'assertion',
    marks: 1,
    primary: {
      prompt:
        'Assertion (A): A consumer should always insist on obtaining a Cash Memo while purchasing goods.\nReason (R): A Cash Memo serves as valid proof of purchase required to file a legal complaint in a Consumer Commission.',
      options: AR_OPTIONS,
      correctOptionIndex: 0,
      solution:
        'Both (A) and (R) are true, and (R) explains why obtaining a cash memo is a primary consumer responsibility.',
      markingPoints: ['1 mark for option (A).'],
    },
  },
  {
    chapter: 'Directing',
    pyqTag: 'CBSE 2024, 2020 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Use of technical jargon or badly expressed messages during communication creates which type of barrier?',
      options: [
        'Semantic Barrier',
        'Psychological Barrier',
        'Organisational Barrier',
        'Personal Barrier',
      ],
      correctOptionIndex: 0,
      solution:
        'Semantic barriers arise from problems in encoding/decoding words and symbols, including technical jargon and faulty translations.',
      markingPoints: ['1 mark for Semantic Barrier.'],
    },
  },
  {
    chapter: 'Financial Management',
    pyqTag: 'CBSE 2024, 2021 (Repeated 3x)',
    type: 'mcq',
    marks: 1,
    primary: {
      prompt:
        'Which financial decision is concerned with how much profit should be distributed to shareholders and how much should be retained in the business?',
      options: [
        'Dividend Decision',
        'Financing Decision',
        'Investment Decision',
        'Working Capital Decision',
      ],
      correctOptionIndex: 0,
      solution:
        'Dividend Decision determines the disposal of surplus between dividend payout and retained earnings.',
      markingPoints: ['1 mark for Dividend Decision.'],
    },
  },
];

const BST_3M_POOL: PoolQuestion[] = [
  {
    chapter: 'Nature and Significance of Management',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'State any three features of Management as a Profession. Is management a full-fledged profession in India?',
      solution: `Features of Management as a Profession:\n1. Well-defined body of knowledge: Management has systematic principles taught in B-schools (like IIMs).\n2. Restricted entry: Unlike law/medicine, entry to management is NOT legally restricted to degree holders.\n3. Professional association & ethical code: AIMA exists, but membership and code of conduct are not legally mandatory.\n\nConclusion: Management is on the path to becoming a profession, not yet a full-fledged profession.`,
      markingPoints: ['1 mark each for any 3 points with conclusion (1×3 = 3 marks).'],
    },
    orChoice: {
      prompt: 'State any three points highlighting the importance of Coordination in an organisation.',
      solution: `1. Growth in size: Harmonises individual and organisational goals as staff grows.\n2. Functional differentiation: Integrates diverse departments (Production, Sales, Finance).\n3. Specialisation: Reconciles differences among specialists.`,
      markingPoints: ['1 mark for each explained point (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'Business Environment',
    pyqTag: 'CBSE 2024, 2020, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'Explain any three points of importance of understanding the Business Environment for managers.',
      solution: `1. Enables firm to identify opportunities and get first-mover advantage (e.g., Maruti Udyog in small cars).\n2. Helps identify threats and early warning signals.\n3. Helps in tapping useful resources and coping with rapid changes.`,
      markingPoints: ['1 mark each for 3 well-explained points.'],
    },
  },
  {
    chapter: 'Planning',
    pyqTag: 'CBSE 2023, 2021, 2018 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'State any three limitations of Planning as a function of management.',
      solution: `1. Planning leads to rigidity: Pre-decided plans leave little room for flexibility when circumstances change.\n2. Planning may not work in a dynamic environment: Economic/political shifts can render plans obsolete.\n3. Planning involves huge costs & is time-consuming.`,
      markingPoints: ['½ mark for heading + ½ mark for explanation × 3 = 3 marks.'],
    },
  },
  {
    chapter: 'Staffing',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'Distinguish between Internal and External sources of recruitment on any three bases (or state three advantages of internal recruitment).',
      solution: `Advantages of Internal Recruitment:\n1. Motivates employees and improves morale through promotions.\n2. Simplifies selection and placement as candidates are already known.\n3. Economical — avoids advertisement and agency expenses.\n(OR Differences: Cost, Fresh talent, Motivation).`,
      markingPoints: ['1 mark for each valid point (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'Controlling',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        '"Planning and Controlling are inseparable twins of management." Explain any three points supporting this statement.',
      solution: `1. Planning without controlling is meaningless: Without control, plans remain on paper.\n2. Controlling without planning is blind: Standards for measurement come from planning.\n3. Both are forward-looking and backward-looking: Planning looks ahead using past experience; controlling checks past performance to improve future plans.`,
      markingPoints: ['1 mark for each point establishing the relationship.'],
    },
  },
  {
    chapter: 'Financial Markets',
    pyqTag: 'CBSE 2024, 2021, 2018 (Repeated 4x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'Distinguish between Capital Market and Money Market on any three bases.',
      solution: `1. Participants: Capital Market involves retail investors, banks, FIs; Money Market involves RBI, commercial banks, NBFCs.\n2. Duration: Capital Market deals in medium & long-term (> 1 year); Money Market deals in short-term (up to 1 year).\n3. Risk & Return: Capital Market carries higher risk and higher expected return; Money Market is safer with lower return.`,
      markingPoints: ['1 mark for each basis of distinction (3 × 1 = 3 marks).'],
    },
  },
  {
    chapter: 'Consumer Protection',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'short',
    marks: 3,
    primary: {
      prompt:
        'State any three responsibilities of a consumer while purchasing goods and services.',
      solution: `1. Be aware about various goods and services available in the market.\n2. Buy only standardised goods (look for ISI, AGMARK, FSSAI, Hallmark).\n3. Insist on a Cash Memo and read labels carefully (MRP, expiry date, ingredients).`,
      markingPoints: ['1 mark for each responsibility stated.'],
    },
  },
];

const BST_4M_POOL: PoolQuestion[] = [
  {
    chapter: 'Principles of Management',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'case',
    marks: 4,
    primary: {
      prompt:
        'Case Study: "TechNova Ltd." recently noticed declining productivity. The new CEO discovered that workers were using different tools for identical tasks, and no standard rest intervals were provided. Further, workers felt management only cared about output and never shared gains with them.\nIdentify and explain any two techniques/principles of Scientific Management suggested by F.W. Taylor that TechNova Ltd. should adopt.',
      solution: `1. Standardisation and Simplification of Work: Standardising tools, equipment, methods, and working conditions ensures uniform quality and reduces waste.\n2. Fatigue Study: Determines the amount and frequency of rest intervals required to restore workers' stamina.\n3. Harmony, Not Discord (Mental Revolution): Management and workers should share gains of productivity and work together harmoniously.`,
      markingPoints: [
        '1 mark each for identifying 2 relevant Taylor principles/techniques.',
        '1 mark each for clear explanation linked to the case.',
      ],
    },
  },
  {
    chapter: 'Business Environment',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'case',
    marks: 4,
    primary: {
      prompt:
        'Case Study: Following the launch of UPI and growing preference for eco-friendly packaging, "GreenSip Beverages" shifted to biodegradable bottles and QR-based instant payments. Simultaneously, a new government rule banned single-use plastics under 120 microns.\nQuote lines from the case and identify the three dimensions of Business Environment highlighted.',
      solution: `1. Technological Environment — "launch of UPI ... QR-based instant payments".\n2. Social Environment — "growing preference for eco-friendly packaging".\n3. Legal Environment — "new government rule banned single-use plastics under 120 microns".`,
      markingPoints: [
        '1 mark each for identifying the 3 dimensions with quoted lines = 3 marks.',
        '1 mark for concise explanation of each dimension.',
      ],
    },
  },
  {
    chapter: 'Planning',
    pyqTag: 'CBSE 2024, 2021, 2018 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'Explain the first four steps in the Planning Process in correct sequence.',
      solution: `1. Setting Objectives: Clear, measurable targets for the entire organisation and each department.\n2. Developing Premises: Making assumptions about future conditions (demand, prices, policies).\n3. Identifying Alternative Courses of Action: Listing all feasible ways to achieve objectives.\n4. Evaluating Alternative Courses: Weighing pros, cons, risk, and return of each alternative.`,
      markingPoints: ['1 mark for each step in proper sequence (4 × 1 = 4 marks).'],
    },
    orChoice: {
      prompt: 'Differentiate between "Objectives", "Policy", "Rule", and "Method" as types of plans.',
      solution: `• Objectives: End results management seeks to achieve.\n• Policy: General guidelines for managerial decision-making.\n• Rule: Specific statement telling what must or must not be done (no discretion).\n• Method: Prescribed standard way of performing a specific task.`,
      markingPoints: ['1 mark for each type clearly explained.'],
    },
  },
  {
    chapter: 'Organising',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'Distinguish between Delegation and Decentralisation on any four bases.',
      solution: `1. Nature: Delegation is a compulsory act; Decentralisation is an optional policy decision.\n2. Freedom of Action: Less freedom in delegation (manager controls); Greater freedom in decentralisation.\n3. Status: Delegation is a process of sharing tasks; Decentralisation is the result of top management’s policy.\n4. Scope: Delegation has narrow scope (superior to subordinate); Decentralisation has wide scope (spread across all levels).`,
      markingPoints: ['1 mark for each correct basis of distinction (4 × 1 = 4 marks).'],
    },
  },
  {
    chapter: 'Directing',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'case',
    marks: 4,
    primary: {
      prompt:
        'Case Study: Rajesh works as an Operations Lead in a startup. Besides competitive pay, the company offers him stock options, public appreciation in annual townhalls, and complete autonomy in deciding his team’s workflow.\nIdentify and explain the two financial and two non-financial incentives highlighted in the above case.',
      solution: `Financial Incentives:\n1. Pay and Allowances ("competitive pay").\n2. Co-partnership / Stock Option ("stock options").\n\nNon-Financial Incentives:\n1. Employee Recognition Programmes ("public appreciation in annual townhalls").\n2. Employee Empowerment ("complete autonomy in deciding workflow").`,
      markingPoints: ['1 mark for identifying and explaining each of the 4 incentives (4 × 1 = 4 marks).'],
    },
  },
  {
    chapter: 'Controlling',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'Explain the steps involved in the Controlling Process.',
      solution: `1. Setting Performance Standards (quantitative & qualitative benchmarks).\n2. Measurement of Actual Performance (personal observation, sample checking, reports).\n3. Comparison of Actual Performance with Standards (finding deviations).\n4. Analysing Deviations (Critical Point Control & Management by Exception).\n5. Taking Corrective Action (fixing root causes or revising unrealistic standards).`,
      markingPoints: ['4 marks for stating and explaining the 5 steps in logical order.'],
    },
  },
  {
    chapter: 'Financial Management',
    pyqTag: 'CBSE 2023, 2020, 2018 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'Explain any four factors affecting the Working Capital requirement of a manufacturing company.',
      solution: `1. Nature of Business: Trading/manufacturing firms need higher working capital than service firms.\n2. Scale of Operations: Larger scale requires larger inventory and debtors.\n3. Business Cycle: Boom periods need higher working capital than depression.\n4. Production Cycle & Credit Allowed: Longer production cycle and liberal credit policy increase working capital needs.`,
      markingPoints: ['1 mark for each correctly explained factor (4 × 1 = 4 marks).'],
    },
  },
  {
    chapter: 'Marketing Management',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'Explain any four factors affecting the determination of the Price of a product.',
      solution: `1. Product Cost: Fixed, variable, and semi-variable costs set the price floor.\n2. Utility and Demand: Price elasticity and buyer’s perceived utility set the price ceiling.\n3. Extent of Competition: High competition limits pricing freedom.\n4. Government and Legal Regulations: Essential commodities may have price caps.`,
      markingPoints: ['1 mark each for 4 factors explained clearly.'],
    },
  },
  {
    chapter: 'Consumer Protection',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'State any four reliefs/remedies available to an aggrieved consumer under the Consumer Protection Act, 2019.',
      solution: `1. Removal of defect in goods or deficiency in services.\n2. Replacement of defective goods with new, defect-free goods.\n3. Refund of price paid along with reasonable compensation for loss/injury.\n4. Discontinuation of unfair/restrictive trade practices and withdrawal of hazardous goods.`,
      markingPoints: ['1 mark for each valid relief stated (4 × 1 = 4 marks).'],
    },
  },
];

const BST_6M_POOL: PoolQuestion[] = [
  {
    chapter: 'Organising',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'Compare Functional Structure and Divisional Structure on the basis of: (i) Formation, (ii) Specialisation, (iii) Responsibility, (iv) Managerial Development, (v) Cost, and (vi) Coordination.',
      solution: `1. Formation: Functional is based on functions (Production, Sales); Divisional is based on product lines.\n2. Specialisation: Functional leads to occupational specialisation; Divisional leads to product specialisation.\n3. Responsibility: Difficult to fix responsibility for profit on one department in Functional; Easy to fix profit responsibility on each division in Divisional.\n4. Managerial Development: Difficult (managers specialise in one function) vs Easy (division heads gain multi-functional experience).\n5. Cost: Economical (no duplication) vs Costly (duplication of functions across divisions).\n6. Coordination: Difficult for a multi-product firm vs Easy within each product division.`,
      markingPoints: ['1 mark for each of the 6 bases of comparison (6 × 1 = 6 marks).'],
    },
    orChoice: {
      prompt: 'Explain the importance of Organising in an enterprise (any six points).',
      solution: `1. Benefits of specialisation\n2. Clarity in working relationships\n3. Optimum utilisation of resources\n4. Adaptation to change\n5. Effective administration\n6. Development of personnel & Expansion and growth.`,
      markingPoints: ['1 mark per point with brief explanation (6 × 1 = 6 marks).'],
    },
  },
  {
    chapter: 'Staffing',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'Explain the step-by-step Selection Process followed by a large corporate organisation.',
      solution: `1. Preliminary Screening: Eliminating unqualified candidates based on application forms.\n2. Selection Tests: Intelligence, Aptitude, Personality, Trade, and Interest tests.\n3. Employment Interview: Formal in-depth conversation to assess suitability.\n4. Reference and Background Checks: Verifying character and past employment.\n5. Selection Decision: Final choice by concerned manager from test/interview qualifiers.\n6. Medical Examination & Job Offer + Contract of Employment: Fitness check followed by appointment letter and terms.`,
      markingPoints: ['1 mark for each step explained in proper sequence (up to 6 marks).'],
    },
  },
  {
    chapter: 'Financial Management',
    pyqTag: 'CBSE 2024, 2022, 2018 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'Explain any six factors affecting the Capital Structure (choice between Debt and Equity) of a company.',
      solution: `1. Cash Flow Position: Strong steady cash flows support debt interest obligations.\n2. Interest Coverage Ratio (ICR): Higher EBIT/Interest ratio reduces default risk.\n3. Return on Investment (ROI): If ROI > Cost of Debt, Trading on Equity is favourable.\n4. Tax Rate: Interest is tax-deductible, lowering effective cost of debt when tax rates are high.\n5. Cost of Equity & Floatation Costs: Excessive debt raises financial risk and cost of equity.\n6. Flexibility & Control: Issuing debt avoids dilution of existing shareholders’ control.`,
      markingPoints: ['1 mark for each factor clearly explained (6 × 1 = 6 marks).'],
    },
  },
  {
    chapter: 'Marketing Management',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'Explain the four elements of Marketing Mix (4 Ps). Also distinguish between Advertising and Personal Selling on any two points.',
      solution: `Four Ps of Marketing Mix:\n1. Product: Anything offered to satisfy a need (branding, packaging, labelling, quality).\n2. Price: Monetary value paid by buyers (pricing objectives, cost, demand, competition).\n3. Place (Physical Distribution): Channels of distribution, warehousing, inventory, order processing, transportation.\n4. Promotion: Communicating and persuading customers (Advertising, Personal Selling, Sales Promotion, PR).\n\nAdvertising vs Personal Selling:\n• Form: Impersonal paid communication vs Face-to-face two-way personal dialogue.\n• Flexibility & Feedback: Inflexible with no immediate feedback vs Highly flexible with instant feedback.`,
      markingPoints: [
        '4 marks for explaining the 4 Ps (1 mark each).',
        '2 marks for 2 clear differences between Advertising and Personal Selling.',
      ],
    },
    orChoice: {
      prompt: 'Explain any six functions of Marketing.',
      solution: `1. Gathering and Analysing Market Information\n2. Marketing Planning\n3. Product Designing and Development\n4. Standardisation and Grading\n5. Packaging and Labelling\n6. Branding (or Pricing / Customer Support / Physical Distribution).`,
      markingPoints: ['1 mark per function with explanation (6 × 1 = 6 marks).'],
    },
  },
  {
    chapter: 'Directing',
    pyqTag: 'CBSE 2023, 2021, 2018 (Repeated 4x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'Explain any six measures to overcome barriers to effective communication in an organisation.',
      solution: `1. Clarify the ideas before communication.\n2. Communicate according to the needs of the receiver.\n3. Consult others before communicating.\n4. Be aware of languages, tone and content of message.\n5. Convey things of help and value to listeners & Ensure proper feedback.\n6. Follow up communications and be a good listener.`,
      markingPoints: ['1 mark for each measure explained clearly (6 × 1 = 6 marks).'],
    },
  },
  {
    chapter: 'Financial Markets',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'long',
    marks: 6,
    primary: {
      prompt:
        'What is a Stock Exchange? Explain any five functions performed by a Stock Exchange in India.',
      solution: `Stock Exchange is an organised secondary market for buying and selling existing securities.\nFunctions:\n1. Providing liquidity and marketability to existing securities.\n2. Pricing of securities through demand and supply forces.\n3. Safety of transactions via strict regulatory framework.\n4. Contributes to economic growth by channelling savings to productive enterprises.\n5. Spreading equity cult and providing scope for healthy speculation.`,
      markingPoints: [
        '1 mark for meaning of Stock Exchange.',
        '1 mark each for 5 functions (5 × 1 = 5 marks).',
      ],
    },
  },
];

export const BST_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `bst-paper-${idx + 1}`;
  const mcqs = pickFromPool(BST_MCQ_POOL, 20, idx, 1);
  const short3 = pickFromPool(BST_3M_POOL, 4, idx, 1);
  const short4 = pickFromPool(BST_4M_POOL, 6, idx, 1);
  const long6 = pickFromPool(BST_6M_POOL, 4, idx, 1);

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
      {
        name: 'Section A (1 Mark MCQs)',
        title: 'Section A: Objective & Assertion-Reason Questions (Q1–Q20)',
        instructions: '20 × 1 = 20 Marks',
      },
      {
        name: 'Section B (3 Marks)',
        title: 'Section B: Short Answer Questions I (Q21–Q24)',
        instructions: '4 × 3 = 12 Marks',
      },
      {
        name: 'Section C (4 Marks)',
        title: 'Section C: Case-Based & Short Answer II (Q25–Q30)',
        instructions: '6 × 4 = 24 Marks',
      },
      {
        name: 'Section D (6 Marks)',
        title: 'Section D: Long Answer Questions (Q31–Q34)',
        instructions: '4 × 6 = 24 Marks',
      },
    ],
    questions,
  };
});
