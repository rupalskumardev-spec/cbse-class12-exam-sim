import type { SamplePaper } from '../../types/exam';
import { buildCsvtuPaper } from './btechBuilder';

const ICC_UNITS = [
  'Unit I: Indian Cultural Heritage',
  'Unit II: Sources of Indian Culture & History',
  'Unit III: Philosophy & Salient Features of the Constitution',
  'Unit IV: Union & State Institutions',
  'Unit V: National Development & Recent Trends',
] as const;

export const BTECH_ICC_PAPERS: SamplePaper[] = [
  buildCsvtuPaper({
    idPrefix: 'btech-icc',
    subjectId: 'btech-icc',
    subjectTitle: 'Indian Culture and Constitution',
    code: '3000B05ET046',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: '2_4_4',
    spec: {
      paperNumber: 1,
      focusSubtitle: 'Standard University Level — Cultural Heritage, Historical Sources & Constitutional Institutions',
      units: [
        {
          unitTitle: ICC_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Define Culture and list any four of its key aspects.',
              answer:
                'Culture is the learned, shared, and transmitted complex of beliefs, values, customs, art, morals, knowledge, and habits acquired by members of a society.\nFour key aspects: Language & literature, religion & philosophy, art & architecture, and social customs/traditions.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Differentiate between Culture and Civilisation with suitable examples.',
              answer:
                '1. Meaning: Culture reflects internal values, beliefs, arts, and ideals ("what we are"); Civilisation refers to external material, technological, and urban organization ("what we have").\n2. Measurability: Civilisation can be measured quantitatively (roads, sanitation, literacy, GDP); Culture is qualitative and non-metric.\n3. Advancement & Transmission: Civilisational tools advance cumulatively and transfer easily across societies; Culture is deeply rooted and changes slowly.\n4. Example: Indus Valley’s planned drainage and brick cities show high Civilisation, while classical music, Vedic thought, and festivals reflect Indian Culture.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: "Describe India's cultural contributions to the world in philosophy, science, and arts.",
              answer:
                '1. Philosophy: Upanishadic inquiry, Yoga & meditation, Buddhism, Jainism (Ahimsa), and ideals like "Vasudhaiva Kutumbakam".\n2. Science & Mathematics: Decimal place-value system, concept of zero (Aryabhata/Brahmagupta), Ayurveda & Sushruta’s surgical texts, metallurgy (Delhi Iron Pillar).\n3. Arts & Literature: Sanskrit epics (Ramayana, Mahabharata), Natyashastra (performing arts), Hindustani/Carnatic classical music, Bharatanatyam/Kathak, and Ajanta/Khajuraho temple architecture.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain the traditional and modern concepts of culture with suitable examples.',
              answer:
                'Traditional Culture: Rooted in ancestral customs, oral folklore, agrarian festivals, joint-family values, classical arts, and sacred traditions transmitted across generations (e.g., Pongal/Makar Sankranti harvest rituals, classical guru-shishya parampara).\n\nModern Culture: Dynamic, technology-mediated, urban, and globally interconnected lifestyles emphasizing individual autonomy, digital media, consumerism, and rational/scientific outlook (e.g., OTT streaming, social-media art, blended fusion festivals). Together, Indian culture blends traditional roots with modern adaptation.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'How does numismatics help in decoding Indian history?',
              answer:
                'Numismatics (the study of coins) reveals royal lineages, regnal dates, territorial extent, economic prosperity (metal purity), religious beliefs, and international trade links (e.g., Kushana, Gupta, and Indo-Roman coins).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Present an analysis of the contribution of any two foreign accounts of legendary travelers to India.',
              answer:
                '1. Megasthenes (Indica, c. 300 BCE): Greek ambassador at Chandragupta Maurya’s court; documented Pataliputra’s municipal boards, Mauryan military/revenue administration, and seven-fold occupational division of society.\n2. Hiuen Tsang / Xuanzang (Si-Yu-Ki, 7th c. CE): Chinese Buddhist scholar under Harshavardhana; described Nalanda Mahavihara’s curriculum, Harshavardhana’s charitable assemblies, criminal justice, and thriving trade towns.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: "Define epigraphy and write a note on the contribution of Emperor Ashoka's stone inscriptions in understanding history.",
              answer:
                'Epigraphy is the study of inscriptions engraved on durable surfaces like stone pillars, rocks, caves, and copper plates.\n\nAshoka’s Inscriptions (Major/Minor Rock & Pillar Edicts, mostly Prakrit in Brahmi/Kharosthi scripts):\n1. Define geographical reach of the Mauryan Empire across the subcontinent.\n2. Document the Kalinga War and Ashoka’s transformation toward Dhamma (non-violence, religious tolerance, animal welfare, parental/elder respect).\n3. Record administrative officers (Dhamma Mahamatras) and diplomatic missions abroad.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Analyze the limitations of using oral tradition as a tool for understanding history.',
              answer:
                '1. Chronological Vagueness: Oral legends rarely preserve exact calendar dates or sequential dynasties.\n2. Embellishment & Mythologization: Reciters exaggerate heroic deeds or insert supernatural motifs over centuries.\n3. Memory Alteration & Interpolations: Subsequent generations adapt stories to suit contemporary social norms or patronage.\n4. Lack of Cross-Verification: Without corroboration from archaeology, epigraphy, or coins, oral accounts remain circumstantial.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'When was the Constitution of India adopted by the Constituent Assembly, and when did it come into force?',
              answer:
                'Adopted by the Constituent Assembly on 26 November 1949 (Constitution Day), and came into full force on 26 January 1950 (Republic Day).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Describe any four salient features of the Preamble of the Constitution of India.',
              answer:
                '1. Popular Sovereignty: Begins with "We, the People of India", establishing citizens as the ultimate source of constitutional authority.\n2. Nature of the State: Declares India a Sovereign, Socialist, Secular, Democratic Republic.\n3. Core Objectives: Promises Justice (social, economic, political), Liberty (thought, expression, belief, faith, worship), and Equality (status and opportunity).\n4. Fraternity & National Unity: Promotes brotherhood assuring individual dignity and the unity and integrity of the Nation.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Differentiate between Fundamental Rights and Directive Principles of State Policy (DPSP).',
              answer:
                '1. Nature & Justiciability: Fundamental Rights (Part III, Articles 12–35) are legally enforceable/justiciable via writs (Art. 32/226); DPSPs (Part IV, Articles 36–51) are non-justiciable governance guidelines.\n2. Obligation: Fundamental Rights are mostly negative injunctions restricting State overreach; DPSPs are positive directives asking the State to build welfare policies.\n3. Purpose: Fundamental Rights secure political democracy and individual liberty; DPSPs aim for social and economic democracy.\n4. Suspension: Certain FRs (except Art. 20–21) can be suspended during National Emergency; DPSPs require legislation to take effect.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Write an explanatory note on the roles and powers of the Vice President of India.',
              answer:
                '1. Election & Tenure: Elected indirectly by an Electoral College of all MPs (both Houses of Parliament) for a 5-year term (Article 63–66).\n2. Ex-Officio Chairman of Rajya Sabha (Article 64): Presides over Upper House proceedings, maintains order, decides points of order, and casts a deciding vote in ties.\n3. Acting President (Article 65): Steps in when the President’s office falls vacant due to death, resignation, removal, or temporary absence/illness (up to 6 months until fresh election), exercising full presidential powers.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Briefly state the key powers and functions of the Chief Minister of a state.',
              answer:
                'The Chief Minister is the real executive head of the State Government who leads the Council of Ministers, advises the Governor on appointments and Assembly dissolution, and steers state legislation and policy.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Examine the composition, powers, and functions of the State Legislative Council. How does it differ from the Legislative Assembly?',
              answer:
                'Composition (Vidhan Parishad, Art. 171): Upper House in bicameral states; strength max 1/3rd of Assembly (min 40); members indirectly elected (1/3 local bodies, 1/3 MLAs, 1/12 teachers, 1/12 graduates) + 1/6 Governor-nominated; permanent body with 1/3 retiring every 2 years.\n\nPowers & Differences vs. Legislative Assembly (Vidhan Sabha):\n- Assembly is directly elected by citizens (max 500, min 60) and controls the State Council of Ministers (No-Confidence motion).\n- Council cannot introduce or reject Money Bills (max 14-day delay) and can only delay ordinary bills up to 4 months (3+1), unlike the directly supreme Assembly.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Describe the composition and jurisdiction of a State High Court.',
              answer:
                'Composition (Articles 214–231): Consists of a Chief Justice and additional judges appointed by the President after consulting the CJI and State Governor (holding office till age 62).\n\nJurisdiction:\n1. Original Jurisdiction: Election petitions, revenue/admiralty disputes, and Fundamental Rights enforcement.\n2. Writ Jurisdiction (Article 226): Issues Habeas Corpus, Mandamus, Prohibition, Quo Warranto, and Certiorari for both FRs and ordinary legal rights.\n3. Appellate & Supervisory Jurisdiction: Hears civil/criminal appeals from district courts and supervises all subordinate courts/tribunals (Art. 227) as a Court of Record (Art. 215).',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: '"The High Court is the guardian for the well-being of the people in a state." Elaborate your views.',
              answer:
                '1. Accessible Fundamental Rights Shield (Art. 226): High Courts exercise wider writ jurisdiction than even the Supreme Court (covering both FRs and other legal rights) directly within each state.\n2. Check on Executive & Police Excesses: Quashes arbitrary detention, unlawful administrative orders, and protects marginalized citizens via PILs.\n3. Judicial Review of State Laws: Strikes down unconstitutional state legislation.\n4. Supervision of District Judiciary (Art. 227): Maintains fairness and accountability across trial courts where everyday citizens seek justice.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Explain the doctrine of the Basic Structure of the Indian Constitution.',
              answer:
                'Propounded in Kesavananda Bharati (1973), this doctrine holds that while Parliament can amend the Constitution under Article 368, it cannot alter or destroy its essential core features (supremacy of Constitution, federalism, secularism, democracy, judicial review).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Examine the major electoral reforms introduced in India to ensure free and fair elections.',
              answer:
                '1. Lowering Voting Age (61st Amendment, 1988): Reduced voting age from 21 to 18 years, broadening youth representation.\n2. EVMs & VVPAT: Curbed booth capturing and invalid votes while providing a verifiable paper audit trail.\n3. Mandatory Candidate Disclosures & NOTA: Candidates must declare assets, liabilities, and criminal cases on affidavits; voters gained the "None of the Above" option.\n4. Model Code of Conduct & Expenditure Caps: Strict Election Commission oversight over ruling-party misuse and campaign spending.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Discuss the structural and democratic changes introduced by the 73rd Constitutional Amendment Act, 1992.',
              answer:
                'Gave constitutional status to rural local self-government (Part IX, Articles 243–243O, Eleventh Schedule — 29 subjects):\n1. Three-Tier Uniform Structure: Gram Panchayat (village), Panchayat Samiti (block), and Zila Parishad (district).\n2. Gram Sabha Empowerment: Direct democratic participation of all registered village voters.\n3. Mandatory Regular Elections & State Finance/Election Commissions: Elections every 5 years (within 6 months if dissolved).\n4. Affirmative Reservation: Mandatory minimum 1/3rd seats reserved for women (up to 50% in several states) and proportional SC/ST reservation.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'What is the Concurrent List? Explain how conflicts between Union and State laws are resolved under the Indian Constitution.',
              answer:
                'The Concurrent List (List III, Seventh Schedule — 52 items like education, forests, marriage, criminal law, electricity) contains subjects on which both Parliament and State Legislatures can legislate.\n\nConflict Resolution (Doctrine of Repugnancy — Article 254):\n- General Rule: If a State law clashes with a Central law on a Concurrent subject, the Union (Parliamentary) law prevails and the State law is void to the extent of repugnancy.\n- Exception (Art. 254(2)): If the State law was reserved for and received the President’s assent, it prevails in that State — though Parliament retains authority to later amend or override it.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-icc',
    subjectId: 'btech-icc',
    subjectTitle: 'Indian Culture and Constitution',
    code: '3000B05ET046',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: '2_4_4',
    spec: {
      paperNumber: 2,
      focusSubtitle: 'Heritage & Folklore, President & Governor, Panchayati Raj & NEP 2020',
      units: [
        {
          unitTitle: ICC_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Briefly define the concepts of Dharma and Danda in Indian political and cultural thought.',
              answer:
                'Dharma refers to righteous moral order, ethical duty, and justice upholding society; Danda is coercive state authority/punishment exercised by the ruler solely to protect Dharma and prevent anarchy.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the key elements of culture and illustrate their significance with examples.',
              answer:
                '1. Symbols & Language: Vehicles of shared identity and intergenerational knowledge (e.g., Sanskrit, Tamil, regional scripts, national emblem).\n2. Values & Beliefs: Guiding ideals determining right vs. wrong (e.g., Ahimsa, Atithi Devo Bhava, respect for nature).\n3. Norms & Folkways: Everyday social etiquette and rituals regulating harmony (e.g., seasonal harvest festivals, community dining).\n4. Material Artifacts & Arts: Tangible heritage expressing creativity (e.g., handloom textiles, classical dance, temple sculpture).',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Discuss the nationalistic perspectives in interpreting Indian cultural heritage.',
              answer:
                'Emerged as a response to colonial Eurocentric portrayals that dismissed Indian society as static or backward:\n1. Rediscovery of Indigenous Achievements: Historians like R.C. Majumdar, K.P. Jayaswal, and thinkers like Vivekananda and Tilak highlighted ancient republics (Gana-Sanghas), philosophical depth, and scientific treatises.\n2. Cultural Pride & Freedom Mobilization: Reclaiming heritage forged collective anti-colonial unity.\n3. Critical Balance: While inspiring pride, modern scholarship guards against romanticized exaggeration by pairing pride with objective evidence.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Analyze how pluralism and unity in diversity shape contemporary Indian culture.',
              answer:
                'India houses diverse languages (22 Scheduled + hundreds of dialects), religions, cuisines, tribes, and ecosystems held together by constitutional citizenship and shared civilizational ethos:\n1. Syncretic Traditions: Bhakti–Sufi poetry, Indo-Islamic architecture, and multilingual cinema reflect cross-cultural synthesis.\n2. Constitutional Accommodation: Linguistic states, secularism, and minority cultural rights (Art. 29–30) protect diversity without forced homogenization.\n3. Mutual Coexistence: Shared national festivals, cricket, and democratic institutions reinforce emotional unity across diversity.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is archaeology? State its primary significance in cultural studies.',
              answer:
                'Archaeology is the scientific study of human past through excavation and analysis of material remains (tools, pottery, settlements, skeletons). It illuminates prehistoric and non-literate periods where written texts do not exist.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Discuss the Ramayana and Mahabharata as literary sources for studying Indian culture.',
              answer:
                'Both Itihasa epics mirror evolving social, political, and ethical norms from c. 500 BCE–400 CE:\n1. Ethics & Dharma: Explore statecraft (Rajadharma in Shanti Parva), family duty, truth, and moral dilemmas (Bhagavad Gita).\n2. Polity & Geography: Describe janapadas, urban centers (Ayodhya, Hastinapura, Indraprastha), assemblies, and warfare.\n3. Social & Cultural Evolution: Reflect transitions from pastoral tribes to complex kingdoms and varied regional cultural traditions across India and Southeast Asia.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the significance of literary sources and oral traditions in preserving ancient Indian values.',
              answer:
                '1. Vedic & Sruti Oral Precision: Rigorous phonetic recitation methods (Pada-patha, Ghana-patha) preserved hymns accurately for millennia before writing.\n2. Philosophical & Narrative Teaching: Panchatantra, Jataka tales, Upanishads, and folk ballads communicated ethics, ecology, and tolerance to both elites and ordinary villagers.\n3. Continuity of Memory: Regional oral epics preserve tribal histories and local heroes absent from royal court chronicles.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the role of ancient temple architecture in reflecting historical and cultural developments.',
              answer:
                '1. Regional Evolution of Styles: Nagara (curvilinear shikhara in North India), Dravida (stepped vimana/gopuram in South India — Cholas/Pallavas), and Vesara (Chalukyan hybrid) map political patronage and engineering mastery.\n2. Socio-Economic Hubs: Temples functioned as centers of learning, classical dance/music patronage, festivals, granaries, and local employment.\n3. Cultural Storytelling: Relief sculptures (Konark, Khajuraho, Ellora) depict daily life, dress, flora, mythology, and philosophical harmony.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'List any two modes of acquiring Indian citizenship.',
              answer:
                'Under the Citizenship Act, 1955: (1) By Birth, and (2) By Descent (also By Registration, Naturalisation, or Incorporation of Territory).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the Fundamental Duties enshrined in the Constitution of India.',
              answer:
                'Added to Part IVA (Article 51A) by the 42nd Amendment Act, 1976 (Swaran Singh Committee; 11th duty added by 86th Amendment, 2002):\n1. Respect the Constitution, National Flag, and National Anthem; cherish freedom-struggle ideals.\n2. Uphold sovereignty, unity, and integrity of India; defend the nation.\n3. Promote harmony/brotherhood, renounce practices derogatory to women’s dignity.\n4. Preserve composite cultural heritage, protect forests/rivers/wildlife, develop scientific temper, safeguard public property, and educate children aged 6–14.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Describe the election procedure and qualifications of the President of India.',
              answer:
                'Qualifications (Art. 58): Citizen of India, completed 35 years of age, qualified for Lok Sabha election, holds no office of profit.\n\nElection Procedure (Art. 54–55):\n- Indirect election by an Electoral College comprising ONLY elected MPs (Lok Sabha + Rajya Sabha) and elected MLAs of States (plus Delhi & Puducherry).\n- Conducted by proportional representation via single transferable vote (STV) and secret ballot, using weighted vote values to maintain federal parity between States and the Union.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain the significance of Constitutional Remedies (Article 32) in safeguarding Fundamental Rights.',
              answer:
                'Dr. B.R. Ambedkar called Article 32 the "heart and soul of the Constitution":\n1. Direct Right to Move Supreme Court: It makes enforcement of Fundamental Rights itself a guaranteed Fundamental Right.\n2. Five Prerogative Writs: Habeas Corpus (against illegal detention), Mandamus (compelling public duty), Prohibition & Certiorari (restraining/quashing excess judicial action), Quo Warranto (challenging unlawful public office).\n3. Prevents Paper Rights: Without an independent judicial remedy, Fundamental Rights would be mere moral declarations.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is the ordinance-making power of the Governor?',
              answer:
                'Under Article 213, when the State Legislature is not in session and immediate action is necessary, the Governor can promulgate temporary ordinances having the force of law (valid up to 6 weeks from legislative reassembly).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Describe the judicial and discretionary powers of the Governor with suitable examples.',
              answer:
                'Judicial Powers (Art. 161): Can grant pardons, reprieves, respites, remissions, or commute sentences for offences under State law (though cannot pardon death sentences, only suspend/commute).\n\nDiscretionary Powers (Art. 163):\n1. Constitutional Discretion: Reserving certain State bills for Presidential assent (Art. 200), recommending President’s Rule (Art. 356) on constitutional breakdown.\n2. Situational Discretion: Appointing a Chief Minister when no party wins a clear majority (hung assembly), dismissing a ministry losing confidence, or dissolving the Assembly.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Evaluate the role of the Chief Minister in the formation and functioning of the State Council of Ministers.',
              answer:
                '1. Formation: Governor appoints Ministers strictly on the CM’s advice; CM allocates and reshuffles portfolios and can demand a minister’s resignation.\n2. Cabinet Leadership: Presides over Cabinet meetings, resolves inter-departmental disputes, and steers unified policy.\n3. Bridge with Governor (Art. 167): Communicates all Cabinet decisions and legislative proposals to the Governor.\n4. Keystone of Cabinet Arch: Resignation or death of the CM automatically dissolves the entire Council of Ministers.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain the writ jurisdiction of the High Court under Article 226.',
              answer:
                '1. Broad Scope: Under Article 226, a High Court can issue writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto) not ONLY to enforce Fundamental Rights (like Art. 32) but ALSO "for any other purpose" (ordinary statutory/legal rights).\n2. Territorial Reach: Covers persons, authorities, and governments within the state, or outside if the cause of action arises within the state.\n3. Discretionary Nature: Unlike Art. 32, Art. 226 is not itself a Fundamental Right, so High Courts may weigh alternative statutory remedies.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'State the significance of the Kesavananda Bharati judgment.',
              answer:
                'Delivered in 1973 by a 13-judge Supreme Court bench, it established the "Basic Structure Doctrine", safeguarding core constitutional pillars from destructive Parliamentary amendments while affirming wide amendment flexibility otherwise.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Discuss the three-tier Panchayati Raj system in India and its role in grassroots democracy.',
              answer:
                'Tiers: (1) Gram Panchayat at village level, (2) Panchayat Samiti (Janpad/Block) at intermediate level, and (3) Zila Parishad at district level.\n\nRole in Grassroots Democracy:\n1. Decentralized Planning: Locals identify real needs (drinking water, rural roads, sanitation, primary schools).\n2. Political Empowerment: Women, SC, ST, and OBC leadership emerges directly through reserved seats and Gram Sabhas.\n3. Accountability: Citizens question elected sarpanches face-to-face in Gram Sabha meetings, reducing bureaucratic distance.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the importance of NOTA, EVMs, and VVPAT as modern electoral reforms.',
              answer:
                '1. EVMs (Electronic Voting Machines): Prevent ballot-box stuffing, eliminate invalid/smudged paper ballots, speed up accurate counting, and save paper.\n2. VVPAT (Voter Verified Paper Audit Trail): Displays a printed slip inside a glass box for 7 seconds confirming the vote went to the intended candidate, enabling physical audit verification.\n3. NOTA ("None of the Above"): Gives voters a secret, formal right to reject all candidates on the ballot, pressuring parties to field cleaner representatives.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the key objectives and vision of the National Education Policy (NEP) 2020.',
              answer:
                '1. School Restructuring (5+3+3+4): Replaces 10+2 with Foundational (ECCE), Preparatory, Middle (vocational/coding exposure), and Secondary multidisciplinary stages.\n2. Holistic & Multidisciplinary Higher Education: Flexible degree exits (Certificate/Diploma/Degree), Academic Bank of Credits (ABC), removal of rigid Arts/Science/Commerce silos.\n3. Equity & Inclusion: Focus on mother-tongue instruction in early grades, Foundational Literacy and Numeracy (FLN), and raising Gross Enrolment Ratio (GER) to 50% by 2035.\n4. Research & Indian Knowledge Systems: National Research Foundation (NRF) and integrating ethical/cultural heritage.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-icc',
    subjectId: 'btech-icc',
    subjectTitle: 'Indian Culture and Constitution',
    code: '3000B05ET046',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: '2_4_4',
    spec: {
      paperNumber: 3,
      focusSubtitle: 'Historiography, Parliament, District Judiciary, Anti-Defection & CAG',
      units: [
        {
          unitTitle: ICC_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is meant by cultural heritage?',
              answer:
                'Cultural heritage encompasses tangible artifacts (monuments, manuscripts, tools) and intangible traditions (languages, dances, crafts, folk wisdom, festivals) inherited from past generations, valued today, and preserved for future generations.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the concepts of continuity and change in Indian culture.',
              answer:
                '1. Continuity: Unlike broken ancient civilisations (Egypt, Mesopotamia), Indian core motifs — Sanskrit/regional traditions, yoga, festivals, family ties, reverence for rivers/nature — show unbroken living continuity for over 4,000 years.\n2. Change & Assimilation: Culture adapted continuously through Bhakti/Sufi movements, Buddhist/Jain ethics, modern social reform (abolition of Sati, constitutional equality), and digital modernity.\n3. Synthesis: New influences are absorbed rather than erasing ancient roots.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Discuss historiographical concepts that help address stereotypes about Indian culture.',
              answer:
                'Colonial historiography promoted biased tropes like "Oriental Despotism" (static society lacking history) or rigid communal periodization (James Mill).\n\nCorrective Historiographical Concepts:\n1. Critical Source Triangulation: Combining epigraphy, coins, archaeology, and regional literature refutes claims that India lacked historical sense.\n2. Regional & Subaltern Focus: Shows vibrant urban trade guilds, republican Gana-Sanghas, and dynamic agrarian change.\n3. Scientific & Rational Traditions: Highlights Lokayata, Nyaya logic, astronomy, and metallurgy alongside spiritual traditions.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: "Write a note on India's syncretic cultural traditions and their relevance today.",
              answer:
                'Syncretism is the organic blending of distinct philosophical, artistic, and religious streams into shared heritage:\n- Examples: Kabir, Guru Nanak, Amir Khusrau’s music/poetry, Hindustani classical ragas, Indo-Saracenic architecture, and shared community festivals.\n- Contemporary Relevance: Counters polarization, builds social cohesion in diverse cities, and embodies constitutional fraternity and secular harmony.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What are punch-marked coins?',
              answer:
                'Dating from c. 6th–2nd century BCE (Mahajanapada and Mauryan periods), punch-marked coins are India’s earliest currency — mostly silver/copper pieces stamped with geometric/natural symbols (sun, tree, hill) using separate metal punches rather than single-die casts.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Discuss the historical accounts of Fa-Hien and Hiuen Tsang as sources of Indian history.',
              answer:
                '1. Fa-Hien / Faxian (early 5th c. CE, Gupta Era under Chandragupta II): Recorded peaceful governance, mild penal laws without capital punishment, free public hospitals in Pataliputra, flourishing trade, and social customs (noting cowrie-shell local currency and caste practices).\n2. Hiuen Tsang / Xuanzang (7th c. CE, Harshavardhana Era): Left exhaustive itinerary (Si-Yu-Ki) detailing Kannauj, Nalanda’s 10,000-scholar university, Harsha’s patronage, regional dialects, crops, and architectural remains.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the methods used to preserve and interpret ancient stone and copper-plate inscriptions.',
              answer:
                'Preservation: Non-destructive documentation via estam-pages (wet paper rubbings), high-resolution 3D photogrammetry/RTI imaging, chemical conservation against weathering/lichen, and controlled museum/ASI storage.\n\nInterpretation:\n1. Palaeography: Identifying script evolution (Brahmi, Kharosthi, Gupta, Devanagari, Grantha) to date undated records.\n2. Linguistic & Contextual Analysis: Translating Prakrit, Sanskrit, or Tamil inscriptions alongside royal titles, eras (Shaka/Vikrama), and archaeological context.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Critically evaluate the reliability of folklore and oral epics as historical evidence.',
              answer:
                'Value: Captures subaltern perspectives, local migrations, ecological memories, linguistic evolution, and cultural values neglected by official court records.\n\nReliability Limitations:\n- Fluid transmission alters details, collapses centuries into single generations, and blends supernatural legend with historical events.\n- Cannot serve as standalone chronological proof; best used as supplementary cultural evidence verified against inscriptions and archaeology.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Define the term "Secular" as used in the Preamble of the Indian Constitution.',
              answer:
                'In the Indian context, "Secular" (added by 42nd Amendment, 1976) means the State has no official religion and treats all religions with equal respect and neutrality (Sarva Dharma Sambhava), guaranteeing freedom of conscience (Articles 25–28).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the Right to Equality (Articles 14–18) with suitable examples.',
              answer:
                '1. Article 14: Equality before law & equal protection of laws (no arbitrary executive discrimination; reasonable classification allowed).\n2. Article 15: Prohibits State discrimination on religion, race, caste, sex, or place of birth; guarantees equal access to public spaces.\n3. Article 16: Equality of opportunity in public employment (with affirmative reservations for disadvantaged groups).\n4. Article 17 & 18: Abolishes Untouchability (punishable offence) and non-military/non-academic hereditary Titles (preserving Bharat Ratna/Padma awards as merit honors, not titles).',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Describe the salient features of the Parliamentary form of government adopted in India.',
              answer:
                '1. Dual Executive: Nominal Head (President) and Real Executive Head (Prime Minister & Council of Ministers).\n2. Collective Responsibility (Article 75(3)): Council of Ministers is collectively accountable to the Lok Sabha and must resign if it loses majority confidence.\n3. Legislature–Executive Fusion: Ministers are drawn from Parliament and participate directly in parliamentary debates.\n4. Majority Rule & Opposition Role: Party/coalition commanding Lok Sabha majority governs, while recognized opposition scrutinizes executive action.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the nature, classification, and non-justiciability of Directive Principles of State Policy.',
              answer:
                'Nature: Positive socio-economic obligations guiding governance (Article 37 declares them "fundamental in the governance of the country").\n\nClassification (Scholarly):\n1. Socialistic Principles: Living wage, equal pay for equal work (Art. 39(d)), free legal aid (39A), public health.\n2. Gandhian Principles: Village Panchayats (Art. 40), cottage industries, SC/ST upliftment (46), prohibition.\n3. Liberal-Intellectual Principles: Uniform Civil Code (Art. 44), environmental protection (48A), separation of judiciary from executive (50), international peace (51).\n\nNon-Justiciability: Not enforceable by courts directly due to resource constraints, yet politically binding at elections and foundational to welfare legislation.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Who appoints the Chief Minister of a state, and what is the role of the Speaker?',
              answer:
                'Under Article 164, the Governor appoints the Chief Minister (normally the leader of the Legislative Assembly majority). The Speaker presides over the Legislative Assembly, maintains order, decides Money Bill status, and adjudicates anti-defection disqualifications.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Examine the powers and functions of the Parliament of India with respect to lawmaking.',
              answer:
                '1. Exclusive Union List & Concurrent Jurisdiction: Enacts laws on List I (defense, banking, foreign affairs) and List III (prevailing over conflicting State laws).\n2. Three Readings & Joint Sittings: Ordinary bills pass through Introduction, Committee/Clause-by-clause debate, and Approval in both Lok Sabha and Rajya Sabha (deadlocks resolved via Joint Sitting under Art. 108).\n3. Financial & Money Bills (Art. 110): Lok Sabha holds decisive authority over taxation and budgets (Rajya Sabha can only recommend changes within 14 days).\n4. Extraordinary State-List Powers: Can legislate on State List during Emergency (Art. 250) or Rajya Sabha national-interest resolution (Art. 249).',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Describe the structure and functioning of subordinate courts at the district level.',
              answer:
                'Operates below the High Court (Articles 233–237):\n1. District & Sessions Court: Highest district court; District Judge handles civil cases, while the same officer sits as Sessions Judge for serious criminal trials (empowered to award up to life imprisonment/death subject to High Court confirmation).\n2. Civil Hierarchy: Court of Subordinate Judge / Civil Judge (Senior Division) -> Munsif / Civil Judge (Junior Division).\n3. Criminal Hierarchy: Chief Judicial Magistrate (CJM) -> Judicial Magistrates First/Second Class.\n4. Lok Adalats & Family Courts: Provide speedy, low-cost conciliation and specialized dispute resolution.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain the role of the Election Commission of India in upholding democratic integrity.',
              answer:
                'Independent constitutional body (Article 324) entrusted with superintendence, direction, and control of elections to Parliament, State Legislatures, President, and Vice President:\n1. Preparing clean electoral rolls and delimiting constituencies.\n2. Recognizing political parties, allotting symbols, and enforcing the Model Code of Conduct.\n3. Ordering repolls in booth-capturing cases and auditing candidate expenditure.\n4. Remaining insulated from executive interference through constitutional tenure security for the Chief Election Commissioner.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'State the primary purpose of establishing NITI Aayog.',
              answer:
                'Established in 2015 replacing the Planning Commission, NITI Aayog serves as the Government of India’s premier policy think-tank designed to foster cooperative and competitive federalism through bottom-up state participation rather than top-down fund allocation.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the role of the Anti-Defection Law in strengthening parliamentary democracy.',
              answer:
                'Enacted via the 52nd Amendment Act, 1985 (Tenth Schedule):\n1. Curbs "Aaya Ram Gaya Ram" Politics: Disqualifies MPs/MLAs who voluntarily give up party membership or vote/abstain contrary to party whip without prior permission.\n2. Stabilizes Elected Governments: Prevents horse-trading toppling of majority mandates mid-term.\n3. Democratic Nuance: Permits genuine party mergers (with 2/3rd legislator support) while Speaker/Chairman decisions remain subject to judicial review (Kihoto Hollohan, 1992).',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Discuss the role of the Comptroller and Auditor General (CAG) in ensuring financial accountability.',
              answer:
                'Independent constitutional authority (Articles 148–151):\n1. Audits all receipts and expenditures from the Consolidated Funds, Contingency Funds, and Public Accounts of the Union and States, plus PSUs.\n2. Conducts Compliance, Financial, and Performance ("Value for Money") audits checking waste and irregularities.\n3. Submits audit reports to President/Governors, placed before Parliament/State Legislatures where the Public Accounts Committee (PAC) examines CAG findings ("friend, philosopher, and guide" of PAC).',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain how cooperative federalism promotes balanced national development in India.',
              answer:
                'Cooperative federalism means the Union and States collaborate as equal partners rather than top-down hierarchy:\n1. GST Council (Art. 279A): Jointly decides indirect tax rates by consensus between Centre and States.\n2. Inter-State Council & Finance Commission: Ensure equitable revenue devolution from richer to developing states.\n3. Shared Missions: Joint execution of health, infrastructure, climate, and digital public infrastructure programs honors regional diversity while achieving unified national standards.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-icc',
    subjectId: 'btech-icc',
    subjectTitle: 'Indian Culture and Constitution',
    code: '3000B05ET046',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: '2_4_4',
    spec: {
      paperNumber: 4,
      focusSubtitle: 'Global Soft Power, Megasthenes, Article 21, Supreme Court & PRIs',
      units: [
        {
          unitTitle: ICC_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is intangible cultural heritage? Give two examples from India.',
              answer:
                'Intangible cultural heritage refers to living traditions, knowledge, skills, rituals, and performing arts passed down through communities rather than physical monuments.\nExamples from India (UNESCO-listed): Vedic Chanting, Ramlila, Yoga, Kumbh Mela, Garba, or Durga Puja in Kolkata.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Discuss the ethical foundations present in traditional Indian philosophical thought.',
              answer:
                '1. Purusharthas & Dharma: Integrating wealth (Artha) and desire (Kama) within ethical boundary (Dharma) toward liberation (Moksha).\n2. Ahimsa & Compassion: Non-violence toward all living beings central to Jainism, Buddhism, and Gandhian ethics.\n3. Nishkama Karma: Performing one’s duty sincerely without selfish attachment (Bhagavad Gita).\n4. Ecological Reverence: Treating rivers, trees, and Earth (Vasudha) as sacred sustains sustainable living.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the challenges faced by traditional culture in the era of rapid globalization.',
              answer:
                '1. Cultural Homogenization: Western consumer habits, fast food, and English-dominated media sideline regional tongues and cuisines.\n2. Erosion of Traditional Crafts: Artisans leave handloom/pottery due to cheap mass-manufactured imports.\n3. Weakening Joint-Family Bonds: Urban migration and nuclear individualism reduce intergenerational transmission of oral folklore.\n4. Commercialization of Heritage: Sacred art forms get reduced to superficial tourist spectacles.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: "Describe India's cultural soft power and its global influence in the 21st century.",
              answer:
                'Soft power wins international goodwill through attraction rather than military coercion:\n1. Yoga & Ayurveda: International Day of Yoga (21 June, UN-recognized) and global wellness centers.\n2. Cinema, Music & Literature: Bollywood, RRR/indie cinema, classical ragas, and Booker-winning Indian writers.\n3. Cuisine & Diaspora: Indian food globally celebrated alongside a 30M+ skilled diaspora acting as cultural ambassadors.\n4. Spiritual & Democratic Ideals: Buddhist heritage tourism, Vasudhaiva Kutumbakam (G20 theme), and pluralist democracy.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Define epigraphy and give one example of an ancient Indian script.',
              answer:
                'Epigraphy is the study of historical inscriptions engraved on stones, pillars, caves, or metal plates. Example of an ancient Indian script: Brahmi (or Kharosthi / Indus script).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: "Discuss Megasthenes' Indica as a source for understanding the Mauryan administration and society.",
              answer:
                'Though surviving only via later Greek fragments (Arrian, Strabo, Diodorus), Indica offers rich eyewitness testimony of Pataliputra (c. 300 BCE):\n1. City & Military Governance: Describes 6 municipal boards of 5 members each (crafts, foreigners, births/deaths, trade, manufactured goods, taxes) and 6 military boards.\n2. Agrarian Economy & Roads: Highlights royal irrigation/canal officers and the Grand Trunk highway.\n3. Society: Lists seven occupational groups (philosophers, farmers, herdsmen, artisans, soldiers, overseers, councillors) and remarks on absence of slavery — though requiring caution where Greek observers misunderstood varna/caste.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain how copper-plate grants help historians study ancient land revenue and social systems.',
              answer:
                'Copper-plate inscriptions (Tamra-shasana), common from the Gupta and post-Gupta dynasties (Pallavas, Cholas, Palas), served as permanent legal title deeds for tax-free land grants (Brahmadeya/Agrahara):\n1. Administrative Hierarchy: List village boundaries, tax categories, exemptions, and royal officers witnessing the grant.\n2. Agrarian & Feudal Shifts: Reveal expansion of agriculture into forest tracts and rise of landed intermediaries.\n3. Genealogical & Social Records: Detail donor lineages, donee gotras, and local peasant obligations.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Compare archaeological evidence with literary sources in reconstructing early Indian history.',
              answer:
                '1. Objectivity vs. Perspective: Material remains (pottery, coins, ruins) lack deliberate bias, whereas texts reflect the author’s royal, priestly, or elite viewpoint.\n2. Dating & Prehistory: Radiocarbon/stratigraphy anchors absolute dates and covers pre-literate eras (Harappa/Neolithic) where texts fail.\n3. Ideas vs. Material Life: Literature excels at capturing philosophy, law, and emotion invisible in stones; archaeology excels at technology, trade volume, and everyday diet/housing.\n4. Synergy: Cross-verifying both produces reliable, holistic history.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Which Constitutional Amendment added the words "Socialist" and "Secular" to the Preamble?',
              answer:
                'The 42nd Constitutional Amendment Act, 1976 added the words "Socialist", "Secular", and "Integrity" to the Preamble.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the expanded scope of the Right to Life and Personal Liberty under Article 21.',
              answer:
                'Since Maneka Gandhi v. Union of India (1978), "procedure established by law" must be fair, just, and reasonable — transforming Article 21 into a vast repository of human-dignity rights:\n1. Right to Live with Human Dignity, Clean Air & Water (environmental protection).\n2. Right to Privacy (K.S. Puttaswamy, 2017).\n3. Right to Livelihood, Shelter, Healthcare, Speedy Trial, and Free Legal Aid.\n4. Right to Elementary Education (codified explicitly as Article 21A via 86th Amendment, 2002).',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the principle of collective responsibility of the Council of Ministers.',
              answer:
                'Enshrined in Article 75(3) (Union) and Article 164(2) (States): The Council of Ministers is collectively responsible to the Lower House (Lok Sabha / Vidhan Sabha):\n1. "Swim and Sink Together": All ministers stand jointly behind every Cabinet decision regardless of private disagreement during meetings.\n2. No-Confidence Consequence: If the Lok Sabha passes a No-Confidence Motion against the government, the entire Council of Ministers (including Rajya Sabha ministers) must resign together.\n3. Ensures Executive Unity & Parliamentary Control.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the interrelationship between Fundamental Rights and Fundamental Duties.',
              answer:
                '1. Correlative & Complementary: Rights cannot survive in isolation without civic duties; one citizen’s duty to respect another’s dignity secures everyone’s Fundamental Rights.\n2. Balancing Liberty with Responsibility: For example, Article 19(1)(a) free speech pairs with Article 51A’s duty to promote harmony and protect public property.\n3. Judicial Interpretation: Courts regularly invoke Fundamental Duties (Art. 51A) while testing the reasonableness of legislative restrictions on Fundamental Rights (especially environment, education, and national symbols).',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Briefly explain the role of the Advocate General of a state.',
              answer:
                'Under Article 165, the Advocate General is the highest law officer of a state (appointed by the Governor, holding qualifications of a High Court judge) who advises the State Government on legal matters and represents it in courts.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the procedure for passing a Money Bill in the State Legislature.',
              answer:
                'Governed by Articles 198–199:\n1. Introduction: Can ONLY be introduced in the Legislative Assembly (Vidhan Sabha) with prior recommendation of the Governor (Speaker’s certification as Money Bill is final).\n2. Legislative Council’s Limited Role (in bicameral states): Sent to Vidhan Parishad for recommendations only; cannot amend or reject it, and must return it within 14 days (else deemed passed as sent).\n3. Assembly Dominance & Assent: Assembly may accept or reject Council recommendations; Governor must give assent or withhold/reserve, and CANNOT return a Money Bill for reconsideration.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Describe the role of the Supreme Court of India as the apex interpreter of the Constitution.',
              answer:
                'Established under Part V (Articles 124–147):\n1. Final Constitutional Interpreter & Guardian: Adjudicates federal disputes under Original Jurisdiction (Art. 131) and substantial constitutional questions.\n2. Power of Judicial Review: Strikes down legislative acts and executive actions violating Fundamental Rights or the Basic Structure.\n3. Law of the Land (Art. 141): Precedents declared by the Supreme Court bind all courts across India; exercises curative/complete-justice power under Article 142.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the importance of Public Interest Litigation (PIL) in ensuring access to justice.',
              answer:
                'Pioneered in the late 1970s/80s (Justices P.N. Bhagwati and V.R. Krishna Iyer) by relaxing strict locus standi:\n1. Voice for the Marginalized: Enables public-spirited citizens/NGOs to petition courts on behalf of bonded laborers, undertrials, slum dwellers, and victims unable to afford litigation.\n2. Environmental & Governance Accountability: Produced landmark safeguards for air quality, forests, custodial dignity, and election transparency.\n3. Caution: Courts now screen PILs carefully to prevent frivolous publicity or political misuse.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is the Model Code of Conduct during elections?',
              answer:
                'The Model Code of Conduct (MCC) is a set of consensus guidelines issued by the Election Commission regulating political parties and candidates from election announcement till results, prohibiting misuse of government machinery, hate speeches, and voter bribery.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: "Discuss the significance of women's reservation in Panchayati Raj Institutions (PRIs).",
              answer:
                'Under Article 243D (73rd Amendment), at least one-third of all PRI seats and chairpersonships (expanded to 50% in many states) are reserved for women:\n1. Descriptive to Substantive Representation: Brought over 14 lakh elected women representatives into grassroots politics.\n2. Priority Shift in Local Budgets: Women sarpanches visibly prioritize clean drinking water, sanitation, primary healthcare, nutrition, and girls’ schooling.\n3. Social Empowerment: Breaks patriarchal barriers, though training and independent support remain vital to overcome proxy ("sarpanch pati") practices.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the doctrine of repugnancy under Article 254 regarding Concurrent List laws.',
              answer:
                'Repugnancy arises when a State law and a Parliamentary law on a Concurrent List (List III) subject directly collide or cannot both be obeyed.\n1. Union Primacy (Art. 254(1)): Parliamentary law prevails regardless of which was passed earlier, and the conflicting part of the State law is void.\n2. Presidential Assent Exception (Art. 254(2)): If the State law receives the President’s assent, that State law prevails within that State.\n3. Parliamentary Override Proviso: Even after Presidential assent, Parliament can enact a subsequent law amending, varying, or repealing that State provision.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the role of the Gram Sabha in participatory local self-governance.',
              answer:
                'Constituted under Article 243A as the general assembly of all adult registered voters in a village panchayat:\n1. Direct Democracy Forum: Unlike representative MPs/MLAs, citizens deliberate face-to-face on village development.\n2. Plan & Beneficiary Approval: Approves annual development plans, budgets, and identifies BPL/housing/pension beneficiaries.\n3. Social Audit & Accountability: Scrutinizes MGNREGA and panchayat expenditure, deterring leakages and corruption at the grassroots.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-icc',
    subjectId: 'btech-icc',
    subjectTitle: 'Indian Culture and Constitution',
    code: '3000B05ET046',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: '2_4_4',
    spec: {
      paperNumber: 5,
      focusSubtitle: 'Full Mock Examination — Al-Biruni, Article 368 Amendments, Judicial Independence & Federal Lists',
      units: [
        {
          unitTitle: ICC_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Define acculturation with a brief example.',
              answer:
                'Acculturation is the process of cultural exchange and gradual modification of customs, language, or attire when two distinct cultural groups come into sustained contact — e.g., adoption of Indo-Persian musical instruments (sitar/tabla) and architectural arches in medieval India.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Differentiate between material and non-material culture with suitable examples.',
              answer:
                '1. Material Culture: Tangible physical objects created and used by humans (tools, temples, clothing, manuscripts, smartphones, pottery). Changes rapidly with technology.\n2. Non-Material Culture: Intangible ideas, beliefs, languages, customs, laws, ethics, and music (e.g., Ahimsa, joint-family norms, Yoga philosophy, constitutional values). Evolves more gradually, sometimes causing "cultural lag" when material tech outpaces moral norms.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Discuss the role of traditional values in promoting social harmony and sustainable living.',
              answer:
                '1. Social Harmony: Ideals like "Vasudhaiva Kutumbakam" (world as one family), "Sarva Dharma Sambhava" (equal respect for faiths), and mutual community hospitality reduce sectarian conflict.\n2. Sustainable Living: Worship of sacred groves (Devrais), rivers, and banyan/peepal trees fostered biodiversity conservation; minimalist living ("Aparigraha" — non-possessiveness) curbs wasteful overconsumption.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain the relationship between statecraft (Danda) and moral duty (Dharma) in ancient India.',
              answer:
                'In texts like Kautilya’s Arthashastra and Mahabharata’s Shanti Parva:\n1. Complementary Partnership: Danda without Dharma becomes tyranny; Dharma without Danda becomes powerless against disorder.\n2. King Under Dharma: Even the monarch is bound by Rajadharma ("in the happiness of his subjects lies the king’s happiness"), not above moral law.\n3. Purpose of Force: Proportionate Danda maintains peace, protects property and the weak, enabling social prosperity and spiritual life.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'State the importance of coin legends in numismatic studies.',
              answer:
                'Coin legends (inscribed names, titles, scripts, dates, and slogans like "Maharajadhiraja" or Saka/Gupta dates) enable historians to identify rulers precisely, trace language shifts, and verify royal genealogy.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: "Write a note on Al-Biruni's account and its contribution to understanding medieval Indian society.",
              answer:
                'Al-Biruni accompanied Mahmud of Ghazni (11th c. CE), learned Sanskrit, and authored Kitab-ul-Hind (Tahqiq-i-Hind):\n1. Objective Cross-Cultural Lens: Compared Indian mathematics, astronomy, Puranas, and Samkhya/Bhagavad Gita philosophy alongside Greek and Arabic science.\n2. Social & Legal Insights: Recorded rigid caste norms, festivals, weights/measures, metrology, and contemporary scholars’ insularity.\n3. Balanced Historiography: Provided one of the sharpest pre-modern ethnographic accounts of North India.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain how the decipherment of Brahmi script transformed the study of ancient Indian history.',
              answer:
                'In 1837, epigraphist James Prinsep successfully deciphered the Ashokan Brahmi script (alongside Kharosthi):\n1. Unlocked "Piyadassi": Connected rock and pillar edicts across India directly to Emperor Ashoka, previously known mainly through Buddhist legends.\n2. Firm Chronology: Linked Ashoka’s inscriptions mentioning Hellenistic kings (Antiochus, Ptolemy) to fixed global BCE dates.\n3. Provenance of Indian Scripts: Demonstrated Brahmi as the parent ancestor of modern Devanagari and most South Asian scripts.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the major historiographical approaches used to study Indian culture and civilization.',
              answer:
                '1. Colonial / Orientalist: Early scholars (William Jones) praised Sanskrit heritage, while later imperialists (James Mill) depicted India as stagnant to justify British rule.\n2. Nationalist School: Highlighted India’s indigenous political institutions, cultural unity, and scientific legacy.\n3. Marxist / Socio-Economic School: Examined modes of production, agrarian change, caste dynamics, and feudal transitions (D.D. Kosambi, R.S. Sharma).\n4. Subaltern & Cultural Studies: Focuses on marginalized voices, oral traditions, gender, and regional diversity.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is meant by a "Sovereign Democratic Republic"?',
              answer:
                'Sovereign means India is completely independent externally and internally; Democratic means government derives authority from free periodic elections; Republic means the Head of State (President) is elected, not a hereditary monarch.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Explain the Right to Freedom of Religion (Articles 25–28) in the Indian Constitution.',
              answer:
                '1. Article 25: Guarantees freedom of conscience and the right to freely profess, practice, and propagate religion (subject to public order, morality, health, and social welfare reform).\n2. Article 26: Grants religious denominations autonomy to manage religious affairs, institutions, and property.\n3. Article 27: Prohibits compelling any citizen to pay taxes earmarked for promoting a specific religion.\n4. Article 28: Prohibits religious instruction in wholly State-funded educational institutions.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Describe the composition of the Electoral College for the election of the President of India.',
              answer:
                'Under Article 54, the Electoral College consists exclusively of:\n1. Elected members of both Houses of Parliament (Lok Sabha and Rajya Sabha).\n2. Elected members of the Legislative Assemblies (MLAs) of all States.\n3. Elected members of the Legislative Assemblies of Union Territories of Delhi and Puducherry (70th Amendment, 1992).\n\nExcluded: Nominated MPs/MLAs and members of State Legislative Councils (MLCs) do NOT vote in presidential elections.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Explain the procedure for amending the Indian Constitution under Article 368.',
              answer:
                'Blends flexibility with rigidity:\n1. Simple Majority (Outside Art. 368): Used for creating/altering new states (Art. 3), citizenship rules, or legislative councils.\n2. Special Majority of Parliament (Art. 368): Passed in each House by majority of total membership AND at least 2/3rd of members present and voting (used for Fundamental Rights, DPSPs).\n3. Special Majority + State Ratification: Federal provisions (President election, Supreme/High Courts, Seventh Schedule, Art. 368 itself) additionally require ratification by at least half of State Legislatures.\n- All amendments remain subject to the Basic Structure Doctrine (Kesavananda Bharati).',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'Briefly mention the pardoning powers of the Governor.',
              answer:
                'Under Article 161, the Governor can grant pardons, reprieves, respites, remissions, or commute punishments for offences against State laws — except court-martial sentences and absolute pardon of a death sentence (President’s exclusive domain).',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Compare the powers of the Union Executive and the State Executive.',
              answer:
                '1. Heads: Union Executive (President, PM, Union Council of Ministers, Attorney General) covers Union List matters nationally; State Executive (Governor, CM, State Council of Ministers, Advocate General) covers State List subjects locally.\n2. Symmetry & Differences: Both follow parliamentary cabinet governance; however, President has exclusive military, diplomatic, Emergency (Art. 352/356/360), and death-pardon powers, whereas the Governor possesses broader constitutional discretion (e.g., reserving State bills under Art. 200).\n3. Federal Override: Union directions prevail over States during national emergencies or compliance failures (Art. 256–257).',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the supervisory jurisdiction of the High Court over subordinate courts and tribunals.',
              answer:
                'Under Article 227, every High Court exercises power of superintendence over all courts and tribunals (excluding armed-forces tribunals) within its territory:\n1. Dual Nature: Encompasses both administrative supervision (calling returns, framing court rules, regulating fees/records, recommending district judge postings under Art. 235) AND judicial supervision.\n2. Corrective Check: Intervenes when subordinate courts act without jurisdiction, violate natural justice, or commit grave errors of law.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Discuss the independence of the judiciary and its importance in a federal democracy.',
              answer:
                'Safeguards in India: Collegium-based appointments, security of tenure (removal only via difficult Parliamentary impeachment), fixed salaries charged on Consolidated Fund, ban on legislative discussion of judicial conduct, and power to punish contempt.\n\nImportance in Federal Democracy:\n1. Impartial Umpire: Settles Centre–State disputes without leaning toward the Union executive.\n2. Guardian of Fundamental Rights: Strikes down tyrannical majority laws safely.\n3. Rule of Law: Ensures the Constitution — not political power — remains supreme.',
            },
          ],
        },
        {
          unitTitle: ICC_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 2,
              prompt: 'What is meant by constitutional morality?',
              answer:
                'Constitutional morality means revering and abiding by the core norms, processes, inclusivity, liberty, and rule of law embedded in the Constitution — even when they challenge popular majoritarian sentiment or social orthodoxy.',
            },
            {
              label: '(b)',
              marks: 4,
              prompt: 'Discuss recent reforms aimed at increasing transparency in election funding.',
              answer:
                '1. Abolition of Opaque Electoral Bonds (2024 Supreme Court Verdict): Struck down anonymous corporate political donations as violating voters’ Right to Information (Art. 19(1)(a)), mandating disclosure of donor-recipient links.\n2. Mandatory ECI Contribution Reports & Audits: Parties must report donations above Rs 20,000 and file audited annual income/expenditure statements.\n3. Cash Donation Cap & Digital Transparency: Section 13A IT Act lowered anonymous cash donation limit to Rs 2,000, encouraging traceable banking channels and strict candidate expenditure monitoring.',
            },
            {
              label: '(c)',
              marks: 4,
              prompt: 'Explain the structure and functions of District Planning Committees under the Constitution.',
              answer:
                'Mandated under Article 243ZD (74th Constitutional Amendment Act, 1992) in every state:\n1. Composition: At least 4/5th (80%) of members are elected by and from elected members of the Zila Parishad (rural) and Municipalities (urban) in the district in proportion to rural–urban population ratio.\n2. Core Function: Consolidates plans prepared by Panchayats and Municipalities into a holistic Draft District Development Plan.\n3. Balanced Integration: Factors in shared spatial infrastructure, natural resources, environmental conservation, and State financial allocations.',
            },
            {
              label: '(d)',
              marks: 4,
              prompt: 'Give an overview of the Seventh Schedule (Union, State, and Concurrent Lists) of the Indian Constitution.',
              answer:
                'Article 246 & the Seventh Schedule divide legislative powers federally:\n1. Union List (List I — originally 97, now ~100 items): National-importance subjects where Parliament has exclusive power — defense, foreign affairs, railways, atomic energy, currency, banking.\n2. State List (List II — originally 66, now ~61 items): Local/regional matters — police, public order, public health, agriculture, local government.\n3. Concurrent List (List III — originally 47, now 52 items): Shared matters — criminal law, education, forests, marriage/divorce, electricity (Union prevails on conflict under Art. 254).\n- Residuary Powers (Art. 248): Unlisted matters (e.g., cyber law, space, AI) belong exclusively to Parliament.',
            },
          ],
        },
      ],
    },
  }),
];
