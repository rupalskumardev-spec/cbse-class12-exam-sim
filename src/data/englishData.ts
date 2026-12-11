import type { SamplePaper } from '../types/exam';
import { ENG_PASSAGE1_15, ENG_PASSAGE2_15 } from './englishPassages';
import {
  PAPER_META_THEMES,
  buildQuestion,
} from './paperBuilder';
import type { PoolQuestion } from './paperBuilder';

const NOTICE_TOPICS_15 = [
  ['Inter-School Debate Competition on "AI in Classrooms"', 'Cultural Secretary', 'Sunshine Public School, Delhi'],
  ['Annual Athletics Meet Selection Trials', 'Sports Captain', 'St. Xavier’s School, Pune'],
  ['Educational Excursion to Jaipur & Udaipur', 'Head Boy / Head Girl', 'Kendriya Vidyalaya, Noida'],
  ['Cleanliness & Zero-Waste Campus Drive', 'Eco Club Secretary', 'Greenwood Senior Secondary School'],
  ['Lost Wristwatch / Geometry Box in School Auditorium', 'Student of Class XII-A', 'Modern Academy, Jaipur'],
  ['Inter-House Quiz & Science Exhibition', 'Science Club Convenor', 'Delhi Public School, Gurugram'],
  ['Free Eye & Dental Check-up Camp for Students', 'Medical Room In-charge', 'Lotus Valley School, Lucknow'],
  ['Summer Coding & Robotics Workshop Registration', 'Computer Club President', 'Ryan International School'],
  ['6-Hour Water Supply Shutdown for Tank Cleaning', 'President, RWA', 'Green Park Extension, New Delhi'],
  ['Book Donation Drive for Rural School Libraries', 'Librarian / Head Girl', 'Bal Bharati School, Bhopal'],
  ['Career Counselling Session for Class XII Streams', 'Academic Coordinator', 'Heritage Public School, Chandigarh'],
  ['Auditions for Annual School Drama Festival', 'Dramatics Secretary', 'Springdales School, Delhi'],
  ['Mandatory Submission of Board Exam Practical Files', 'Exam In-charge', 'Tagore Public School, Surat'],
  ['Traffic Safety & Helmet Awareness Rally', 'NSS Programme Officer', 'DAV Senior Secondary School'],
  ['Annual Alumni Meet & Felicitation Ceremony', 'Secretary, Alumni Cell', 'National Public School, Bengaluru'],
];

const INVITATION_TOPICS_15 = [
  ['Annual Prize Distribution Function (Formal Card)', 'Principal, DPS Noida', 'Chief Guest: Sh. R.N. Verma (IAS)'],
  ['Golden Jubilee Celebrations of School (Formal Card)', 'Principal & Staff, Vidya Mandir', 'Chief Guest: Dr. Meera Iyer'],
  ['Inauguration of New AI & Robotics Lab (Formal Card)', 'Director, Modern Academy', 'Chief Guest: Prof. S. Kulkarni'],
  ['Sister’s Wedding Ceremony (Informal Letter)', 'Rohan/Roshni', 'Inviting close friend Kabir to Dehradun'],
  ['25th Wedding Anniversary Dinner (Informal Card)', 'Mr. & Mrs. Malhotra', 'Inviting close relatives & friends'],
  ['Annual Sports Day & March Past (Formal Card)', 'Principal, St. Paul’s School', 'Chief Guest: Olympic Medallist'],
  ['Housewarming Lunch at New Residence (Informal)', 'Ananya Sharma', 'Inviting friend Priya to Vasant Kunj'],
  ['Formal Reply Declining Science Exhibition Chief Guest Invite', 'Dr. Neha Verma', 'Prior medical conference in Mumbai'],
  ['Formal Reply Accepting Inter-School Debate Judge Invite', 'Prof. Arvind Rao', 'Confirming arrival at 9:30 a.m.'],
  ['Informal Reply Declining Friend’s Birthday Party', 'Kabir Mehta', 'Scheduled JEE/Board mock camp'],
  ['Book Launch of School Literary Anthology (Formal Card)', 'Editor & Principal', 'Chief Guest: Noted Author'],
  ['Valedictory Ceremony for Class XII Farewell (Formal)', 'Class XI Students & Principal', 'School Auditorium at 4:00 p.m.'],
  ['Music & Classical Dance Evening (Formal Card)', 'Cultural Wing, Heritage School', 'Padma Shri Guest Artist'],
  ['Formal Reply Declining RWA Plantation Drive Invite', 'Municipal Commissioner', 'Outstation official tour'],
  ['Informal Reply Accepting Cousin’s Graduation Party', 'Riya Kapoor', 'Excited to attend this Saturday'],
];

const LETTER_TOPICS_15 = [
  ['Rising screen addiction & sleep deprivation among teenagers', 'Letter to Editor'],
  ['Frequent traffic congestion and broken footpaths near schools', 'Letter to Editor'],
  ['Need to expand public parks and urban tree cover against heatwaves', 'Letter to Editor'],
  ['Urgent need for vocational & skill-based training in senior schools', 'Letter to Editor'],
  ['Dangers of unregulated noise pollution during late-night events', 'Letter to Editor'],
  ['Promoting e-waste collection drives in residential colonies', 'Letter to Editor'],
  ['Encouraging youth participation in sports and mental wellness clubs', 'Letter to Editor'],
  ['Concern over single-use plastic littering around tourist heritage sites', 'Letter to Editor'],
  ['Applying for the post of "Accounts Executive" at Horizon Enterprises', 'Job Application + Bio-data'],
  ['Applying for the post of "PGT Computer Science" at Sunrise Academy', 'Job Application + Bio-data'],
  ['Applying for the post of "Marketing Trainee" at Apex Retail Ltd.', 'Job Application + Bio-data'],
  ['Applying for the post of "Junior Content Editor" at Civic Press', 'Job Application + Bio-data'],
  ['Need for better pedestrian crossings and road safety awareness', 'Letter to Editor'],
  ['Rising mental stress among board examinees & role of school counsellors', 'Letter to Editor'],
  ['Applying for the post of "Assistant Librarian" at National Heritage Trust', 'Job Application + Bio-data'],
];

const ARTICLE_TOPICS_15 = [
  ['Empowering Girls Through Vocational & Digital Education', 'Article'],
  ['Artificial Intelligence in Classrooms: Tool or Crutch?', 'Article'],
  ['Importance of Financial Literacy for High-School Students', 'Article'],
  ['Sustainable Lifestyle: Small Habits That Heal the Planet', 'Article'],
  ['Mental Health & Exam Resilience Among Adolescents', 'Article'],
  ['Why Public Libraries Still Matter in the Smartphone Era', 'Article'],
  ['Role of Youth in Preserving India’s Cultural Heritage', 'Article'],
  ['Healthy Eating vs Ultra-Processed Fast Food Among Teens', 'Article'],
  ['Mega Blood Donation & Health Check-up Camp at School', 'Report'],
  ['Annual Science & Innovation Exhibition Organised on Campus', 'Report'],
  ['Inter-School Clean River & Tree Plantation Drive', 'Report'],
  ['Cyber Safety & Anti-Phishing Awareness Workshop', 'Report'],
  ['Annual Cultural Fest "Udaan 2025" Celebrated with Gusto', 'Report'],
  ['Road Safety & First-Aid Training Camp for Senior Students', 'Report'],
  ['Career Guidance & University Fair Held for Class XII', 'Report'],
];

const POETRY_EXTRACTS_5 = [
  {
    poem: 'My Mother at Sixty-Six (Kamala Das)',
    text: '"Driving from my parent’s home to Cochin last Friday morning, I saw my mother, beside me, doze, open mouthed, her face ashen like that of a corpse... and looked out at Young Trees sprinting, the merry children spilling out of their homes..."',
    qs: [
      ['Poetic device in "face ashen like that of a corpse":', ['Simile', 'Metaphor', 'Oxymoron', 'Pun'], 'Simile.'],
      ['Why did the poet look out at "Young Trees sprinting"?', ['To distract herself from the painful thought of her mother’s mortality', 'To race the car', 'To count trees', 'To avoid traffic'], 'To escape the painful realisation of her mother’s ageing.'],
      ['Poetic device in "Young Trees sprinting":', ['Personification', 'Hyperbole', 'Alliteration', 'Irony'], 'Personification.'],
      ['Name the poet:', ['Kamala Das', 'Pablo Neruda', 'Adrienne Rich', 'John Keats'], 'Kamala Das.'],
      ['What does "ashen" signify?', 'Pale, lifeless, and grey like ash.'],
      ['Contrast between "mother" and "merry children":', 'Passive old age and frailty contrasted with vibrant, energetic youth.'],
    ],
  },
  {
    poem: 'Keeping Quiet (Pablo Neruda)',
    text: '"What I want should not be confused with total inactivity. Life is what it is about; I want no truck with death. If we were not so single-minded about keeping our lives moving, and for once could do nothing, perhaps a huge silence might interrupt this sadness..."',
    qs: [
      ['"I want no truck with death" means:', ['The poet does not advocate death or total lifelessness', 'He dislikes heavy trucks', 'He supports war', 'He fears quietness'], 'Stillness is mindful introspection, not death.'],
      ['What makes humans "single-minded"?', ['Obsession with relentless material progress and activity', 'Love for silence', 'Sleeping early', 'Helping neighbours'], 'Relentless obsession with keeping lives moving.'],
      ['Name the poet:', ['Pablo Neruda', 'Robert Frost', 'John Keats', 'Kamala Das'], 'Pablo Neruda.'],
      ['Which teacher later in the poem shows life continues under apparent stillness?', ['The Earth', 'The Ocean', 'The Sun', 'A Mountain'], 'The Earth during winter dormancy.'],
      ['What is the "sadness" Neruda refers to?', 'Never understanding ourselves and threatening humanity with destruction.'],
      ['How can a "huge silence" help humanity?', 'By pausing frantic haste so we introspect and cultivate universal brotherhood.'],
    ],
  },
  {
    poem: 'A Thing of Beauty (John Keats)',
    text: '"A thing of beauty is a joy forever: Its loveliness increases; it will never pass into nothingness; but will keep a bower quiet for us, and a sleep full of sweet dreams, and health, and quiet breathing."',
    qs: [
      ['What does "never pass into nothingness" imply?', ['True beauty is eternal and never fades away', 'Beauty vanishes quickly', 'Beauty costs money', 'Sleep lasts forever'], 'True beauty remains immortal and ever-increasing.'],
      ['What is a "bower" here?', ['A pleasant shady shelter under trees', 'A tall palace', 'A noisy street', 'A stormy sea'], 'A peaceful shady grove/shelter.'],
      ['Name the poet:', ['John Keats', 'Pablo Neruda', 'Robert Frost', 'Adrienne Rich'], 'John Keats.'],
      ['Which phrase shows beauty’s calming effect on the body?', ['"quiet breathing" and "health"', '"pass into nothingness"', '"despondence"', '"inhuman dearth"'], 'Health and quiet breathing.'],
      ['How does beauty comfort us during "gloomy days"?', 'It weaves a flowery band binding us to Earth and lifts the dark pall from our spirits.'],
      ['Mention two things of beauty Keats lists later in the poem.', 'The sun, the moon, old and young trees, daffodils, clear rills, and musk-rose blooms.'],
    ],
  },
  {
    poem: 'A Roadside Stand (Robert Frost)',
    text: '"The polished traffic passed with a mind ahead, Or if ever aside a moment, then out of sorts At having the landscape marred with the artless paint Of signs that with N turned wrong and S turned wrong..."',
    qs: [
      ['What does "polished traffic" refer to?', ['Wealthy city motorists in sleek cars', 'Freshly painted roads', 'Traffic police', 'Village tractors'], 'Wealthy urban commuters speeding by in polished cars.'],
      ['Why were passing motorists "out of sorts"?', ['Annoyed that rustic signs spoiled the scenic landscape', 'Their cars broke down', 'Goods were too cheap', 'Police fined them'], 'Irritated by clumsy N/S signs marring the scenery.'],
      ['Name the poet:', ['Robert Frost', 'John Keats', 'Pablo Neruda', 'Kamala Das'], 'Robert Frost.'],
      ['Poetic device in "polished traffic":', ['Transferred Epithet', 'Simile', 'Oxymoron', 'Onomatopoeia'], 'Transferred Epithet (people inside are polished/sophisticated).'],
      ['What did the roadside stand owners genuinely hope for?', 'To earn some "city money" by selling wild berries and golden squash.'],
      ['What contrast does Frost highlight?', 'Callous urban indifference versus the desperate economic struggle of rural folk.'],
    ],
  },
  {
    poem: 'Aunt Jennifer’s Tigers (Adrienne Rich)',
    text: '"Aunt Jennifer’s tigers prance across a screen, Bright topaz denizens of a world of green. They do not fear the men beneath the tree; They pace in sleek chivalric certainty."',
    qs: [
      ['Why are the tigers called "bright topaz denizens"?', ['Yellow-golden like topaz gems inhabiting the green forest', 'Because they live in caves', 'Because they are made of stone', 'Because they sleep at noon'], 'Golden-yellow inhabitants of the lush green forest.'],
      ['What does "They do not fear the men beneath the tree" reflect?', ['Bold fearlessness contrasting with Aunt Jennifer’s own terror', 'Hunters have no weapons', 'Tigers live in zoos', 'Men are friends'], 'Fearless confidence unlike Aunt Jennifer’s oppressed life.'],
      ['Name the poet:', ['Adrienne Rich', 'Kamala Das', 'John Keats', 'Robert Frost'], 'Adrienne Rich.'],
      ['Alliteration in the extract:', ['"chivalric certainty" / "prance ... screen"', '"world of green"', '"bright topaz"', '"men beneath"'], 'Chivalric certainty.'],
      ['Why did Aunt Jennifer’s fingers flutter through her wool?', 'Due to lifelong emotional trauma and the heavy burden of Uncle’s wedding band.'],
      ['How will Aunt Jennifer’s tigers survive after her death?', 'Her artistic creation will continue prancing proudly and fearlessly on the tapestry.'],
    ],
  },
];

const VISTAS_EXTRACTS_5 = [
  {
    ch: 'The Third Level (Jack Finney)',
    text: '"Have you ever been there? It’s a wonderful town still, with big old frame houses, huge lawns, and tremendous trees... And in 1894, summer evenings were twice as long, and people sat out on their lawns..."',
    qs: [
      ['Which town is Charley describing?', ['Galesburg, Illinois', 'New Haven', 'Boston', 'Chicago'], 'Galesburg, Illinois.'],
      ['Author of "The Third Level":', ['Jack Finney', 'Kalki', 'Pearl S. Buck', 'Susan Hill'], 'Jack Finney.'],
      ['Why did Charley want tickets to 1894 Galesburg?', 'To escape the anxiety, war fears, and rush of the modern world.'],
      ['Why couldn’t Charley buy the tickets at the counter?', 'His modern currency bills were rejected by the 1894 clerk as fake.'],
    ],
  },
  {
    ch: 'The Tiger King (Kalki)',
    text: '"The Maharaja sank into gloom. But soon came the happy news which dispelled that gloom. In his own state sheep began to disappear frequently from a hillside village. It was first ascertained that this was not the work of Khader Mian Saheb..."',
    qs: [
      ['Why had the Maharaja sunk into gloom?', ['He had killed 99 tigers and could not find the 100th tiger', 'He lost his crown', 'His Dewan resigned', 'He hated hunting'], 'Only one tiger remained to reach 100.'],
      ['Literary tone of Kalki’s story:', ['Satire and dramatic irony', 'Pure tragedy', 'Scientific essay', 'Pastoral myth'], 'Satire and dramatic irony.'],
      ['What did disappearing sheep suggest?', 'A tiger was actively prowling near the hillside village.'],
      ['How did the 100th tiger ironically kill the King?', 'A sliver from a cheap wooden toy tiger pierced his hand and caused fatal infection.'],
    ],
  },
  {
    ch: 'Journey to the End of the Earth (Tishani Doshi)',
    text: '"Students on Ice, the programme I was working with on the Shokalskiy, aims to do exactly this by taking high school students to the ends of the world and providing them with inspiring educational opportunities..."',
    qs: [
      ['Who founded the "Students on Ice" programme?', ['Geoff Green', 'Jack Finney', 'Dr. Sadao', 'Charley'], 'Geoff Green.'],
      ['Why did Geoff Green shift from celebrities to high school students?', ['Students are future policy-makers ready to absorb and act', 'Students paid more', 'Celebrities disliked snow', 'Ships were small'], 'Young minds can absorb, learn, and act on climate change.'],
      ['Name the Russian research vessel:', 'Akademik Shokalskiy.'],
      ['Why is Antarctica ideal to study Earth’s past, present, and future?', 'Its ice-cores preserve half-million-year-old carbon records and reveal current glacial retreat.'],
    ],
  },
  {
    ch: 'The Enemy (Pearl S. Buck)',
    text: '"If we sheltered a white man in our house we should be arrested and if we turned him over as a prisoner, he would certainly die."',
    qs: [
      ['Who spoke these words and about whom?', ['Dr. Sadao about the wounded American POW Tom', 'The General about Sadao', 'Yumi about Hana', 'Takima about soldiers'], 'Dr. Sadao Hoki about the American sailor.'],
      ['Author of "The Enemy":', ['Pearl S. Buck', 'Susan Hill', 'Zitkala-Sa', 'Kalki'], 'Pearl S. Buck.'],
      ['How did the servants react to sheltering the prisoner?', 'Out of fear and patriotic prejudice, they refused to stay and left the household.'],
      ['How did Dr. Sadao finally resolve his moral conflict?', 'He saved Tom’s life surgically and later provided a boat, food, and flashlight for his safe escape.'],
    ],
  },
  {
    ch: 'On the Face of It (Susan Hill)',
    text: '"Look at all those people who are in pain and brave and never cry and never complain and don’t feel sorry for themselves... Think of all those people worse off than you."',
    qs: [
      ['Who is the speaker and who is he advising?', ['Mr. Lamb advising Derry', 'Derry advising his mother', 'Mother advising Lamb', 'Doctor advising Derry'], 'Mr. Lamb advising Derry.'],
      ['Why did Derry avoid people earlier?', ['He felt people stared at or pitied his acid-burnt face', 'He lived abroad', 'He disliked gardens', 'He was deaf'], 'People’s cruel comments and pity made him bitter.'],
      ['What physical disability did Mr. Lamb himself have?', 'He had lost one leg in war and wore a tin leg.'],
      ['Why did Derry return to Mr. Lamb’s garden at the end?', 'Mr. Lamb’s open warmth cured Derry’s fear, inspiring him to stand up to life—though he found Lamb fallen from the ladder.'],
    ],
  },
];

const FLAMINGO_PROSE_EXTRACTS_5 = [
  {
    ch: 'The Last Lesson (Alphonse Daudet)',
    text: '"My children, this is the last lesson I shall give you. The order has come from Berlin to teach only German in the schools of Alsace and Lorraine. The new master comes tomorrow."',
    qs: [
      ['Author of "The Last Lesson":', ['Alphonse Daudet', 'Anees Jung', 'Louis Fischer', 'William Douglas'], 'Alphonse Daudet.'],
      ['Why were village elders on the back benches?', ['To honour M. Hamel’s 40 years of service and mourn neglecting French', 'To supervise exams', 'To learn German', 'To meet Prussian officers'], 'To thank M. Hamel and honour their mother tongue.'],
      ['How does M. Hamel describe French?', ['Most beautiful, clearest, and most logical language', 'Difficult dialect', 'Outdated script', 'Secondary tongue'], 'Most beautiful, clearest, and most logical language.'],
      ['Why had the order come from Berlin?', 'Prussia defeated France (1870–71) and annexed Alsace and Lorraine.'],
      ['What did M. Hamel write on the blackboard at the end?', 'Vive La France!'],
      ['How did these words strike Franz?', 'Like a thunderclap, filling him with sudden regret for procrastinating.'],
    ],
  },
  {
    ch: 'Lost Spring (Anees Jung)',
    text: '"Food is more important for survival than an identity. If at the end of the day we can feed our families and go to bed without an aching stomach, we would rather live here than in the fields that gave us no grain."',
    qs: [
      ['Who gave this explanation to Anees Jung?', ['Women from Seemapuri ragpicker families', 'Firozabad glassmakers', 'Tea-stall owners', 'Factory managers'], 'Seemapuri women living in tattered saris.'],
      ['What does "identity" refer to here?', ['Ration cards permitting voting & grain vs barren village lands', 'School uniforms', 'Passports', 'Bank loans'], 'Ration cards enabling survival in Delhi rather than starving in Dhaka fields.'],
      ['Author of "Lost Spring":', ['Anees Jung', 'Selma Lagerlöf', 'Louis Fischer', 'A.R. Barton'], 'Anees Jung.'],
      ['Irony in Saheb-e-Alam’s name:', ['Means "Lord of the Universe" while he scrounges garbage barefoot', 'He owns a palace', 'He teaches English', 'He drives cars'], 'Means Lord of the Universe yet he is a poor ragpicker.'],
      ['What does garbage mean to children vs elders in Seemapuri?', 'For elders it is daily survival (bread/roof); for children it is wrapped in wonder (finding a rupee).'],
      ['Who dared to break the cycle in Firozabad?', 'Mukesh, who insisted on becoming a motor mechanic.'],
    ],
  },
  {
    ch: 'Deep Water (William Douglas)',
    text: '"I struck at the water as I went down, expending my strength as one in a nightmare fights an irresistible force. I had lost all my breath. My lungs ached, my head throbbed."',
    qs: [
      ['Where did this near-drowning incident occur?', ['YMCA swimming pool in Yakima', 'Warm Lake', 'Lake Wentworth', 'Pacific Ocean'], 'YMCA pool.'],
      ['Author of "Deep Water":', ['William Douglas', 'Louis Fischer', 'Asokamitran', 'Christopher Silvester'], 'William Douglas.'],
      ['Who tossed Douglas into the deep end?', ['A big bruiser of a boy (~18 years old)', 'His swimming coach', 'His father', 'A lifeguard'], 'An eighteen-year-old bully.'],
      ['Famous quote Douglas links his recovery to:', ['"All we have to fear is fear itself" (Roosevelt)', '"Keep moving"', '"Look before you leap"', '"Time heals all"'], 'All we have to fear is fear itself.'],
      ['How did Douglas plan to save himself while sinking?', 'To hit bottom, make a big spring upward like a cork, lie flat, and paddle to the edge.'],
      ['How did he finally confirm his fear was gone?', 'By swimming solo across Lake Wentworth and Warm Lake.'],
    ],
  },
  {
    ch: 'The Rattrap (Selma Lagerlöf)',
    text: '"Since you have been so nice to me all day long, as if I was a captain, I want to be nice to you, in return, as if I was a real captain—for I do not want you to be embarrassed at this Christmas season by a thief."',
    qs: [
      ['Who is the speaker writing this note to?', ['Edla Willmansson', 'The Ironmaster', 'The Old Crofter', 'The Blacksmith'], 'Edla Willmansson.'],
      ['Author of "The Rattrap":', ['Selma Lagerlöf', 'Anees Jung', 'Alphonse Daudet', 'Umberto Eco'], 'Selma Lagerlöf.'],
      ['What did he leave behind inside the small rattrap?', ['Three wrinkled ten-kronor notes stolen from the crofter', 'A gold watch', 'A silver ring', 'Two train tickets'], 'The stolen 30 kronor to be returned to the crofter.'],
      ['Why did Edla insist on letting the peddler stay even after learning his true identity?', ['She felt he deserved one day of peace and Christmas hospitality', 'She needed a factory worker', 'She wanted a reward', 'Her father ordered her'], 'Compassion to give a chased wanderer one day of peace.'],
      ['What metaphor shaped the peddler’s worldview?', 'The whole world is a giant rattrap baiting humans with riches and joys.'],
      ['How did he sign the letter?', '"Captain von Stahle".'],
    ],
  },
  {
    ch: 'Indigo (Louis Fischer)',
    text: '"Thinking probably that he would not give way, the representative of the planters offered to refund to the extent of 25 per cent, and to his amazement Mr. Gandhi took him at his word, thus breaking the deadlock."',
    qs: [
      ['Why did Gandhi accept only 25% refund?', ['Surrendering prestige and admitting wrongdoing mattered more than the money amount', 'Peasants refused 50%', 'Courts forced 25%', 'Indigo prices doubled'], 'Landlords had surrendered part of their money and prestige.'],
      ['Who brought Gandhi to Champaran?', ['Rajkumar Shukla', 'J.B. Kripalani', 'Rajendra Prasad', 'C.F. Andrews'], 'Rajkumar Shukla.'],
      ['Sharecropping arrangement forced on Champaran peasants:', ['15% land under indigo (Tinkathia)', '50% under rice', '10% under cotton', '25% under tea'], '15% of holdings planted with indigo.'],
      ['Author of "Indigo":', ['Louis Fischer', 'William Douglas', 'Alphonse Daudet', 'A.R. Barton'], 'Louis Fischer.'],
      ['Why did landlords demand compensation to release peasants?', 'Germany developed synthetic indigo, making natural indigo unprofitable.'],
      ['What social uplift work did Gandhi organise in Champaran?', 'Primary schools in 6 villages, medical aid (castor oil, quinine, sulphur), and sanitation.'],
    ],
  },
];

export const ENGLISH_PAPERS: SamplePaper[] = PAPER_META_THEMES.map((meta, idx) => {
  const paperId = `eng-paper-${idx + 1}`;

  const q1 = ENG_PASSAGE1_15[idx];
  const q2 = ENG_PASSAGE2_15[idx];

  const [nEvent, nRole, nOrg] = NOTICE_TOPICS_15[idx];
  const q3: PoolQuestion = {
    chapter: 'Creative Writing - Notice',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `You are ${nRole} of ${nOrg}. Draft a Notice in about 50 words regarding: ${nEvent}. Include all necessary details (date, time, venue, contact).`,
      solution: `[Boxed Notice Format]\n${nOrg.toUpperCase()}\nNOTICE\nDate: 15 October 2025\n${nEvent.toUpperCase()}\nAll concerned are informed about ${nEvent}. Interested participants may contact the undersigned with necessary details within 5 days.\nSignature\n(${nRole})`,
      markingPoints: ['Format (Box, Authority, NOTICE, Date, Title, Sign): 1M | Content: 2M | Expression (50 words): 1M.'],
    },
  };

  const [invEvent, invHost, invExtra] = INVITATION_TOPICS_15[idx];
  const q4: PoolQuestion = {
    chapter: 'Creative Writing - Invitation & Reply',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `Draft ${invEvent} on behalf of ${invHost} (${invExtra}) in about 50 words.`,
      solution: `Boxed formal card (third person) or formal/informal letter reply format including host, occasion, date, time, venue, RSVP, and exact purpose within 50 words.`,
      markingPoints: ['Format: 1M | Content: 2M | Expression (50 words): 1M.'],
    },
  };

  const [letTopic, letKind] = LETTER_TOPICS_15[idx];
  const q5: PoolQuestion = {
    chapter: 'Creative Writing - Letter / Job Application',
    pyqTag: `CBSE 2024, 2023 (Paper ${idx + 1})`,
    type: 'long',
    marks: 5,
    primary: {
      prompt: `[Paper ${idx + 1}] Write a ${letKind} (120–150 words) on: ${letTopic}. Invent necessary sender/receiver details.`,
      solution: `Formal Letter Structure: Sender Address, Date, Receiver Address, Subject, Salutation, Body (Intro → Details/Bio-data → Actionable Conclusion), Complimentary Close & Signature.`,
      markingPoints: ['Format: 1M | Content: 2M | Expression & Accuracy: 2M (Total 5M).'],
    },
  };

  const [artTopic, artKind] = ARTICLE_TOPICS_15[idx];
  const q6: PoolQuestion = {
    chapter: 'Creative Writing - Article / Report',
    pyqTag: `CBSE 2024, 2022 (Paper ${idx + 1})`,
    type: 'long',
    marks: 5,
    primary: {
      prompt: `[Paper ${idx + 1}] Write a ${artKind} in 120–150 words on: "${artTopic}". Include a catchy title/headline and byline.`,
      solution: `${artKind} Structure: Title/Headline + Byline${artKind === 'Report' ? ' + Place/Date' : ''}, cohesive 3-paragraph body covering context, key highlights/analysis, and concluding takeaway.`,
      markingPoints: ['Format (Title & Byline): 1M | Content: 2M | Expression & Fluency: 2M.'],
    },
  };

  const pExt = POETRY_EXTRACTS_5[idx % POETRY_EXTRACTS_5.length];
  const pWave = idx < 5 ? '' : ` [Set ${idx + 1} Focus]`;
  const q7: PoolQuestion = {
    chapter: `Flamingo Poetry - ${pExt.poem}`,
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 6M)`,
    type: 'case',
    marks: 6,
    primary: {
      prompt: `Read the poetry extract (${pExt.poem}${pWave}) and answer all six questions:`,
      contextBox: pExt.text,
      subQuestions: pExt.qs.map((item, j) => ({
        id: `pe${idx}-${j}`,
        label: `(${j + 1})`,
        prompt: item[0] as string,
        marks: 1,
        options: Array.isArray(item[1]) ? (item[1] as string[]) : undefined,
        correctOptionIndex: Array.isArray(item[1]) ? 0 : undefined,
        answer: (Array.isArray(item[1]) ? item[2] : item[1]) as string,
      })),
      solution: `6 × 1 = 6 Marks for ${pExt.poem}.`,
      markingPoints: ['1 mark per sub-question (6 × 1 = 6 marks).'],
    },
  };

  const vExt = VISTAS_EXTRACTS_5[(idx + 1) % VISTAS_EXTRACTS_5.length];
  const q8: PoolQuestion = {
    chapter: `Vistas Extract - ${vExt.ch}`,
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 4M)`,
    type: 'case',
    marks: 4,
    primary: {
      prompt: `Read the Vistas extract (${vExt.ch}${pWave}) and answer all four questions:`,
      contextBox: vExt.text,
      subQuestions: vExt.qs.map((item, j) => ({
        id: `ve${idx}-${j}`,
        label: `(${j + 1})`,
        prompt: item[0] as string,
        marks: 1,
        options: Array.isArray(item[1]) ? (item[1] as string[]) : undefined,
        correctOptionIndex: Array.isArray(item[1]) ? 0 : undefined,
        answer: (Array.isArray(item[1]) ? item[2] : item[1]) as string,
      })),
      solution: `4 × 1 = 4 Marks for ${vExt.ch}.`,
      markingPoints: ['1 mark per sub-question (4 × 1 = 4 marks).'],
    },
  };

  const fpExt = FLAMINGO_PROSE_EXTRACTS_5[(idx + 2) % FLAMINGO_PROSE_EXTRACTS_5.length];
  const q9: PoolQuestion = {
    chapter: `Flamingo Prose - ${fpExt.ch}`,
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 6M)`,
    type: 'case',
    marks: 6,
    primary: {
      prompt: `Read the Flamingo prose extract (${fpExt.ch}${pWave}) and answer all six questions:`,
      contextBox: fpExt.text,
      subQuestions: fpExt.qs.map((item, j) => ({
        id: `fp${idx}-${j}`,
        label: `(${j + 1})`,
        prompt: item[0] as string,
        marks: 1,
        options: Array.isArray(item[1]) ? (item[1] as string[]) : undefined,
        correctOptionIndex: Array.isArray(item[1]) ? 0 : undefined,
        answer: (Array.isArray(item[1]) ? item[2] : item[1]) as string,
      })),
      solution: `6 × 1 = 6 Marks for ${fpExt.ch}.`,
      markingPoints: ['1 mark per sub-question (6 × 1 = 6 marks).'],
    },
  };

  const flamingoShortPool = [
    ['Why did the peddler sign himself as "Captain von Stahle" (*The Rattrap*)?', 'Edla’s dignified hospitality awakened his moral conscience to rise to the status of a noble Captain.'],
    ['How did Douglas conquer his residual fear at Lake Wentworth (*Deep Water*)?', 'By swimming across alone and confronting residual panic ("Well, Mr. Terror, what can you do to me?").'],
    ['Explain the irony in Saheb-e-Alam’s name (*Lost Spring*).', 'Means Lord of the Universe, yet he survives by ragpicking and loses his carefree freedom at a tea stall.'],
    ['Why did Aunt Jennifer’s fingers flutter through her wool?', 'Due to lifelong fear and emotional oppression under Uncle’s wedding band.'],
    ['Why did Umberto Eco call himself a university professor who writes novels on Sundays (*The Interview*)?', 'He identified primarily as a semiotics scholar, using spare time ("interstices") for fiction.'],
    ['What made Kothamangalam Subbu indispensable at Gemini Studios (*Poets and Pancakes*)?', 'Cheerful loyalty, limitless filmmaking creativity, poetic skill, and acting talent.'],
    ['Why did Sophie confide her Danny Casey secret to Geoff (*Going Places*)?', 'Geoff’s quiet maturity symbolised an exciting wider world she longed to enter.'],
    ['What was the "childish longing" in *A Roadside Stand*?', 'Rural sellers’ vain hope that a passing city car would stop to buy berries or squash.'],
    ['Why did Franz’s attitude toward M. Hamel’s ruler change on the last day?', 'Seeing M. Hamel’s dignity and sorrow over losing French filled Franz with deep empathy and respect.'],
    ['What does Kamala Das’s parting smile at the airport hide (*My Mother at Sixty-Six*)?', 'Her silent agony and fear of losing her frail mother forever.'],
  ];
  const q10: PoolQuestion = {
    chapter: 'Flamingo Short Answers (5 × 2 = 10M)',
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 10M)`,
    type: 'short',
    marks: 10,
    primary: {
      prompt: `[Paper ${idx + 1}] Answer ANY FIVE of the following six Flamingo questions in 40–50 words each:`,
      subQuestions: Array.from({ length: 6 }, (_, j) => {
        const item = flamingoShortPool[(idx + j) % flamingoShortPool.length];
        return { id: `fs${idx}-${j}`, label: `(${j + 1})`, prompt: item[0], marks: 2, answer: item[1] };
      }),
      solution: '5 × 2 = 10 Marks (1M Content + 1M Expression each).',
      markingPoints: ['2 marks for each of any 5 correct answers = 10 marks.'],
    },
  };

  const vistasShortPool = [
    ['Why is Antarctica ideal to study Earth’s past, present, and future?', 'Ice-cores hold 500,000-year-old carbon records, collapsing shelves show present warming, and simple food chains show global impact.'],
    ['What dilemma did Dr. Sadao face on finding the wounded American POW?', 'Patriotic duty demanded turning the enemy in; medical ethics forbade letting a wounded man die.'],
    ['How did Mr. Lamb help Derry overcome bitterness (*On the Face of It*)?', 'Never pitied him; taught him via his garden metaphor to embrace life without fearing stares.'],
    ['What was inside Sam’s letter in Charley’s grandfather’s first-day cover?', 'Sam wrote from 1894 Galesburg confirming the Third Level was real and urging Charley to keep searching.'],
    ['Why did the Dewan bring an old tiger from People’s Park, Madras?', 'Fearing dismissal when the furious King doubled taxes on failing to find the 100th tiger.'],
    ['How did Zitkala-Sa resist having her hair shingled (*Memories of Childhood*)?', 'She hid under a bed in a dim room and kicked/scratched wildly until overpowered, refusing inward submission.'],
  ];
  const q11: PoolQuestion = {
    chapter: 'Vistas Short Answers (2 × 2 = 4M)',
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 4M)`,
    type: 'short',
    marks: 4,
    primary: {
      prompt: `[Paper ${idx + 1}] Answer ANY TWO of the following three Vistas questions in 40–50 words each:`,
      subQuestions: Array.from({ length: 3 }, (_, j) => {
        const item = vistasShortPool[(idx + j) % vistasShortPool.length];
        return { id: `vs${idx}-${j}`, label: `(${j + 1})`, prompt: item[0], marks: 2, answer: item[1] };
      }),
      solution: '2 × 2 = 4 Marks.',
      markingPoints: ['2 marks for each of any 2 answers = 4 marks.'],
    },
  };

  const longFlamingo = [
    ['"Freedom from fear is more important than legal justice." Discuss using Gandhi’s Champaran struggle and Mukesh (*Lost Spring*).', 'Both texts show liberation from fear (peasant courage in Champaran; Mukesh’s defiance of bangle-making fatalism) is the true foundation of dignity.'],
    ['Compare Sophie (*Going Places*) and the peddler (*The Rattrap*) on illusion versus reality.', 'Sophie stays trapped in escapist fantasies, whereas Edla’s compassion redeems the peddler back into moral reality.'],
    ['How does Douglas (*Deep Water*) prove "All we have to fear is fear itself", echoed by M. Hamel’s call to preserve mother tongue?', 'Methodical courage conquers fear in Douglas; active vigilance protects identity in Alsace.'],
  ];
  const [lfQ, lfA] = longFlamingo[idx % longFlamingo.length];
  const q12: PoolQuestion = {
    chapter: 'Flamingo Long Answer (5M)',
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 5M)`,
    type: 'long',
    marks: 5,
    primary: {
      prompt: `[Paper ${idx + 1}] ${lfQ} (120–150 words)`,
      solution: lfA,
      markingPoints: ['Content: 3M | Expression & Coherence: 2M (Total 5M).'],
    },
  };

  const longVistas = [
    ['"The Tiger King’s obsession with defeating destiny brings his doom." Comment on Kalki’s irony and satire.', 'After killing 99 tigers and thinking he shot the 100th, a tiny sliver from a wooden toy tiger fatally infects him, exposing autocratic vanity.'],
    ['"Humanity transcends wartime prejudices." Justify with Dr. Sadao and Hana in *The Enemy*.', 'Despite risking treason and losing servants, Sadao operates on Tom and arranges his safe escape by boat.'],
    ['Both Zitkala-Sa and Bama (*Memories of Childhood*) respond to discrimination with resilience rather than defeat. Elaborate.', 'Zitkala-Sa refuses spiritual surrender during hair-shingling; Bama channels anger into top academic excellence per Annan’s counsel.'],
  ];
  const [lvQ, lvA] = longVistas[idx % longVistas.length];
  const q13: PoolQuestion = {
    chapter: 'Vistas Long Answer (5M)',
    pyqTag: `CBSE PYQ (Paper ${idx + 1} • 5M)`,
    type: 'long',
    marks: 5,
    primary: {
      prompt: `[Paper ${idx + 1}] ${lvQ} (120–150 words)`,
      solution: lvA,
      markingPoints: ['Content: 3M | Expression & Coherence: 2M (Total 5M).'],
    },
  };

  const questions = [
    buildQuestion(paperId, 1, 'Section A: Reading Skills (22M)', q1),
    buildQuestion(paperId, 2, 'Section A: Reading Skills (22M)', q2),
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
      'Adhere strictly to word limits (50 words for Notice/Invitation, 120–150 words for Letters/Articles/Long Answers, 40–50 words for Short Answers).',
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
