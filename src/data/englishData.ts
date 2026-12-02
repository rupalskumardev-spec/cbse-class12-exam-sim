import type { SamplePaper } from '../types/exam';
import {
  PAPER_META_THEMES,
  buildQuestion,
  pickFromPool,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

const ENG_PASSAGE1_POOL: PoolQuestion[] = [
  {
    chapter: 'Reading Comprehension (Discursive)',
    pyqTag: 'CBSE 2024, 2022 Pattern (12M)',
    type: 'case',
    marks: 12,
    primary: {
      prompt: 'Read the passage carefully and answer the questions that follow:',
      contextBox: `1. In an age dominated by instant notifications and algorithmic feeds, deep reading—the slow, immersive process of engaging with complex texts—has quietly become an endangered cognitive habit. Neuroscientists note that unlike spoken language, reading is not hardwired into human DNA; the brain must build new neural circuits connecting vision, language, and critical reflection.\n2. When readers skim headlines on glowing screens, the brain adopts an "F-shaped" scanning pattern, hunting for keywords while bypassing nuance, irony, and counter-arguments. Over time, this habit weakens cognitive patience—our willingness to sit with difficult prose until its deeper meaning unfolds.\n3. Yet print and long-form reading offer an irreplaceable gift: empathy. Stepping inside another character's consciousness trains the mind to inhabit perspectives alien to our own. Restoring daily quiet reading is therefore not nostalgia for paper—it is mental hygiene for democratic citizenship.`,
      subQuestions: [
        {
          id: 'p1-1',
          label: '(i)',
          prompt: 'Why does the author call deep reading an "endangered cognitive habit"?',
          marks: 1,
          options: [
            'Because constant digital notifications promote fast skimming over slow immersion',
            'Because printed books are no longer published',
            'Because spoken language has replaced written scripts',
            'Because schools stopped teaching grammar',
          ],
          correctOptionIndex: 0,
          answer: 'Because constant digital notifications and feeds promote skimming over slow immersive reading.',
        },
        {
          id: 'p1-2',
          label: '(ii)',
          prompt: 'What does the "F-shaped scanning pattern" cause the brain to miss?',
          marks: 1,
          options: [
            'Nuance, irony, and counter-arguments',
            'Font size and page numbers',
            'Hyperlinks and advertisements',
            'Basic spelling of common words',
          ],
          correctOptionIndex: 0,
          answer: 'Nuance, irony, and counter-arguments.',
        },
        {
          id: 'p1-3',
          label: '(iii)',
          prompt: 'According to neuroscientists, how does reading differ from spoken language?',
          marks: 2,
          answer: 'Spoken language is biologically hardwired, whereas reading requires the brain to build new neural circuits linking vision, language, and reflection.',
        },
        {
          id: 'p1-4',
          label: '(iv)',
          prompt: 'Explain the term "cognitive patience" as used in Paragraph 2.',
          marks: 2,
          answer: 'Cognitive patience is the mental willingness to stay engaged with dense or complex prose until its deeper meaning emerges.',
        },
        {
          id: 'p1-5',
          label: '(v)',
          prompt: 'How does long-form reading cultivate empathy?',
          marks: 2,
          answer: 'It trains readers to step into another character’s consciousness and understand unfamiliar perspectives.',
        },
        {
          id: 'p1-6',
          label: '(vi)',
          prompt: 'Find a word from Paragraph 1 that means "completely absorbing or involving".',
          marks: 1,
          options: ['Immersive', 'Hardwired', 'Algorithmic', 'Endangered'],
          correctOptionIndex: 0,
          answer: 'Immersive.',
        },
        {
          id: 'p1-7',
          label: '(vii)',
          prompt: 'Why does the author compare quiet reading to "mental hygiene for democratic citizenship"?',
          marks: 2,
          answer: 'Because democracy requires citizens who can evaluate nuance, exercise patience with complex arguments, and empathise with diverse viewpoints.',
        },
        {
          id: 'p1-8',
          label: '(viii)',
          prompt: 'The tone of the passage is primarily:',
          marks: 1,
          options: ['Reflective and analytical', 'Sarcastic and hostile', 'Purely humorous', 'Indifferent'],
          correctOptionIndex: 0,
          answer: 'Reflective and analytical.',
        },
      ],
      solution: 'Complete CBSE Value Points provided per sub-question (8 sub-questions totalling 12 marks).',
      markingPoints: ['4 MCQs × 1M = 4 Marks', '4 Short Answers × 2M = 8 Marks', 'Total = 12 Marks'],
    },
  },
  {
    chapter: 'Reading Comprehension (Discursive)',
    pyqTag: 'CBSE 2023, 2021 Pattern (12M)',
    type: 'case',
    marks: 12,
    primary: {
      prompt: 'Read the passage carefully and answer the questions that follow:',
      contextBox: `1. Urban heat islands—metropolitan zones significantly warmer than surrounding rural landscapes—are no longer a distant climate footnote; they shape daily health and energy bills across Indian cities. Concrete roads and dark rooftops absorb solar radiation throughout the afternoon and release it slowly after sunset, keeping night-time temperatures dangerously elevated.\n2. Solutions do not always require futuristic megaprojects. Traditional wisdom offers clues: lime-washed cool roofs reflect up to 75% of sunlight, while shaded urban stepwells and native tree corridors cool surrounding microclimates by 2°C to 4°C through evapotranspiration.\n3. Citizens and municipal planners must treat urban shade as essential public infrastructure, just as vital as piped water or streetlights.`,
      subQuestions: [
        {
          id: 'p2-1',
          label: '(i)',
          prompt: 'What primarily causes an Urban Heat Island?',
          marks: 1,
          options: [
            'Concrete roads and dark surfaces absorbing and trapping solar heat',
            'Excessive rainfall in rural areas',
            'Dense tree canopies blocking wind',
            'Underground metro tunnels',
          ],
          correctOptionIndex: 0,
          answer: 'Concrete roads and dark rooftops absorbing heat and releasing it slowly at night.',
        },
        {
          id: 'p2-2',
          label: '(ii)',
          prompt: 'How much sunlight can lime-washed cool roofs reflect?',
          marks: 1,
          options: ['Up to 75%', 'Up to 25%', 'Exactly 10%', 'Less than 5%'],
          correctOptionIndex: 0,
          answer: 'Up to 75%.',
        },
        {
          id: 'p2-3',
          label: '(iii)',
          prompt: 'Why are elevated night-time temperatures in cities a concern?',
          marks: 2,
          answer: 'Dark surfaces release stored heat after sunset, preventing nocturnal cooling and straining human health and power grids.',
        },
        {
          id: 'p2-4',
          label: '(iv)',
          prompt: 'Mention two low-cost traditional cooling remedies highlighted in Paragraph 2.',
          marks: 2,
          answer: 'Lime-washed cool roofs and shaded urban stepwells / native tree corridors.',
        },
        {
          id: 'p2-5',
          label: '(v)',
          prompt: 'By how much can native tree corridors cool local microclimates, and through what process?',
          marks: 2,
          answer: 'By 2°C to 4°C through evapotranspiration.',
        },
        {
          id: 'p2-6',
          label: '(vi)',
          prompt: 'Find a synonym for "crucial / indispensable" from Paragraph 3.',
          marks: 1,
          options: ['Vital', 'Distant', 'Elevated', 'Traditional'],
          correctOptionIndex: 0,
          answer: 'Vital (or Essential).',
        },
        {
          id: 'p2-7',
          label: '(vii)',
          prompt: 'What shift in mindset does the author recommend to municipal planners?',
          marks: 2,
          answer: 'Planners must treat urban shade and green cooling corridors as essential public infrastructure on par with piped water and streetlights.',
        },
        {
          id: 'p2-8',
          label: '(viii)',
          prompt: 'Which title best suits the passage?',
          marks: 1,
          options: [
            'Cooling Our Cities Through Shade and Smart Design',
            'Why Rural Villages Should Build Skyscrapers',
            'The History of Streetlights',
            'Advantages of Asphalt Highways',
          ],
          correctOptionIndex: 0,
          answer: 'Cooling Our Cities Through Shade and Smart Design.',
        },
      ],
      solution: 'All 8 sub-questions mapped to 12 marks as per CBSE Section A Reading blueprint.',
      markingPoints: ['4 MCQs × 1M = 4M', '4 Short Answers × 2M = 8M', 'Total = 12 Marks'],
    },
  },
  {
    chapter: 'Reading Comprehension (Discursive)',
    pyqTag: 'CBSE 2024, 2020 Pattern (12M)',
    type: 'case',
    marks: 12,
    primary: {
      prompt: 'Read the passage carefully and answer the questions that follow:',
      contextBox: `1. Failure is often celebrated in startup biographies as a badge of honour, yet in classrooms students still dread a single red mark on their answer scripts. Psychologists call this "perfectionism paralysis"—the fear that making an error exposes permanent incompetence rather than a temporary gap in strategy.\n2. Carol Dweck’s research on Growth Mindset reveals that praising effort and strategy rather than innate "smartness" makes learners more resilient when confronting unfamiliar problems. A student told "You worked systematically on that proof" approaches the next challenge boldly; one told "You are a genius" often avoids harder tasks to protect that fragile label.\n3. True mastery treats mistakes as diagnostic feedback—an essential compass pointing toward what to practice next.`,
      subQuestions: [
        {
          id: 'p3-1',
          label: '(i)',
          prompt: 'What is meant by "perfectionism paralysis"?',
          marks: 1,
          options: [
            'Fear that making errors proves permanent incompetence, causing hesitation',
            'Writing neatly in exams',
            'Celebrating startup failures',
            'Memorising textbooks word for word',
          ],
          correctOptionIndex: 0,
          answer: 'Fear that an error exposes permanent incompetence rather than a fixable strategy gap.',
        },
        {
          id: 'p3-2',
          label: '(ii)',
          prompt: 'Why do students praised solely for "smartness" sometimes avoid tough tasks?',
          marks: 1,
          options: [
            'To protect their fragile "genius" label from failure',
            'Because they dislike teachers',
            'Because tough tasks carry no marks',
            'Because they prefer sports',
          ],
          correctOptionIndex: 0,
          answer: 'To protect their fragile label of being smart.',
        },
        {
          id: 'p3-3',
          label: '(iii)',
          prompt: 'Contrast how startup culture and traditional classrooms view failure.',
          marks: 2,
          answer: 'Startups celebrate failure as a learning badge, whereas classrooms make students dread mistakes as a sign of inadequacy.',
        },
        {
          id: 'p3-4',
          label: '(iv)',
          prompt: 'What kind of praise builds resilience according to Carol Dweck?',
          marks: 2,
          answer: 'Praising effort, persistence, and strategy rather than innate intelligence.',
        },
        {
          id: 'p3-5',
          label: '(v)',
          prompt: 'How does the author redefine mistakes in Paragraph 3?',
          marks: 2,
          answer: 'As diagnostic feedback—a compass showing which skills or concepts need targeted practice next.',
        },
        {
          id: 'p3-6',
          label: '(vi)',
          prompt: 'Find a word in Paragraph 2 that means "inborn / natural".',
          marks: 1,
          options: ['Innate', 'Fragile', 'Systematically', 'Resilient'],
          correctOptionIndex: 0,
          answer: 'Innate.',
        },
        {
          id: 'p3-7',
          label: '(vii)',
          prompt: 'Suggest two practical ways teachers can encourage a Growth Mindset.',
          marks: 2,
          answer: 'By giving specific feedback on problem-solving strategy and allowing revision/reflection on errors without stigma.',
        },
        {
          id: 'p3-8',
          label: '(viii)',
          prompt: 'The word "diagnostic" in Paragraph 3 implies:',
          marks: 1,
          options: [
            'Identifying the exact root cause of a problem to fix it',
            'Punishing a learner',
            'Ignoring exam scores',
            'Repeating old mistakes',
          ],
          correctOptionIndex: 0,
          answer: 'Identifying the root cause to improve performance.',
        },
      ],
      solution: '12-mark Discursive Reading comprehension solution key.',
      markingPoints: ['4 MCQs × 1M = 4M', '4 Short Answers × 2M = 8M', 'Total = 12 Marks'],
    },
  },
];

const ENG_PASSAGE2_POOL: PoolQuestion[] = [
  {
    chapter: 'Reading Comprehension (Case-Based Factual)',
    pyqTag: 'CBSE 2024, 2023 Pattern (10M)',
    type: 'case',
    marks: 10,
    primary: {
      prompt: 'Read the case-based factual report & data table carefully and answer the questions:',
      contextBox: `India’s Digital Payments Surge (2020–2024 Survey):\nUnified Payments Interface (UPI) transformed small-ticket retail commerce across Tier-2 and Tier-3 towns.\n\nAnnual Transaction Share Summary:\n• 2020: UPI (42%), Cards (34%), Cash-on-Delivery (24%)\n• 2022: UPI (64%), Cards (22%), Cash-on-Delivery (14%)\n• 2024: UPI (79%), Cards (13%), Cash-on-Delivery (8%)\n\nSurvey of 4,000 small merchants noted 86% experienced faster checkout times, while 19% reported occasional connectivity glitches in semi-urban pockets.`,
      subQuestions: [
        {
          id: 'c1-1',
          label: '(i)',
          prompt: 'By how many percentage points did UPI share increase from 2020 to 2024?',
          marks: 1,
          options: ['37 percentage points', '22 percentage points', '15 percentage points', '42 percentage points'],
          correctOptionIndex: 0,
          answer: '79% − 42% = 37 percentage points.',
        },
        {
          id: 'c1-2',
          label: '(ii)',
          prompt: 'Which payment mode recorded the sharpest decline between 2020 and 2024?',
          marks: 1,
          options: ['Cards (fell by 21 points)', 'Cash-on-Delivery (fell by 16 points)', 'UPI', 'Both rose equally'],
          correctOptionIndex: 0,
          answer: 'Cards dropped from 34% to 13% (a 21-point decline), compared to 16 points for COD.',
        },
        {
          id: 'c1-3',
          label: '(iii)',
          prompt: 'What primary operational benefit did 86% of small merchants report?',
          marks: 2,
          answer: 'Faster checkout times at retail counters.',
        },
        {
          id: 'c1-4',
          label: '(iv)',
          prompt: 'Mention one persistent challenge faced in semi-urban pockets and suggest a practical fix.',
          marks: 2,
          answer: '19% faced occasional internet connectivity glitches; offline/lite UPI modes and stronger rural telecom towers can resolve this.',
        },
        {
          id: 'c1-5',
          label: '(v)',
          prompt: 'What does the steady drop in Cash-on-Delivery (24% → 8%) indicate about consumer trust?',
          marks: 2,
          answer: 'Consumers increasingly trust instant digital verification and QR-based settlements even for small purchases.',
        },
        {
          id: 'c1-6',
          label: '(vi)',
          prompt: 'Total sample size of small merchants surveyed was:',
          marks: 1,
          options: ['4,000', '2,024', '860', '1,900'],
          correctOptionIndex: 0,
          answer: '4,000.',
        },
        {
          id: 'c1-7',
          label: '(vii)',
          prompt: 'In 2024, Cards and Cash-on-Delivery combined accounted for:',
          marks: 1,
          options: ['21%', '36%', '58%', '8%'],
          correctOptionIndex: 0,
          answer: '13% + 8% = 21%.',
        },
      ],
      solution: 'Case-based factual passage key (10 Marks total).',
      markingPoints: ['4 MCQs × 1M = 4M', '3 Short Answers × 2M = 6M', 'Total = 10 Marks'],
    },
  },
  {
    chapter: 'Reading Comprehension (Case-Based Factual)',
    pyqTag: 'CBSE 2024, 2022 Pattern (10M)',
    type: 'case',
    marks: 10,
    primary: {
      prompt: 'Read the environmental study data below and answer the questions:',
      contextBox: `Youth E-Waste Awareness Study (3,000 College & Class 12 Students, 2024):\n• Old Phones Kept Unused in Drawers: 54%\n• Handed Over to Authorised E-Waste Recyclers: 18%\n• Sold / Exchanged Online: 20%\n• Thrown in Regular Household Trash: 8%\n\nKey Finding: 71% of respondents were unaware of their city’s nearest certified e-waste drop-off centre, though 82% expressed willingness to recycle if schools/colleges installed collection bins.`,
      subQuestions: [
        {
          id: 'c2-1',
          label: '(i)',
          prompt: 'What is the most common fate of old phones among surveyed students?',
          marks: 1,
          options: [
            'Kept unused in drawers (54%)',
            'Authorised recycling (18%)',
            'Household trash (8%)',
            'Online exchange (20%)',
          ],
          correctOptionIndex: 0,
          answer: 'Kept unused in drawers (54%).',
        },
        {
          id: 'c2-2',
          label: '(ii)',
          prompt: 'Why is formal e-waste recycling currently low (18%) despite 82% willingness?',
          marks: 2,
          answer: '71% of students are unaware of nearby certified drop-off centres, showing an accessibility and awareness gap.',
        },
        {
          id: 'c2-3',
          label: '(iii)',
          prompt: 'Calculate the percentage of students whose old phones neither reach recyclers nor get exchanged.',
          marks: 1,
          options: ['62% (54% + 8%)', '26%', '74%', '38%'],
          correctOptionIndex: 0,
          answer: '54% (unused) + 8% (trash) = 62%.',
        },
        {
          id: 'c2-4',
          label: '(iv)',
          prompt: 'Why is throwing 8% of phones in household trash hazardous?',
          marks: 2,
          answer: 'Electronics contain toxic heavy metals (lead, mercury, lithium) that leach into soil and groundwater.',
        },
        {
          id: 'c2-5',
          label: '(v)',
          prompt: 'Suggest one actionable campus initiative backed by the survey data.',
          marks: 2,
          answer: 'Install clearly labelled e-waste collection bins inside schools and colleges, as 82% of students are willing to use them.',
        },
        {
          id: 'c2-6',
          label: '(vi)',
          prompt: 'How many students in the sample of 3,000 recycle through authorised centres?',
          marks: 1,
          options: ['540 students', '300 students', '600 students', '240 students'],
          correctOptionIndex: 0,
          answer: '18% of 3,000 = 540 students.',
        },
        {
          id: 'c2-7',
          label: '(vii)',
          prompt: 'Find the word in the extract that means "certified / officially approved".',
          marks: 1,
          options: ['Authorised', 'Unused', 'Willingness', 'Household'],
          correctOptionIndex: 0,
          answer: 'Authorised.',
        },
      ],
      solution: '10-Mark Case-Based Passage Marking Scheme.',
      markingPoints: ['4 MCQs × 1M = 4M', '3 Short Answers × 2M = 6M', 'Total = 10 Marks'],
    },
  },
];

const ENG_WRITING_Q3_POOL: PoolQuestion[] = [
  {
    chapter: 'Creative Writing - Notice',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'You are Aarav/Ananya, Cultural Secretary of Sunshine Public School, Delhi. Draft a Notice (50 words) informing Class XI–XII students about an Inter-School Debate Competition on "AI in Classrooms" and inviting registrations.',
      solution: `[Boxed Format Required]\nSUNSHINE PUBLIC SCHOOL, DELHI\nNOTICE\n12 October 2025\nINTER-SCHOOL DEBATE COMPETITION\nStudents of Classes XI–XII are informed that an Inter-School Debate Competition on "AI in Classrooms" will be held on 25 October 2025 at 10:00 a.m. in the School Auditorium. Interested speakers must register with the undersigned by 18 October 2025.\nAarav\n(Cultural Secretary)`,
      markingPoints: [
        'Format (1 mark): Box, Name of Issuing Authority, NOTICE, Date, Heading, Signature & Designation.',
        'Content (2 marks): Event, Date/Time/Venue, Target group, Deadline.',
        'Accuracy/Expression (1 mark): Within 50 words, formal third-person tone.',
      ],
    },
    orChoice: {
      prompt:
        'You are the President of the RWA, Green Park Extension. Draft a Notice (50 words) informing residents about a scheduled 6-hour water supply shutdown for overhead tank cleaning.',
      solution: `[Boxed Format]\nRESIDENTS WELFARE ASSOCIATION, GREEN PARK EXTN.\nNOTICE\n14 November 2025\nWATER SUPPLY SHUTDOWN\nResidents are hereby informed that water supply will remain suspended on Sunday, 16 November 2025, from 10:00 a.m. to 4:00 p.m. for annual cleaning of overhead tanks. Kindly store sufficient water in advance. Inconvenience is regretted.\nR.K. Sharma\n(President, RWA)`,
      markingPoints: ['Format: 1M | Content: 2M | Expression: 1M (Total 4M).'],
    },
  },
  {
    chapter: 'Creative Writing - Notice',
    pyqTag: 'CBSE 2024, 2022 (Repeated 4x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'As Sports Captain of St. Xavier’s School, draft a Notice (50 words) inviting entries for Annual Athletics Meet trials.',
      solution: `[Boxed Format]\nST. XAVIER’S SCHOOL\nNOTICE\n05 November 2025\nTRIALS FOR ANNUAL ATHLETICS MEET\nSelection trials for Track & Field events for the Annual Athletics Meet will be held on 12 November 2025 from 3:00 p.m. at the School Sports Ground. Interested students of Classes IX–XII should submit their names to the PE Department by 9 November.\nKabir Mehta\n(Sports Captain)`,
      markingPoints: ['Format: 1M | Content: 2M | Expression: 1M (Total 4M).'],
    },
  },
];

const ENG_WRITING_Q4_POOL: PoolQuestion[] = [
  {
    chapter: 'Creative Writing - Invitation & Reply',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'short',
    marks: 4,
    primary: {
      prompt:
        'Draft a formal printed card Invitation on behalf of Principal, Delhi Public School, Noida, inviting parents to the Annual Prize Distribution Function (50 words).',
      solution: `[Boxed Card Format, Third Person]\nThe Principal, Staff and Students of\nDELHI PUBLIC SCHOOL, NOIDA\ncordially invite you to their\nANNUAL PRIZE DISTRIBUTION FUNCTION\non Saturday, 22 November 2025 at 5:00 p.m.\nin the School Auditorium.\nSh. R.N. Verma (IAS) has kindly consented to be the Chief Guest.\nRSVP: Principal (0120-245XXXX) | Entry by Card Only.`,
      markingPoints: [
        'Format (1 mark): Box, Card layout, RSVP.',
        'Content (2 marks): Host, Occasion, Date/Time/Venue, Chief Guest.',
        'Expression (1 mark): Formal third-person phrasing.',
      ],
    },
    orChoice: {
      prompt:
        'You are Dr. Neha Verma. You have been invited as Chief Guest at a Science Exhibition at Vidya Mandir School, but cannot attend due to an urgent medical conference. Write a formal reply declining the invitation (50 words).',
      solution: `B-42, Vasant Vihar\nNew Delhi\n10 November 2025\n\nDear Principal,\nThank you for your gracious invitation to preside as Chief Guest at the Science Exhibition on 18 November 2025. However, I regret my inability to attend due to an unavoidable national medical conference in Mumbai. I extend my best wishes for a grand event.\nYours sincerely,\nDr. Neha Verma`,
      markingPoints: ['Format: 1M | Content (Thanks + Regret + Specific Reason): 2M | Expression: 1M.'],
    },
  },
];

const ENG_WRITING_Q5_POOL: PoolQuestion[] = [
  {
    chapter: 'Creative Writing - Letter to Editor / Job Application',
    pyqTag: 'CBSE 2024, 2023, 2019 (Guaranteed 5M PYQ)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        'You are Rohan/Roshni of 14, Mall Road, Shimla. Write a Letter to the Editor of a national daily expressing concern over rising screen addiction and sleep deprivation among teenagers and suggesting practical remedies (120–150 words).',
      solution: `14, Mall Road\nShimla\n\n12 November 2025\n\nThe Editor\nThe Hindustan Times\nNew Delhi\n\nSubject: Growing Screen Addiction and Sleep Deprivation Among Teenagers\n\nSir/Madam,\nThrough the columns of your esteemed newspaper, I wish to draw attention to the alarming rise in late-night smartphone usage among adolescents. Blue-light exposure and compulsive scrolling have severely disrupted teenage sleep cycles, causing daytime fatigue, anxiety, and declining academic concentration.\n\nWhile digital literacy is vital, unchecked screen time must be curbed. Parents should enforce device-free dining and bedroom zones after 10 p.m., while schools must promote outdoor sports, peer clubs, and digital wellness workshops. Collective vigilance can help youth reclaim healthy sleep and balanced lives.\n\nYours sincerely,\nRohan`,
      markingPoints: [
        'Format (1 mark): Sender address, Date, Receiver, Subject, Salutation, Sign-off.',
        'Content (2 marks): Problem causes, impacts, and 2–3 constructive suggestions.',
        'Expression & Accuracy (2 marks): Coherence, formal register, 120–150 words.',
      ],
    },
    orChoice: {
      prompt:
        'You are Aman/Aditi, B.Com (Hons.), applying for the post of "Accounts Executive" advertised by Horizon Enterprises, Gurugram. Write a formal Job Application with Bio-data (120–150 words).',
      solution: `Cover Letter (Formal) + Bio-data Box containing: Name, Father's Name, DOB, Address, Contact, Educational Qualifications (10th, 12th, B.Com Hons. with %), Experience (2 yrs at ABC Associates), Skills (Tally Prime, GST, Excel), Languages Known, References (2 names), Declaration & Signature.`,
      markingPoints: ['Format (1M) | Content incl. Complete Bio-data (2M) | Expression (2M).'],
    },
  },
];

const ENG_WRITING_Q6_POOL: PoolQuestion[] = [
  {
    chapter: 'Creative Writing - Article / Report',
    pyqTag: 'CBSE 2024, 2022, 2019 (Guaranteed 5M PYQ)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        'Write an Article in 120–150 words on "Empowering Girls Through Vocational & Digital Education" for your school magazine. You are Priya/Pranav.',
      solution: `EMPOWERING GIRLS THROUGH VOCATIONAL & DIGITAL EDUCATION\nBy Priya\n\nTrue national progress remains incomplete unless every girl has access not only to foundational schooling but also to market-ready vocational and digital skills. While enrolment in primary schools has improved significantly, many young women still face barriers when transitioning to financially independent careers.\n\nIntegrating coding, financial literacy, e-commerce, and technical trades into secondary curricula equips girls to participate confidently in the modern economy—even from semi-urban and rural homes. Equally vital are safe transport, scholarships, and mentorship networks. When a girl acquires digital and vocational fluency, she transforms not merely her own livelihood, but the health and aspiration of an entire community.`,
      markingPoints: [
        'Format (1 mark): Catchy Title + Byline.',
        'Content (2 marks): Current context, benefits of vocational/digital skills, actionable steps.',
        'Expression (2 marks): Cohesive paragraphs, fluent vocabulary.',
      ],
    },
    orChoice: {
      prompt:
        'Your school recently organised a Mega Blood Donation & Health Camp. As Student Editor, write a Report in 120–150 words for the school newsletter.',
      solution: `MEGA BLOOD DONATION & HEALTH CAMP ORGANISED\nBy Pranav, Student Editor\nNew Delhi, 18 October 2025: Greenwoods Senior Secondary School, in collaboration with the Indian Red Cross Society, organised a Blood Donation and Free Health Check-up Camp in the school gymnasium from 9:00 a.m. to 3:00 p.m. Over 180 parents, teachers, and alumni volunteered after thorough haemoglobin screening by a team of six doctors. Refreshments and donor certificates were provided, and Class XII NSS volunteers managed registration smoothly. The Principal thanked all donors for upholding civic compassion.`,
      markingPoints: ['Format (Headline, Byline, Date/Place): 1M | Content (Past tense, factual 5Ws): 2M | Expression: 2M.'],
    },
  },
];

const ENG_POETRY_EXTRACT_POOL: PoolQuestion[] = [
  {
    chapter: 'Flamingo Poetry - My Mother at Sixty-Six',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'case',
    marks: 6,
    primary: {
      prompt: 'Read the poetry extract below and answer the six questions (1 mark each):',
      contextBox: `"Driving from my parent’s home to Cochin last Friday morning, I saw my mother, beside me,\ndoze, open mouthed, her face ashen like that of a corpse and realised with pain\nthat she was as old as she looked but soon put that thought away, and looked out at Young Trees sprinting, the merry children spilling out of their homes..."`,
      subQuestions: [
        { id: 'pe1-1', label: '(i)', prompt: 'Identify the poetic device in "her face ashen like that of a corpse".', marks: 1, options: ['Simile', 'Metaphor', 'Oxymoron', 'Alliteration'], correctOptionIndex: 0, answer: 'Simile.' },
        { id: 'pe1-2', label: '(ii)', prompt: 'Why did the poet look out at "Young Trees sprinting"?', marks: 1, options: ['To distract herself from the painful thought of her mother’s mortality', 'To check the road route', 'To admire autumn colours', 'To race the car'], correctOptionIndex: 0, answer: 'To push away the painful thought of her ageing mother.' },
        { id: 'pe1-3', label: '(iii)', prompt: 'What contrast is created by "Young Trees sprinting" and "merry children"?', marks: 1, answer: 'Youthful energy, vitality, and motion contrasted with the mother’s pale, passive old age.' },
        { id: 'pe1-4', label: '(iv)', prompt: 'Name the poet of these lines.', marks: 1, options: ['Kamala Das', 'Pablo Neruda', 'Adrienne Rich', 'John Keats'], correctOptionIndex: 0, answer: 'Kamala Das.' },
        { id: 'pe1-5', label: '(v)', prompt: 'What does "ashen" convey about the mother’s face?', marks: 1, answer: 'Pale, lifeless, and drained of colour like ash.' },
        { id: 'pe1-6', label: '(vi)', prompt: 'Identify the literary device in "Young Trees sprinting".', marks: 1, options: ['Personification', 'Hyperbole', 'Pun', 'Onomatopoeia'], correctOptionIndex: 0, answer: 'Personification (trees described as sprinting).' },
      ],
      solution: '6 × 1 = 6 Marks for accurate poetic comprehension & literary devices.',
      markingPoints: ['1 mark per sub-question (6 × 1 = 6 marks).'],
    },
  },
  {
    chapter: 'Flamingo Poetry - Keeping Quiet',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 4x)',
    type: 'case',
    marks: 6,
    primary: {
      prompt: 'Read the extract from "Keeping Quiet" and answer the six questions:',
      contextBox: `"What I want should not be confused with total inactivity.\nLife is what it is about; I want no truck with death.\nIf we were not so single-minded about keeping our lives moving,\nand for once could do nothing, perhaps a huge silence might interrupt this sadness..."`,
      subQuestions: [
        { id: 'pe2-1', label: '(i)', prompt: 'What does "I want no truck with death" mean?', marks: 1, options: ['The poet does not advocate death or total passivity', 'He dislikes heavy vehicles', 'He supports wars', 'He fears silence'], correctOptionIndex: 0, answer: 'He clarifies that stillness is not death or lifelessness.' },
        { id: 'pe2-2', label: '(ii)', prompt: 'What is the "sadness" Neruda refers to?', marks: 1, answer: 'The sadness of never understanding ourselves and threatening ourselves with death/wars.' },
        { id: 'pe2-3', label: '(iii)', prompt: 'What makes humans "single-minded"?', marks: 1, answer: 'Blind obsession with relentless activity and material progress.' },
        { id: 'pe2-4', label: '(iv)', prompt: 'Name the poet.', marks: 1, options: ['Pablo Neruda', 'Robert Frost', 'Stephen Spender', 'John Keats'], correctOptionIndex: 0, answer: 'Pablo Neruda.' },
        { id: 'pe2-5', label: '(v)', prompt: 'How is "total inactivity" different from the stillness Neruda recommends?', marks: 1, answer: 'Total inactivity equals death, whereas Neruda recommends mindful introspection and quiet renewal.' },
        { id: 'pe2-6', label: '(vi)', prompt: 'Which image later in the poem shows that apparent stillness holds hidden life?', marks: 1, options: ['The Earth under winter/seed dormancy', 'A burning forest', 'A broken clock', 'A stormy sea'], correctOptionIndex: 0, answer: 'The Earth—when everything seems dead in winter, life silently prepares to sprout.' },
      ],
      solution: '6 × 1 = 6 Marks Marking Scheme.',
      markingPoints: ['1 mark per sub-question (6 × 1 = 6 marks).'],
    },
  },
];

const ENG_VISTAS_EXTRACT_POOL: PoolQuestion[] = [
  {
    chapter: 'Vistas - The Third Level',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'case',
    marks: 4,
    primary: {
      prompt: 'Read the extract from *Vistas* and answer the four questions (1 mark each):',
      contextBox: `"Have you ever been there? It’s a wonderful town still, with big old frame houses, huge lawns, and tremendous trees whose branches meet overhead and roof the streets. And in 1894, summer evenings were twice as long, and people sat out on their lawns..."`,
      subQuestions: [
        { id: 've1-1', label: '(i)', prompt: 'Which town is Charley describing here?', marks: 1, options: ['Galesburg, Illinois', 'New Haven', 'London', 'Boston'], correctOptionIndex: 0, answer: 'Galesburg, Illinois.' },
        { id: 've1-2', label: '(ii)', prompt: 'Why did Charley long to buy tickets to 1894 Galesburg?', marks: 1, answer: 'To escape the insecurity, fear, war, and stress of modern life.' },
        { id: 've1-3', label: '(iii)', prompt: 'What prevented him from buying the tickets at the Third Level counter?', marks: 1, answer: 'His modern currency bills were rejected by the clerk as fake.' },
        { id: 've1-4', label: '(iv)', prompt: 'Who wrote "The Third Level"?', marks: 1, options: ['Jack Finney', 'Kalki', 'Pearl S. Buck', 'Susan Hill'], correctOptionIndex: 0, answer: 'Jack Finney.' },
      ],
      solution: '4 × 1 = 4 Marks.',
      markingPoints: ['1 mark per sub-question (4 × 1 = 4 marks).'],
    },
  },
  {
    chapter: 'Vistas - The Tiger King',
    pyqTag: 'CBSE 2024, 2022 (Repeated 3x)',
    type: 'case',
    marks: 4,
    primary: {
      prompt: 'Read the extract from *The Tiger King* and answer the four questions:',
      contextBox: `"The Maharaja sank into gloom. But soon came the happy news which dispelled that gloom. In his own state sheep began to disappear frequently from a hillside village. It was first ascertained that this was not the work of Khader Mian Saheb or Virasami Naicker..."`,
      subQuestions: [
        { id: 've2-1', label: '(i)', prompt: 'Why had the Maharaja sunk into gloom earlier?', marks: 1, answer: 'He had killed 99 tigers and needed just one more tiger to reach 100, yet none could be found.' },
        { id: 've2-2', label: '(ii)', prompt: 'What did the disappearance of sheep suggest?', marks: 1, answer: 'That a tiger was actively roaming near the hillside village.' },
        { id: 've2-3', label: '(iii)', prompt: 'Why were Khader Mian Saheb and Virasami Naicker ruled out?', marks: 1, answer: 'Both were famed for swallowing sheep whole—meaning it had to be a tiger!' },
        { id: 've2-4', label: '(iv)', prompt: 'What literary tone dominates Kalki’s story?', marks: 1, options: ['Satire and dramatic irony', 'Pure tragedy', 'Scientific realism', 'Pastoral romance'], correctOptionIndex: 0, answer: 'Satire and dramatic irony.' },
      ],
      solution: '4 × 1 = 4 Marks.',
      markingPoints: ['1 mark per sub-question.'],
    },
  },
];

const ENG_FLAMINGO_PROSE_EXTRACT_POOL: PoolQuestion[] = [
  {
    chapter: 'Flamingo Prose - The Last Lesson',
    pyqTag: 'CBSE 2024, 2023, 2019 (Repeated 5x)',
    type: 'case',
    marks: 6,
    primary: {
      prompt: 'Read the extract from *The Last Lesson* and answer the six questions:',
      contextBox: `"My children, this is the last lesson I shall give you. The order has come from Berlin to teach only German in the schools of Alsace and Lorraine. The new master comes tomorrow. This is your last French lesson. I want you to be very attentive."`,
      subQuestions: [
        { id: 'fp1-1', label: '(i)', prompt: 'Who is the speaker and how did these words strike Franz?', marks: 1, answer: 'M. Hamel; the words felt like a thunderclap to Franz.' },
        { id: 'fp1-2', label: '(ii)', prompt: 'Why had the order come from Berlin?', marks: 1, answer: 'Prussia had defeated France in the Franco-Prussian War (1870–71) and annexed Alsace and Lorraine.' },
        { id: 'fp1-3', label: '(iii)', prompt: 'What regret did Franz immediately feel?', marks: 1, answer: 'Regret for procrastinating his French lessons and chasing birds’ eggs instead of learning.' },
        { id: 'fp1-4', label: '(iv)', prompt: 'Why were village elders sitting on the back benches?', marks: 1, options: ['To thank M. Hamel for 40 years of service and honour their mother tongue', 'To supervise Franz', 'To learn German', 'To protest against the mayor'], correctOptionIndex: 0, answer: 'To pay respect to M. Hamel and express sorrow for neglecting school.' },
        { id: 'fp1-5', label: '(v)', prompt: 'What does M. Hamel call the French language later in his lesson?', marks: 1, options: ['The most beautiful, clearest, and most logical language in the world', 'A dying dialect', 'Harder than German', 'Unnecessary for farmers'], correctOptionIndex: 0, answer: 'The most beautiful, clearest, and most logical language.' },
        { id: 'fp1-6', label: '(vi)', prompt: 'Author of "The Last Lesson" is:', marks: 1, options: ['Alphonse Daudet', 'Anees Jung', 'Selma Lagerlöf', 'Louis Fischer'], correctOptionIndex: 0, answer: 'Alphonse Daudet.' },
      ],
      solution: '6 × 1 = 6 Marks.',
      markingPoints: ['1 mark per sub-question (6 × 1 = 6 marks).'],
    },
  },
  {
    chapter: 'Flamingo Prose - Indigo',
    pyqTag: 'CBSE 2024, 2022, 2020 (Repeated 4x)',
    type: 'case',
    marks: 6,
    primary: {
      prompt: 'Read the extract from *Indigo* and answer the six questions:',
      contextBox: `"They thought he would demand repayment in full of the money which they had illegally and deceitfully extorted from the sharecroppers. He asked only 50 per cent. 'There he seemed adamant,' writes Reverend J.Z. Hodge... Thinking probably that he would not give way, the representative of the planters offered to refund to the extent of 25 per cent, and to his amazement Mr. Gandhi took him at his word..."`,
      subQuestions: [
        { id: 'fp2-1', label: '(i)', prompt: 'Why did Gandhi agree to just a 25% refund from British planters?', marks: 1, answer: 'Because the amount of refund mattered less than the fact that landlords had been forced to surrender part of their money and prestige.' },
        { id: 'fp2-2', label: '(ii)', prompt: 'Who was the peasant who brought Gandhi to Champaran?', marks: 1, options: ['Rajkumar Shukla', 'Shukla Prasad', 'Motihari Singh', 'J.B. Kripalani'], correctOptionIndex: 0, answer: 'Rajkumar Shukla.' },
        { id: 'fp2-3', label: '(iii)', prompt: 'What percentage of land were Champaran sharecroppers forced to plant with indigo?', marks: 1, options: ['15%', '25%', '50%', '10%'], correctOptionIndex: 0, answer: '15% (Tinkathia system).' },
        { id: 'fp2-4', label: '(iv)', prompt: 'What long-term impact did the settlement have on Champaran peasants?', marks: 1, answer: 'They gained courage, realised they had rights and defenders, and soon landlords abandoned the estates.' },
        { id: 'fp2-5', label: '(v)', prompt: 'Why did synthetic indigo trigger the crisis?', marks: 1, answer: 'Germany developed synthetic indigo, making natural indigo unprofitable, so planters demanded compensation to release peasants.' },
        { id: 'fp2-6', label: '(vi)', prompt: 'Author of "Indigo" is:', marks: 1, options: ['Louis Fischer', 'William Douglas', 'Asokamitran', 'A.R. Barton'], correctOptionIndex: 0, answer: 'Louis Fischer.' },
      ],
      solution: '6 × 1 = 6 Marks.',
      markingPoints: ['1 mark per sub-question (6 × 1 = 6 marks).'],
    },
  },
];

const ENG_Q10_POOL: PoolQuestion[] = [
  {
    chapter: 'Flamingo Short Answers (5 × 2 = 10M)',
    pyqTag: 'CBSE 2024, 2023, 2019 (Most Repeated PYQs)',
    type: 'short',
    marks: 10,
    primary: {
      prompt: 'Answer ANY FIVE of the following six questions in 40–50 words each (2 marks each):',
      subQuestions: [
        {
          id: 'fl-s1',
          label: '(i)',
          prompt: 'Why did the peddler sign himself as "Captain von Stahle" at the end of *The Rattrap*?',
          marks: 2,
          answer: 'Edla Willmansson treated him with the dignity and respect due to a real Captain despite knowing the truth. Her kindness awakened his conscience, giving him the strength to raise himself to that noble status.',
        },
        {
          id: 'fl-s2',
          label: '(ii)',
          prompt: 'How did Douglas finally conquer his old terror of water in *Deep Water*?',
          marks: 2,
          answer: 'After methodical training with an instructor, Douglas tested himself by swimming across Lake Wentworth and Warm Lake alone, laughing at the residual fear ("Well, Mr. Terror, what do you think you can do to me?").',
        },
        {
          id: 'fl-s3',
          label: '(iii)',
          prompt: 'Explain the irony in Saheb-e-Alam’s name in *Lost Spring*.',
          marks: 2,
          answer: '"Saheb-e-Alam" means Lord of the Universe, yet ironically the barefoot ragpicker scours Delhi garbage heaps for survival and loses even his carefree freedom upon taking a tea-stall job.',
        },
        {
          id: 'fl-s4',
          label: '(iv)',
          prompt: 'What does Keats mean by "A thing of beauty is a joy forever"?',
          marks: 2,
          answer: 'Its loveliness never fades into nothingness; instead, beauty offers an eternal quiet bower, sweet dreams, and a flowery band binding us to Earth despite gloom and suffering.',
        },
        {
          id: 'fl-s5',
          label: '(v)',
          prompt: 'What was "the childish longing" referred to in Robert Frost’s *A Roadside Stand*?',
          marks: 2,
          answer: 'The rural stand-owners’ futile, childlike hope that a passing city car would stop to buy their wild berries or squash and bring some city cash into their lives.',
        },
        {
          id: 'fl-s6',
          label: '(vi)',
          prompt: 'Why did Aunt Jennifer’s fingers "flutter through her wool"?',
          marks: 2,
          answer: 'Her hands trembled due to lifelong fear, emotional trauma, and the heavy burden of Uncle’s wedding band in an oppressive marriage.',
        },
      ],
      solution: '5 × 2 = 10 Marks (1 mark Content + 1 mark Expression per question).',
      markingPoints: ['2 marks for each of any 5 correctly answered questions (5 × 2 = 10 marks).'],
    },
  },
  {
    chapter: 'Flamingo Short Answers (5 × 2 = 10M)',
    pyqTag: 'CBSE 2024, 2022, 2020 (Most Repeated PYQs)',
    type: 'short',
    marks: 10,
    primary: {
      prompt: 'Answer ANY FIVE of the following six questions in 40–50 words each (2 marks each):',
      subQuestions: [
        {
          id: 'fl2-s1',
          label: '(i)',
          prompt: 'Why did Franz think M. Hamel’s iron ruler was "cranky" earlier, and how did his view change on the last day?',
          marks: 2,
          answer: 'Earlier Franz feared M. Hamel’s strictness and iron ruler; on the last day, seeing M. Hamel’s dignity and quiet sorrow over losing French, Franz forgot his ruler and felt deep respect and empathy.',
        },
        {
          id: 'fl2-s2',
          label: '(ii)',
          prompt: 'Why did Umberto Eco prefer calling himself an academic scholar who writes novels on Sundays (*The Interview*)?',
          marks: 2,
          answer: 'Eco identified primarily as a university professor and scholar of semiotics, writing fiction only in spare moments ("interstices") to reach a wider audience.',
        },
        {
          id: 'fl2-s3',
          label: '(iii)',
          prompt: 'What made Kothamangalam Subbu indispensable at Gemini Studios (*Poets and Pancakes*)?',
          marks: 2,
          answer: 'Subbu was cheerful, loyal, endlessly resourceful in filmmaking ideas, a gifted poet, and an accomplished actor who effortlessly solved the Boss’s creative hurdles.',
        },
        {
          id: 'fl2-s4',
          label: '(iv)',
          prompt: 'Why did Sophie choose her brother Geoff as the confidant for her secret about Danny Casey (*Going Places*)?',
          marks: 2,
          answer: 'Geoff’s quiet reserve symbolised an exotic, unknown adult world beyond Sophie’s dull home, and she trusted him not to mock or dismiss her dreams immediately.',
        },
        {
          id: 'fl2-s5',
          label: '(v)',
          prompt: 'What does Kamala Das’s parting smile at the airport signify (*My Mother at Sixty-Six*)?',
          marks: 2,
          answer: 'Her repeated smile hides her agonising fear of losing her frail mother forever, offering reassurance and hope ("See you soon, Amma") even amidst silent grief.',
        },
        {
          id: 'fl2-s6',
          label: '(vi)',
          prompt: 'How do Aunt Jennifer’s embroidered tigers differ from Aunt Jennifer herself?',
          marks: 2,
          answer: 'Aunt Jennifer is timid, terrified, and trapped in patriarchal constraints, whereas her prancing tigers are fearless, proud, chivalric, and immortalised in art.',
        },
      ],
      solution: '5 × 2 = 10 Marks.',
      markingPoints: ['2 marks for each of any 5 correctly answered questions (5 × 2 = 10 marks).'],
    },
  },
];

const ENG_Q11_POOL: PoolQuestion[] = [
  {
    chapter: 'Vistas Short Answers (2 × 2 = 4M)',
    pyqTag: 'CBSE 2024, 2022, 2019 (Most Repeated PYQs)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Answer ANY TWO of the following three questions in 40–50 words each (2 marks each):',
      subQuestions: [
        {
          id: 'vi-s1',
          label: '(i)',
          prompt: 'Why is Antarctica the ideal place to study Earth’s past, present, and future (*Journey to the End of the Earth*)?',
          marks: 2,
          answer: 'Its untouched ice-cores hold half-million-year-old carbon records of past climates, its collapsing ice shelves reveal present warming, and its simple ecosystem demonstrates how tiny shifts cascade globally.',
        },
        {
          id: 'vi-s2',
          label: '(ii)',
          prompt: 'What dilemma did Dr. Sadao face on finding the wounded American prisoner of war (*The Enemy*)?',
          marks: 2,
          answer: 'As a patriotic Japanese citizen during wartime, he was duty-bound to hand the enemy soldier over; as a doctor sworn to save lives, he could not leave a bleeding man to die.',
        },
        {
          id: 'vi-s3',
          label: '(iii)',
          prompt: 'How did Mr. Lamb transform Derry’s bitter attitude toward life (*On the Face of It*)?',
          marks: 2,
          answer: 'Mr. Lamb, himself having a tin leg, never pitied Derry. Through his garden metaphor (weeds vs flowers) and open friendship, he taught Derry to stop fearing others’ stares and embrace the world.',
        },
      ],
      solution: '2 × 2 = 4 Marks.',
      markingPoints: ['2 marks for each of any 2 answers (2 × 2 = 4 marks).'],
    },
  },
  {
    chapter: 'Vistas Short Answers (2 × 2 = 4M)',
    pyqTag: 'CBSE 2024, 2023, 2021 (Most Repeated PYQs)',
    type: 'short',
    marks: 4,
    primary: {
      prompt: 'Answer ANY TWO of the following three questions in 40–50 words each (2 marks each):',
      subQuestions: [
        {
          id: 'vi2-s1',
          label: '(i)',
          prompt: 'What was Sam’s letter inside Charley’s grandfather’s first-day cover (*The Third Level*)?',
          marks: 2,
          answer: 'Sam, Charley’s psychiatrist friend, wrote from 1894 Galesburg confirming the Third Level was real and urging Charley and Louisa to keep looking for it.',
        },
        {
          id: 'vi2-s2',
          label: '(ii)',
          prompt: 'How did the General react when Dr. Sadao confessed about sheltering the American POW?',
          marks: 2,
          answer: 'Selfishly reliant on Sadao’s surgical skill for his own health, the General promised to send private assassins to kill the soldier silently, though he later forgot due to illness.',
        },
        {
          id: 'vi2-s3',
          label: '(iii)',
          prompt: 'Why did the Maharaja’s Dewan secretly arrange an old tiger from People’s Park in Madras (*The Tiger King*)?',
          marks: 2,
          answer: 'Fearing he would lose his job when the angry King doubled land taxes after failing to find the 100th tiger, the Dewan brought a docile old tiger and released it in the forest.',
        },
      ],
      solution: '2 × 2 = 4 Marks.',
      markingPoints: ['2 marks for each of any 2 answers (2 × 2 = 4 marks).'],
    },
  },
];

const ENG_Q12_POOL: PoolQuestion[] = [
  {
    chapter: 'Flamingo Long Answer (5M)',
    pyqTag: 'CBSE 2024, 2023, 2020 (Repeated 5x)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        '"Freedom from fear is more important than legal justice for the poor." Discuss how Gandhi’s Champaran episode (*Indigo*) and Mukesh’s resolve (*Lost Spring*) reflect the importance of courage in breaking exploitation (120–150 words).',
      solution: `In *Indigo*, Gandhi realised that courts offered little relief to terror-stricken sharecroppers; the real victory in Champaran was liberating peasants from fear of British planters. Similarly, in *Lost Spring*, Firozabad’s bangle-makers remain trapped in a vicious nexus of sahukars, middlemen, and policemen because they fear organising a cooperative. Yet Mukesh dares to dream of becoming a motor mechanic—breaking generational fatalism. Together, both texts prove that dignity and justice begin only when the oppressed shed fear and assert agency.`,
      markingPoints: [
        'Content (3 marks): Textual links to Champaran fearlessness & Mukesh’s grit.',
        'Expression & Coherence (2 marks): Organised 120–150 word response.',
      ],
    },
    orChoice: {
      prompt:
        'Compare how Sophie (*Going Places*) and the peddler (*The Rattrap*) deal with harsh reality versus daydreaming/illusion (120–150 words).',
      solution: `Sophie escapes her cramped working-class life into glamorous fantasies of owning a boutique and meeting Danny Casey, never confronting her father’s pragmatism or brother Geoff’s silence, leading to inevitable heartbreak. Conversely, the peddler initially views the world cynically as a giant rattrap baiting people with riches—until Edla’s genuine compassion anchors him back into reality and moral redemption.`,
      markingPoints: ['Content: 3M | Expression: 2M (Total 5M).'],
    },
  },
  {
    chapter: 'Flamingo Long Answer (5M)',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 4x)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        'How does William Douglas’s journey in *Deep Water* illustrate the maxim "All we have to fear is fear itself"? Connect it with M. Hamel’s parting message in *The Last Lesson* about holding fast to what matters (120–150 words).',
      solution: `William Douglas’s near-drowning at the YMCA pool left him paralysed by an irrational terror of water that robbed him of joy for years. Through patient instruction, persistence, and deliberate confrontation at Lake Wentworth, he proved that fear survives only until confronted head-on. Similarly, in *The Last Lesson*, M. Hamel urges the people of Alsace to overcome complacency and hold fast to their native language—the key to their prison. Both texts affirm that inner resolve conquers despair and restores human dignity.`,
      markingPoints: ['Content: 3M | Expression: 2M (Total 5M).'],
    },
  },
];

const ENG_Q13_POOL: PoolQuestion[] = [
  {
    chapter: 'Vistas Long Answer (5M)',
    pyqTag: 'CBSE 2024, 2022, 2019 (Repeated 5x)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        '"The Tiger King’s obsession to defeat destiny becomes the very instrument of his doom." Comment on Kalki’s use of dramatic irony and satire on blind power (120–150 words).',
      solution: `Prophesied to die by the 100th tiger, the Maharaja banned tiger hunting in Pratibandapuram, bribed British officials with diamond rings, married purely for tiger-rich forests, and doubled taxes in fury. Ironically, his men secretly killed the 100th weak tiger after he missed it—leaving him falsely victorious. Days later, a sliver from a cheap wooden toy tiger pierced his hand and proved fatal. Through biting satire, Kalki exposes how autocratic rulers squander governance on vanity and cannot outsmart fate.`,
      markingPoints: ['Content (3M): Irony of 100th wooden tiger + satire on governance | Expression (2M).'],
    },
    orChoice: {
      prompt:
        'Both Zitkala-Sa and Bama (*Memories of Childhood*) suffered humiliation as young girls, yet responded with defiance rather than defeat. Elaborate (120–150 words).',
      solution: `Zitkala-Sa resisted forced cultural assimilation at Carlisle Indian School when her long shingled hair—a symbol of dignity—was cut; though overpowered physically, her spirit refused submission. Bama, shocked to discover untouchability in her Tamil village, channelled her anger into disciplined academic excellence following Annan’s advice ("Study with care... people will come to you"). Both memoirs celebrate education and self-respect as weapons against oppression.`,
      markingPoints: ['Content: 3M | Expression: 2M (Total 5M).'],
    },
  },
  {
    chapter: 'Vistas Long Answer (5M)',
    pyqTag: 'CBSE 2024, 2023, 2021 (Repeated 4x)',
    type: 'long',
    marks: 5,
    primary: {
      prompt:
        '"Humanity rises above narrow national prejudices in times of crisis." Justify this statement with reference to Dr. Sadao and Hana in Pearl S. Buck’s *The Enemy* (120–150 words).',
      solution: `Amidst fierce wartime hatred between Japan and the USA, Dr. Sadao and Hana find an injured American soldier washed ashore. Despite risking charges of treason and facing disapproval from their domestic servants who leave in protest, Hana washes the prisoner and Dr. Sadao performs an intricate surgery to extract the bullet. Ultimately, Sadao even arranges a boat, food, and flashlight for Tom’s safe escape. Buck demonstrates that medical ethics and universal human compassion transcend wartime boundaries.`,
      markingPoints: ['Content (3M): Textual details of Sadao & Hana’s moral courage | Expression (2M).'],
    },
  },
];

export const ENGLISH_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `eng-paper-${idx + 1}`;
  const p1 = pickFromPool(ENG_PASSAGE1_POOL, 1, idx, 1)[0];
  const p2 = pickFromPool(ENG_PASSAGE2_POOL, 1, idx, 1)[0];
  const q3 = pickFromPool(ENG_WRITING_Q3_POOL, 1, idx, 1)[0];
  const q4 = pickFromPool(ENG_WRITING_Q4_POOL, 1, idx, 1)[0];
  const q5 = pickFromPool(ENG_WRITING_Q5_POOL, 1, idx, 1)[0];
  const q6 = pickFromPool(ENG_WRITING_Q6_POOL, 1, idx, 1)[0];
  const q7 = pickFromPool(ENG_POETRY_EXTRACT_POOL, 1, idx, 1)[0];
  const q8 = pickFromPool(ENG_VISTAS_EXTRACT_POOL, 1, idx, 1)[0];
  const q9 = pickFromPool(ENG_FLAMINGO_PROSE_EXTRACT_POOL, 1, idx, 1)[0];
  const q10 = pickFromPool(ENG_Q10_POOL, 1, idx, 1)[0];
  const q11 = pickFromPool(ENG_Q11_POOL, 1, idx, 1)[0];
  const q12 = pickFromPool(ENG_Q12_POOL, 1, idx, 1)[0];
  const q13 = pickFromPool(ENG_Q13_POOL, 1, idx, 1)[0];

  const questions = [
    buildQuestion(paperId, 1, 'Section A: Reading Skills (22M)', p1),
    buildQuestion(paperId, 2, 'Section A: Reading Skills (22M)', p2),
    buildQuestion(paperId, 3, 'Section B: Creative Writing (18M)', q3),
    buildQuestion(paperId, 4, 'Section B: Creative Writing (18M)', q4),
    buildQuestion(paperId, 5, 'Section B: Creative Writing (18M)', q5),
    buildQuestion(paperId, 6, 'Section B: Creative Writing (18M)', q6),
    buildQuestion(paperId, 7, 'Section C: Literature (40M)', q7),
    buildQuestion(paperId, 8, 'Section C: Literature (40M)', q8),
    buildQuestion(paperId, 9, 'Section C: Literature (40M)', q9),
    buildQuestion(paperId, 10, 'Section C: Literature (40M)', q10),
    buildQuestion(paperId, 11, 'Section C: Literature (40M)', q11),
    buildQuestion(paperId, 12, 'Section C: Literature (40M)', q12),
    buildQuestion(paperId, 13, 'Section C: Literature (40M)', q13),
  ];

  return {
    id: paperId,
    subjectId: 'english',
    paperNumber: idx + 1,
    title: `English Core — ${meta.titleSuffix}`,
    subtitle: meta.subtitle,
    yearCoverage: meta.yearCoverage,
    difficulty: meta.difficulty,
    maxMarks: 80,
    recommendedMinutes: 180,
    generalInstructions: [
      'The Question Paper contains THREE sections: Reading (22 Marks), Creative Writing Skills (18 Marks), and Literature (40 Marks).',
      'Attempt questions based on specific instructions for each part.',
      'Adhere strictly to the word limit (50 words for Notice/Invitation, 120–150 words for Letters/Articles/Long Answers, 40–50 words for Short Answers).',
      'Internal choices (OR) are provided in Section B and Section C.',
    ],
    sections: [
      { name: 'Section A: Reading Skills (22M)', title: 'Section A: Unseen Passages (Q1: 12M, Q2: 10M)', instructions: '22 Marks' },
      { name: 'Section B: Creative Writing (18M)', title: 'Section B: Notice, Invitation, Letter & Article/Report (Q3–Q6)', instructions: '4 + 4 + 5 + 5 = 18 Marks' },
      { name: 'Section C: Literature (40M)', title: 'Section C: Flamingo & Vistas Extracts + Short & Long Qs (Q7–Q13)', instructions: '6 + 4 + 6 + 10 + 4 + 5 + 5 = 40 Marks' },
    ],
    questions,
  };
});
