import type { SamplePaper } from '../../types/exam';
import { buildCsvtuPaper } from './btechBuilder';

const CLE_UNITS = [
  'Unit I: Introduction to Cyber Law & Cyberspace',
  'Unit II: Cybercrimes, Motives & Prevention',
  'Unit III: Information Technology Act, 2000 & Security',
  'Unit IV: Cyber Ethics, Digital Forensics & Data Sovereignty',
  'Unit V: Emerging Technologies (AI, Blockchain) & Cyber Awareness',
] as const;

export const BTECH_CLE_PAPERS: SamplePaper[] = [
  buildCsvtuPaper({
    idPrefix: 'btech-cle',
    subjectId: 'btech-cle',
    subjectTitle: 'Cyber Laws & Ethics',
    code: '3000B06FT076',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: 'any_two_5',
    spec: {
      paperNumber: 1,
      focusSubtitle: 'Standard University Level — Cyber Law Foundations, IT Act 2000 & Netiquette',
      units: [
        {
          unitTitle: CLE_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: "What is meant by Cyber Law? Why is it important in today's digital world?",
              answer:
                'Cyber Law is the branch of law that governs legal issues relating to computers, networks, the internet, digital communication, and electronic transactions.\n\nImportance:\n1. Prevents and penalizes cybercrimes (hacking, phishing, identity theft, ransomware).\n2. Grants legal validity to e-commerce, electronic contracts, and digital signatures.\n3. Protects personal data, privacy, and intellectual property online.\n4. Establishes clear rules for intermediaries, digital evidence, and e-governance.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: '"Cybercrime knows no borders." Explain the key aspects of borderless cybercrime.',
              answer:
                'Cyberspace operates across global packet-switched networks rather than physical geography, making cybercrime inherently transnational:\n1. Remote Perpetration: An attacker in one country can compromise servers in a second country to defraud victims in a third.\n2. Jurisdictional Conflicts: Differing national definitions of cyber offences complicate prosecution and extradition.\n3. Volatile Cross-Border Evidence: Logs and cloud data reside in foreign data centers requiring Mutual Legal Assistance Treaties (MLATs).\n4. Anonymity Tools: VPNs, Tor, and cryptocurrencies mask attacker location and money trails.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'What are the major areas concerning cyber-law inadequacy in modern jurisdictions?',
              answer:
                '1. Jurisdictional Ambiguity: Difficulty applying territorial statutes to cloud computing and borderless offences.\n2. Rapid Technological Lag: AI deepfakes, autonomous exploits, and decentralized Web3 protocols evolve faster than legislative amendments.\n3. Attribution & Evidence Challenges: Weak cross-border data-sharing treaties delay forensic acquisition before logs expire.\n4. Harmonization Gaps: Lack of uniform international cybercrime statutes allows cybercriminals to exploit safe-haven jurisdictions.\n5. Privacy vs. Surveillance Tension: Unclear boundaries for lawful interception and encryption backdoors.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'What are cybercrimes? List and briefly explain any four common cybercrimes.',
              answer:
                'Cybercrimes are unlawful acts where a computer, network, or digital device is either the tool, the target, or both.\n\nFour common cybercrimes:\n1. Phishing: Deceptive emails/websites impersonating trusted entities to steal credentials or banking OTPs.\n2. Ransomware: Malware that encrypts victim files/systems and demands ransom for decryption keys.\n3. Identity Theft: Unauthorized acquisition and misuse of Aadhaar, PAN, card, or login details for financial fraud.\n4. Cyberstalking / Online Harassment: Persistent digital tracking, threats, doxxing, or defamation targeting an individual.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: '"The motives of cyber law offenders are diverse and often layered." Explain with suitable examples.',
              answer:
                'Cyber offenders rarely act for a single isolated reason; motives often overlap:\n1. Financial Gain: Ransomware gangs or credit-card fraudsters monetizing stolen data.\n2. Ideological / Hacktivism: Defacing government/corporate portals to protest political policies.\n3. Espionage & Sabotage: State-sponsored APT groups stealing defense/trade secrets while masking attacks as financial theft.\n4. Revenge & Personal Grudge: Disgruntled insiders leaking proprietary source code.\n5. Thrill / Reputational Bragging Rights: Hackers breaching systems to gain notoriety on underground forums and later selling access.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'What challenges are faced in the prevention and control of cybercrimes?',
              answer:
                '1. Anonymity & Obfuscation: Proxy chains, Tor, spoofed headers, and crypto mixers hide attacker identity.\n2. Fast Automation: Automated botnets launch millions of credential-stuffing or DDoS attacks within seconds.\n3. Shortage of Forensic Expertise: Law enforcement often lacks specialized cyber-forensic labs and trained investigators.\n4. Low Reporting Rate: Victims/organizations hesitate to report breaches fearing reputational loss.\n5. Cross-Border Enforcement Delays: Slow MLAT procedures hinder timely preservation of foreign server logs.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Describe the salient features and objectives of the Information Technology (IT) Act, 2000.',
              answer:
                'Objectives: Provide legal recognition for electronic transactions (e-commerce), facilitate e-governance, and curb cybercrime (modeled on UNCITRAL Model Law).\n\nSalient Features:\n1. Legal validity to electronic records and digital/electronic signatures (Sections 3–5).\n2. Recognition of electronic contracts (Section 10A) and secure electronic records.\n3. Appointment of Adjudicating Officers (Section 46) for civil compensation up to Rs 5 crore.\n4. Penalties and criminal offences (Sections 43, 65–67F) covering hacking, identity theft, cyber terrorism, and privacy violations.\n5. Extraterritorial applicability (Section 75) even outside India if a computer/network in India is involved.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'What is the Cyber Regulations Appellate Tribunal? Describe its roles and functions.',
              answer:
                'Originally established under Section 48 of the IT Act, 2000 as Cyber Appellate Tribunal (now merged into Telecom Disputes Settlement and Appellate Tribunal — TDSAT — via Finance Act 2017).\n\nRoles & Functions:\n1. Hears appeals against orders made by the Controller of Certifying Authorities or Adjudicating Officers.\n2. Exercises powers of a civil court (summoning witnesses, examining evidence on oath, ordering document discovery).\n3. Guided by principles of natural justice rather than strict technicalities of the Code of Civil Procedure.\n4. Ensures speedy, domain-specialized disposal of cyber compensation and regulatory disputes, with further appeal lying to the High Court.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'How do strong passwords and multi-factor authentication (MFA) help in cyber security?',
              answer:
                'Strong Passwords:\n- High length and entropy (mix of uppercase, lowercase, digits, symbols; avoid dictionary words/personal info) resist brute-force and dictionary attacks.\n- Unique passwords per service prevent credential-stuffing domino effects after a third-party breach.\n\nMulti-Factor Authentication (MFA):\n- Combines two or more independent factors: Something you know (password), something you have (hardware token/authenticator app OTP), and something you are (biometrics).\n- Even if a password is leaked via phishing, attackers cannot access the account without the second factor, blocking >99% of automated account takeovers.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'State and explain any four ethical rules (netiquette) that should be followed while using the internet.',
              answer:
                '1. Respect Privacy & Consent: Never share private photos, personal data (doxxing), or private messages of others without permission.\n2. Avoid Harassment & Hate Speech: Communicate respectfully; refrain from cyberbullying, trolling, or spreading defamatory rumors.\n3. Respect Intellectual Property: Do not pirate software/media or plagiarize content; always cite original creators.\n4. Verify Before Forwarding: Fact-check news and alerts before sharing to prevent misinformation and panic.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: "What are digital footprints? How can they affect a person's personal and professional future?",
              answer:
                'A digital footprint is the trail of traceable data created while using the internet — both active (social posts, emails, form submissions) and passive (cookies, IP logs, browsing history, location telemetry).\n\nPersonal & Professional Impact:\n1. Hiring & Admissions: Employers and universities screen public profiles; offensive remarks or leaked photos can cause rejections.\n2. Reputation & Permanence: Deleted posts may still persist via screenshots or caches ("the internet never forgets").\n3. Financial & Security Risk: Overshared personal details help attackers guess security questions or craft targeted social-engineering attacks.\n4. Positive Branding: Curated portfolios and ethical engagement strengthen career credibility.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'What responsibilities do social media users have under cyber ethics?',
              answer:
                '1. Authenticity & Anti-Misinformation: Verify claims before amplifying; avoid deepfakes, clickbait hoaxes, and impersonation.\n2. Digital Empathy & Civility: Reject cyberbullying, body-shaming, and communal/hateful comments.\n3. Privacy Stewardship: Ask consent before tagging or uploading group photos and avoid disclosing others’ contact/location details.\n4. Security Hygiene: Report phishing scams, malicious links, and abusive accounts rather than spreading them.\n5. Respecting Copyright: Credit photographers, writers, and creators properly.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'How can awareness of cyber laws help in reducing cybercrimes?',
              answer:
                '1. Informed Prevention: Citizens recognize phishing, OTP fraud, and illicit links early, shrinking attacker success rates.\n2. Deterrence Among Youth/Employees: Knowing strict IT Act penalties (fines, imprisonment) discourages casual hacking, piracy, or offensive forwarding.\n3. Prompt Reporting: Awareness of Cyber Crime Helpline (1930) and cybercrime.gov.in enables freezing fraudulent bank transfers during the "golden hour".\n4. Organizational Compliance: Businesses implement mandatory audits, encryption, and breach notifications rather than negligent data handling.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'How can ethics play an important role in the development and use of Artificial Intelligence (AI)?',
              answer:
                '1. Fairness & Anti-Bias: Auditing training datasets prevents discrimination in hiring, lending, policing, and healthcare AI.\n2. Transparency & Explainability: Users have a right to understand how automated decisions affecting their lives were reached.\n3. Privacy & Consent: Restricts scraping personal/biometric data without lawful consent.\n4. Accountability & Safety: Ensures clear human-in-the-loop responsibility when autonomous AI causes physical, financial, or reputational harm.\n5. Preventing Misuse: Guards against malicious deepfakes, autonomous cyberweapons, and mass manipulation.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'What are the core ethical pillars and challenges in the use of Blockchain technology?',
              answer:
                'Core Ethical Pillars:\n1. Decentralization & Trustlessness: Eliminating single points of manipulative control.\n2. Transparency & Auditability: Verifiable open ledgers preventing tampering.\n3. User Sovereignty: Empowering individuals to own digital identity and assets.\n\nKey Ethical Challenges:\n1. Privacy vs. Immutability: Permanent on-chain records conflict with data-erasure ("right to be forgotten") laws.\n2. Anonymity Abuse: Crypto wallets can facilitate ransomware payments, money laundering, and illicit darknet trade.\n3. Energy Consumption: Proof-of-Work mining imposes heavy environmental costs.\n4. Smart Contract Bugs: Irreversible code exploits can drain user funds with no central recourse.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-cle',
    subjectId: 'btech-cle',
    subjectTitle: 'Cyber Laws & Ethics',
    code: '3000B06FT076',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: 'any_two_5',
    spec: {
      paperNumber: 2,
      focusSubtitle: 'IT Act Amendments, Penalties, Plagiarism & Incident Reporting',
      units: [
        {
          unitTitle: CLE_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'How has the evolution of technology impacted modern society, and what are its legal implications?',
              answer:
                'Societal Impact: Instant global communication, UPI/digital banking, e-governance, remote work, and cloud ecosystems have replaced paper-based workflows.\n\nLegal Implications:\n1. Need to recognize e-contracts, digital signatures, and electronic evidence (Bharatiya Sakshya Adhiniyam / IT Act).\n2. Emergence of novel harms (identity theft, cyberbullying, data leaks) unseen in traditional IPC/penal codes.\n3. Redefining jurisdiction beyond physical territory.\n4. Balancing fundamental right to privacy (Article 21) against national security and platform regulation.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Write short notes on: (i) Rapid transmission and accuracy in cyber offences, (ii) Jurisdictional hurdles.',
              answer:
                '(i) Rapid Transmission & Accuracy: Digital data travels at network speed globally, allowing a single malicious script, leaked file, or deepfake to reach millions within seconds with exact bit-for-bit replication, multiplying victim harm irreversibly.\n\n(ii) Jurisdictional Hurdles: Because servers, attackers, victims, and ISPs often reside in different sovereign nations, determining which court has jurisdiction, preserving volatile logs across borders, and enforcing foreign judgments or extraditions remain slow and legally complex.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'What role do government and regulatory bodies play in shaping cybersecurity policies and practices?',
              answer:
                '1. Legislation & Standards: Enacting frameworks like IT Act 2000, DPDP Act 2023, and National Cyber Security Policy.\n2. Incident Response & Advisories: Agencies like CERT-In issue vulnerability alerts, mandatory 6-hour breach reporting mandates, and threat intelligence.\n3. Critical Infrastructure Protection: NCIIPC secures power grids, banking, telecom, and defense networks.\n4. Enforcement & Capacity Building: Cyber crime cells, forensic labs, and public awareness campaigns (I4C, helpline 1930).',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain phishing, ransomware, and identity theft as common cyber threats with preventive measures.',
              answer:
                '1. Phishing: Fraudulent emails/SMS/fake login pages tricking users into revealing passwords or OTPs. Prevention: Verify sender domain, avoid clicking urgent unknown links, enable MFA.\n2. Ransomware: Malicious software locking/encrypting systems until ransom is paid. Prevention: Offline encrypted backups, prompt OS patching, network segmentation.\n3. Identity Theft: Stealing PII (Aadhaar, PAN, card/account details) to impersonate victims financially. Prevention: Lock biometrics where applicable, minimal oversharing, monitor bank statements.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Write a detailed note on email spoofing and how users can detect and prevent it.',
              answer:
                'Email Spoofing is forging the email "From" header so a message appears to originate from a trusted bank, boss, or institution, commonly used in phishing and Business Email Compromise (BEC).\n\nDetection:\n- Inspect full SMTP headers ("Received", "Return-Path", "Authentication-Results").\n- Check subtle lookalike domains (e.g., paypa1.com instead of paypal.com) and mismatches in Reply-To.\n\nPrevention:\n- Server-side authentication protocols: SPF (Sender Policy Framework), DKIM (DomainKeys Identified Mail), and DMARC.\n- User vigilance against urgent wire-transfer/OTP requests via independent channel verification.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Why is attribution of cybercriminals considered one of the hardest challenges in cyber law enforcement?',
              answer:
                '1. Multi-Hop Stepping Stones: Attackers route traffic through compromised zombie machines, Tor exit nodes, and offshore VPNs.\n2. False Flag Operations: Advanced threat actors plant foreign language strings or tools belonging to rival groups to mislead investigators.\n3. IP vs. Person Gap: An IP address identifies a router/subscriber at best, not necessarily the human behind the keyboard (especially on public Wi-Fi or NAT).\n4. Ephemeral Logs & Cryptocurrencies: Unlogged VPNs, short log-retention periods, and privacy coins break investigative trails.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'How has the IT Act, 2000 evolved through amendments to address emerging cyber challenges?',
              answer:
                'Key Amendments (especially IT (Amendment) Act, 2008):\n1. Technology-Neutral Electronic Signatures: Replaced PKI-only "Digital Signature" exclusivity with broader "Electronic Signature" (Section 3A).\n2. Expanded Cyber Offences: Inserted Sections 66A–66F covering offensive messaging (later struck down in Shreya Singhal 2015), identity theft (66C), impersonation (66D), privacy violation (66E), and cyber terrorism (66F).\n3. Data Protection (Section 43A): Held body corporates liable for negligent handling of sensitive personal data.\n4. Intermediary Safe Harbor (Section 79) & CERT-In Designation (Section 70B): Defined platform due-diligence rules and national incident response powers.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Explain the penalties and adjudication mechanisms for violating provisions of the IT Act, 2000.',
              answer:
                '1. Civil Adjudication (Sections 43, 45, 46): For unauthorized access, data damage, malware introduction, or negligence, an Adjudicating Officer (not below Director rank in IT Dept.) awards monetary compensation up to Rs 5 crore (above that, Civil Court).\n2. Criminal Penalties (Sections 65–74): Tampering with source documents (Sec 65), computer-related offences/hacking (Sec 66, up to 3 years imprisonment and/or Rs 5 lakh fine), identity theft/cheating by personation (Sec 66C/66D), privacy violation (Sec 66E), cyber terrorism (Sec 66F, up to life imprisonment).\n3. Appeals: Orders of Adjudicating Officer are appealable to the Appellate Tribunal (TDSAT) and thereafter to the High Court.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Discuss the limitations of the Information Technology Act, 2000 in dealing with modern cyber offences.',
              answer:
                '1. Outdated Terminology & AI Gaps: Lacks explicit statutory clauses targeting deepfakes, AI-generated fraud, or ransomware-as-a-service.\n2. Low Conviction Rates & Procedural Delays: Complex electronic-evidence certification hurdles and under-resourced cyber police slow trials.\n3. Limited Data Privacy Architecture: Section 43A proved weak (now being replaced by DPDP Act, 2023).\n4. Weak Cross-Border Reach: Despite Section 75 claiming extraterritoriality, practical enforcement against foreign suspects remains difficult.\n5. Moderate Penalties for Minor Offences: Fines like Rs 5 lakh fail to deter large organized cyber syndicates.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Why are cyber ethics essential in the modern information society?',
              answer:
                'Law alone cannot police every online keystroke; cyber ethics fills the gap between legal compliance and moral responsibility:\n1. Guides Emerging Tech: Addresses gray zones (AI bias, dark patterns, tracking) before statutes catch up.\n2. Builds Digital Trust: Ethical e-commerce and honest communication sustain online communities and digital banking.\n3. Protects Vulnerable Groups: Shields children, elderly users, and minorities from bullying, grooming, and exploitation.\n4. Prevents Self-Inflicted Harm: Cultivates responsible digital footprints and respect for intellectual property.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Explain academic integrity and plagiarism in the digital age. How can students avoid plagiarism?',
              answer:
                'Academic Integrity means honesty, originality, attribution, and fairness in learning and research. Plagiarism is presenting someone else’s text, code, images, or ideas (including uncredited AI-generated outputs) as one’s own work.\n\nHow Students Can Avoid Plagiarism:\n1. Proper Citation & Referencing (IEEE, APA, MLA) for every borrowed idea, statistic, or quote.\n2. Genuine Paraphrasing in original words paired with attribution rather than copy-paste patching.\n3. Using Quotation Marks for verbatim excerpts.\n4. Managing Notes Carefully to distinguish own thoughts from source material, and running similarity checks beforehand.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Discuss the balance between individual privacy rights and state/corporate surveillance online.',
              answer:
                'Privacy Right: Recognized in India as a fundamental right under Article 21 (K.S. Puttaswamy judgment, 2017), requiring surveillance to pass legality, legitimate aim, and proportionality tests.\n\nTension:\n- State Needs: Counter-terrorism, cybercrime investigation, and national security justify targeted lawful interception under Section 69 IT Act safeguards.\n- Corporate Surveillance: Behavioural tracking, targeted profiling, and opaque data monetization erode user autonomy.\n\nBalance: Purpose limitation, data minimization, strong encryption, independent judicial/oversight review of surveillance warrants, and explicit informed user consent.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain the basic ethical issues in Artificial Intelligence, including algorithmic bias and accountability.',
              answer:
                '1. Algorithmic Bias: Models trained on skewed historical data perpetuate gender, caste, race, or socioeconomic discrimination in loans, recruitment, or policing.\n2. Accountability Vacuum: When autonomous software misdiagnoses a patient or causes a vehicle crash, allocating liability among developers, deployers, and users is unclear.\n3. Opacity ("Black Box"): Deep neural networks often lack interpretable explanations for consequential denials.\n4. Surveillance & Manipulation: Emotion tracking, micro-targeted propaganda, and deepfakes undermine free agency.\n5. Job Displacement & Data Exploitation: Training models on copyrighted or personal data without creator consent.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss the risks and ethical considerations involved in deploying smart contracts on blockchain networks.',
              answer:
                'Smart contracts are self-executing programs stored on a blockchain whose terms automatically enforce once conditions are met.\n\nRisks & Ethical Issues:\n1. Code Immutability & Bugs: Logical flaws (e.g., re-entrancy exploits) cannot easily be patched post-deployment, causing irreversible financial theft.\n2. Oracle Problem: Contracts rely on external off-chain data feeds; compromised oracles corrupt outputs.\n3. Legal Ambiguity & Lack of Redress: Unclear enforceability in courts and difficulty compensating victims of scams or mistaken transactions.\n4. Transparency vs. Confidentiality: Public contract states can expose sensitive commercial or personal logic.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Why is timely cyber incident reporting vital for organizational and national cybersecurity?',
              answer:
                '1. Rapid Containment: Early alerts allow CERT-In and peer organizations to block malicious IPs/hashes before lateral spread.\n2. Financial Recovery ("Golden Hour"): Prompt reporting of payment fraud enables banks/cyber cells to freeze mule accounts before funds leave the banking rail.\n3. Vulnerability Disclosure: Helps vendors release emergency patches protecting thousands of other enterprises.\n4. Regulatory Compliance & Trust: Meets mandatory reporting timelines (e.g., CERT-In 6-hour rule), avoids heavier non-disclosure penalties, and preserves public confidence.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-cle',
    subjectId: 'btech-cle',
    subjectTitle: 'Cyber Laws & Ethics',
    code: '3000B06FT076',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: 'any_two_5',
    spec: {
      paperNumber: 3,
      focusSubtitle: 'Intermediary Liability, Digital Evidence, Forensics & Data Sovereignty',
      units: [
        {
          unitTitle: CLE_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain the evolution of cyberspace and why traditional laws are often inadequate to govern it.',
              answer:
                'Evolution: Cyberspace evolved from defense networks (ARPANET) to academic grids, the commercial Web 1.0/2.0, mobile cloud platforms, IoT, and AI-driven ecosystems.\n\nWhy Traditional Laws Fall Short:\n1. Physical-Object Bias: Traditional theft/trespass statutes assumed tangible property and physical presence.\n2. Territorial Limits: National borders do not map onto packet routing or distributed cloud storage.\n3. Intangibility & Volatility: Electronic logs vanish in milliseconds unlike paper ledgers.\n4. Scale & Automation: Traditional laws did not anticipate instantaneous million-user phishing or deepfake attacks.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss the need for international treaties and cooperation in combating transnational cybercrimes.',
              answer:
                'Since cyber offences routinely span multiple jurisdictions, unilateral national laws cannot arrest foreign attackers or seize remote servers:\n1. Harmonizing Offence Definitions: Enables dual criminality required for extradition (e.g., Budapest Convention on Cybercrime, UN Cybercrime frameworks).\n2. Fast Evidence Preservation: Streamlines 24/7 points of contact to freeze volatile logs before deletion.\n3. Coordinated Botnet Takedowns: Joint Interpol/Europol/national operations dismantle global command-and-control servers.\n4. Capacity Sharing: Transfers forensic training and threat intelligence to developing nations.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Differentiate between civil wrongs and criminal offences in the context of cyber law.',
              answer:
                '1. Purpose & Remedy: Civil cyber wrongs (e.g., IT Act Section 43/43A data negligence, contract breach, copyright infringement) seek monetary compensation/damages or injunctions for the aggrieved victim; criminal offences (Sections 66–66F hacking, identity theft, cyber terrorism) punish offenders against the State via imprisonment and fines.\n2. Forum & Procedure: Civil claims go before Adjudicating Officers or Civil Courts (balance of probabilities); criminal cases are prosecuted by police/State before criminal courts (beyond reasonable doubt).\n3. Initiation: Victim sues in civil cases; State/police investigates FIRs in criminal offences (though a single hack can trigger both).',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain financial fraud and identity theft motives in modern cybercrime ecosystems.',
              answer:
                'Modern cybercrime operates like an organized shadow economy ("Cybercrime-as-a-Service"):\n1. Direct Financial Extraction: UPI/QR scams, banking Trojans, credential theft, and BEC wire fraud.\n2. Monetizing Stolen Identities: Harvested KYC documents, credit cards, and logins are traded on darknet markets to open fraudulent loan accounts, launder money via mule accounts, or bypass KYC checks.\n3. Extortion Leverage: Ransomware double-extortion steals sensitive identity/corporate data and threatens public leakage unless paid.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss the challenges law enforcement agencies face regarding dark-web cybercriminal activities.',
              answer:
                '1. Onion Routing Anonymity: Networks like Tor encrypt traffic across multiple volunteer relays, obscuring origin and destination IPs.\n2. Anonymous Payments: Monero, mixers, and decentralized exchanges mask transaction trails.\n3. Decentralized & Ephemeral Markets: When one marketplace is seized, mirror sites reappear rapidly in non-cooperative jurisdictions.\n4. End-to-End Encrypted Comms: Criminals coordinate using PGP and ephemeral chats.\n5. Resource Intensity: Requires specialized undercover OSINT, blockchain analytics, and cross-border coordination.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Explain how malware spreads and outline essential cyber hygiene practices for everyday users.',
              answer:
                'How Malware Spreads:\n- Phishing email attachments/malicious macros and drive-by download links.\n- Pirated/cracked software bundles and infected USB drives.\n- Unpatched OS/browser vulnerabilities and spoofed mobile APKs.\n\nEssential Cyber Hygiene:\n1. Keep OS, browsers, and antivirus updated.\n2. Use strong unique passwords (with password manager) + MFA.\n3. Maintain regular encrypted offline/cloud backups (3-2-1 rule).\n4. Avoid pirated downloads, untrusted USBs, and unverified links/permissions.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain intermediary liability and the conditions for safe-harbor protection under the IT Act.',
              answer:
                'An intermediary (ISPs, social platforms, e-commerce marketplaces, search engines) receives, stores, or transmits electronic records on behalf of others.\n\nSafe Harbor (Section 79 of IT Act, 2000 & IT Intermediary Guidelines Rules, 2021): Intermediaries are exempt from liability for third-party user content PROVIDED they:\n1. Merely act as neutral conduits without initiating transmission, selecting the receiver, or modifying the content.\n2. Observe mandatory due diligence (publish privacy policy/user rules, appoint Grievance Officer, remove unlawful content within prescribed timelines upon court/government order or user notice).\n3. Do not conspire, abet, or induce unlawful acts.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Describe the legal validity and role of digital signatures in electronic commerce and e-governance.',
              answer:
                'Under Sections 3, 3A, and 5 of the IT Act, 2000, a digital/electronic signature (using asymmetric cryptography — private key signs hash, public key verifies via Certifying Authority certificate) enjoys full legal equivalence to a handwritten signature.\n\nRole in E-Commerce & E-Governance:\n1. Authentication: Verifies the signer’s true identity.\n2. Data Integrity: Guarantees the document was not altered after signing.\n3. Non-Repudiation: Prevents signers from falsely denying execution of GST/income-tax filings, MCA company forms, e-tenders, or B2B contracts.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Explain the duties of organizations regarding data-breach notification and protection of user rights.',
              answer:
                '1. Implement Reasonable Security Safeguards: Encryption, access control, vulnerability audits (IT Act Section 43A / DPDP Act 2023).\n2. Mandatory Timely Notification: Under CERT-In Directions (2022), specified incidents must be reported to CERT-In within 6 hours; under DPDP Act, breaches must be notified to the Data Protection Board and affected users promptly.\n3. User Rights Stewardship: Honor consent withdrawal, data access, correction, erasure, and grievance redressal without dark patterns.\n4. Log Retention & Forensic Readiness: Maintain synchronized system logs (180 days per CERT-In) to aid root-cause investigation.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'What is meant by data sovereignty in cybersecurity? Why is it important for nations like India?',
              answer:
                'Data Sovereignty is the principle that digital data generated within a nation’s borders is subject to the laws, governance, and jurisdiction of that country.\n\nImportance for India:\n1. Lawful Access for Enforcement: Prevents foreign corporate gatekeeping or slow MLAT delays during cybercrime/terrorism probes (e.g., RBI payment data localization).\n2. Citizen Privacy & Autonomy: Ensures Indian personal data (DPDP Act protections) is not unprotected under foreign surveillance laws.\n3. National Security & Digital Economy: Safeguards critical banking, health, Aadhaar/UPI, and defense infrastructure while encouraging domestic data-center investment.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'What is the chain of custody in digital forensics? Why is maintaining it crucial in a court of law?',
              answer:
                'Chain of Custody is a chronological, unbroken documented record detailing every person who collected, handled, transferred, stored, or analyzed digital evidence from seizure to courtroom presentation (who, what, when, where, why, plus cryptographic hashes like SHA-256).\n\nWhy Crucial in Court:\n1. Proves Integrity & Non-Tampering: Cryptographic hash verification confirms the evidence image is identical to the original seized device.\n2. Prevents Contamination/Fabrication Allegations: Missing custody links let defense counsel challenge admissibility.\n3. Supports Statutory Certification: Reinforces electronic-evidence admissibility certificates (under Section 63 BSA / erstwhile Section 65B Evidence Act).',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Explain the step-by-step process involved in collecting, preserving, and analyzing digital evidence.',
              answer:
                '1. Identification: Locate relevant computers, drives, mobile devices, routers, and cloud logs.\n2. Preservation & Isolation: Prevent alteration (isolate network, capture volatile RAM before shutdown, apply hardware write-blockers).\n3. Acquisition / Imaging: Create a bit-stream forensic clone of storage media and compute cryptographic hashes (SHA-256) to lock integrity; document Chain of Custody.\n4. Examination & Analysis: Work strictly on verified clones using forensic suites to recover deleted files, metadata, browser artifacts, and event logs.\n5. Documentation & Reporting: Present reproducible, unbiased findings clearly for legal/judicial review.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Discuss the importance of explainability and transparency in AI-driven decision-making systems.',
              answer:
                '1. Contestability & Due Process: If an AI rejects a loan, medical insurance, or bail/hiring application, affected individuals need understandable reasons to challenge errors.\n2. Bias & Error Auditing: Transparent feature weights help regulators detect hidden proxy discrimination.\n3. User & Institutional Trust: Doctors, judges, and engineers responsibly adopt AI recommendations only when reasoning is verifiable.\n4. Legal Compliance: Emerging AI regulations mandate clear disclosure when interacting with AI and explainable reasoning for high-risk automated decisions.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Analyze the conflict between blockchain immutability and an individual\'s "right to be forgotten."',
              answer:
                'Conflict:\n- Right to Erasure / Right to be Forgotten (GDPR Art. 17 / India DPDP Act correction & erasure): Requires controllers to delete personal data once purpose expires or consent is withdrawn.\n- Blockchain Immutability: Every confirmed block is cryptographically chained across thousands of distributed nodes; deleting or altering past on-chain records breaks ledger consensus.\n\nPractical Solutions:\n1. Off-Chain Personal Storage: Store PII in mutable off-chain databases and record only non-identifying cryptographic hashes/pointers on-chain; deleting the off-chain record + encryption key renders the on-chain hash meaningless.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Explain the role of corporate ethics boards in governing emerging technologies.',
              answer:
                '1. Pre-Deployment Risk Review: Assess AI, biometric, and data products for bias, safety, privacy, and societal harm before launch.\n2. Ethical Guidelines & Red Lines: Establish enforceable internal standards (e.g., banning dark patterns or unconsented surveillance).\n3. Whistleblower & Grievance Channels: Provide protected escalation paths when engineers flag unsafe shortcuts.\n4. Continuous Auditing & Accountability: Monitor post-deployment model drift and advise executive boards independently of short-term profit pressures.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-cle',
    subjectId: 'btech-cle',
    subjectTitle: 'Cyber Laws & Ethics',
    code: '3000B06FT076',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: 'any_two_5',
    spec: {
      paperNumber: 4,
      focusSubtitle: 'CERT-In, Human Rights Online, Workplace Monitoring & AI/DAO Governance',
      units: [
        {
          unitTitle: CLE_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Classify cybercrimes based on target (individuals, property, and government) with suitable examples.',
              answer:
                '1. Crimes Against Individuals: Target personal dignity, privacy, or safety — e.g., cyberstalking, morphing/revenge porn, cyberbullying, online defamation, phishing.\n2. Crimes Against Property / Organizations: Target financial assets, IP, or corporate IT — e.g., credit-card fraud, ransomware encryption, software piracy, corporate data theft.\n3. Crimes Against Government / Society: Target national security, sovereignty, or critical infrastructure — e.g., cyber terrorism (Section 66F), attacks on power grids/defense portals, spreading online hate/sedition.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss cross-border extradition challenges when cyber offenders operate from foreign jurisdictions.',
              answer:
                '1. Dual Criminality Requirement: Extradition typically requires the act to be a punishable crime in both countries; discrepancies in cyber statutes can block handover.\n2. Absence of Extradition Treaties: Offenders choose non-treaty safe-haven states.\n3. Sovereignty & Political Exceptions: States sometimes refuse to extradite their own nationals or allege political motives.\n4. Evidentiary Thresholds: Foreign courts demand properly authenticated, lawfully acquired digital evidence before approving extradition, taking months or years.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Evaluate the effectiveness of national cybersecurity policies in protecting critical infrastructure.',
              answer:
                'Strengths (e.g., India’s National Cyber Security Policy & NCIIPC):\n- Designated Protected Systems under Section 70 IT Act for power, banking, telecom, transport, and defense.\n- Mandatory CERT-In audits, CSIRT sector teams, and incident reporting timelines.\n\nGaps & Improvement Needs:\n- Legacy Operational Technology (OT/SCADA) remains difficult to patch without downtime.\n- Supply-chain vulnerabilities in imported hardware/software.\n- Shortage of skilled cybersecurity auditors and uneven compliance across smaller state utilities and private vendors.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain social engineering attacks and discuss psychological factors exploited by cyber offenders.',
              answer:
                'Social Engineering manipulates human psychology rather than software flaws to extract secrets or induce unsafe actions (phishing, vishing, pretexting, baiting, tailgating).\n\nPsychological Triggers Exploited:\n1. Urgency & Fear: "Your bank account will be blocked in 30 minutes" bypasses critical verification.\n2. Authority & Trust: Impersonating police, tax officers, or CEOs induces compliance.\n3. Greed / Curiosity: Lottery prizes, fake job offers, or "free gift" attachments.\n4. Reciprocity & Helpfulness: Exploiting polite instincts at office doors or IT helpdesks.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss the major forensic and technical bottlenecks in investigating cybercrimes in India.',
              answer:
                '1. Huge Case Volume vs. Lab Backlog: Limited accredited forensic labs cause months-long delays in extracting device images.\n2. Encryption & App Architecture: End-to-end encrypted messaging and device-level full-disk encryption limit post-seizure recovery.\n3. Volatile Cloud/ISP Logs: Short retention by telcos/platforms before complaints reach investigators.\n4. Non-Standard Section 63 BSA / 65B Certificates: Procedural errors during seizure invalidate crucial digital evidence in trials.\n5. Rapid Mule-Account Transfers: Stolen funds split across dozens of accounts/crypto within minutes.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Explain how multi-factor authentication (MFA) reduces the risk of account takeover attacks.',
              answer:
                'Account takeover (ATO) occurs when attackers use breached, phished, or brute-forced passwords to hijack user accounts.\n\nHow MFA Defends:\n1. Defense-in-Depth: Requires an independent second factor beyond the stolen password.\n2. Neutralizes Credential Stuffing: Reused passwords from third-party leaks fail at the MFA prompt.\n3. Phishing-Resistant MFA (FIDO2/WebAuthn hardware keys): Cryptographically binds authentication to the legitimate domain, blocking even real-time adversary-in-the-middle phishing proxies.\n4. Real-Time Alerting: Unexpected MFA push notifications warn users immediately of password compromise.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Outline the major cyber offences and corresponding penalties specified under the IT Act, 2000.',
              answer:
                '1. Section 65 (Tampering with source documents): Up to 3 years imprisonment and/or Rs 2 lakh fine.\n2. Section 66 (Computer-related offences / hacking with dishonest intent): Up to 3 years and/or Rs 5 lakh fine.\n3. Section 66C & 66D (Identity theft / cheating by personation using computer): Up to 3 years and Rs 1 lakh fine.\n4. Section 66E (Violation of privacy — capturing/transmitting private areas): Up to 3 years and/or Rs 2 lakh fine.\n5. Section 66F (Cyber terrorism): Up to life imprisonment.\n6. Section 67 / 67A / 67B (Obscene / sexually explicit / child sexual abuse material): 3–7 years and fines up to Rs 10 lakh.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Describe the role and mandate of CERT-In (Indian Computer Emergency Response Team) in cybersecurity.',
              answer:
                'Designated under Section 70B of the IT Act, 2000 as India’s national nodal agency for cybersecurity incident management.\n\nKey Mandates:\n1. Collect, analyze, and disseminate cyber threat intelligence and vulnerability advisories.\n2. Forecast and issue emergency alerts for malware, ransomware, and zero-day flaws.\n3. Coordinate incident response, emergency containment, and forensic guidance.\n4. Issue binding compliance directions (e.g., 2022 Directions: mandatory 6-hour incident reporting, NTP clock synchronization, 180-day log retention) and empanel security auditors.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Discuss user rights and responsibilities in cyberspace under the Indian legal framework.',
              answer:
                'User Rights:\n1. Right to Privacy & Data Protection (Article 21 Puttaswamy judgment & DPDP Act 2023): Informed consent, access, correction, erasure, and compensation for negligent data leaks (Sec 43A).\n2. Freedom of Expression Online (Article 19(1)(a), affirmed in Shreya Singhal 2015) subject to reasonable constitutional restrictions.\n3. Grievance Redressal: Right to report illegal/impersonating content to platform Grievance Officers and cybercrime portals.\n\nUser Responsibilities:\n- Avoid defamation, piracy, impersonation, hate speech, CSAM, or unauthorized access; practice cyber hygiene and report incidents truthfully.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Discuss the role of cyber forensics in cybercrime investigations and judicial proceedings in India.',
              answer:
                'Cyber Forensics bridges technical attacks and courtroom proof:\n1. Evidence Recovery & Timeline Reconstruction: Recovers deleted files, registry artifacts, malware binaries, and IP logs to establish how a breach occurred.\n2. Attribution Support: Links devices, MAC/IMEI IDs, metadata, and communication records to suspects.\n3. Admissibility Compliance: Ensures imaging, SHA-256 hashing, write-blocking, and mandatory electronic-evidence certificates (Section 63 BSA / 65B Evidence Act) withstand judicial scrutiny.\n4. Exoneration of the Innocent: Objective forensic timelines also prove when accounts/devices were remotely compromised without user involvement.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Explain the human rights perspectives of cybercrimes and challenges in safeguarding rights online.',
              answer:
                'Human Rights Affected Online: Right to Privacy, Freedom of Speech & Access to Information, Non-Discrimination, Protection of Children, and Protection of Women from Gender-Based Digital Violence (deepfakes, cyberstalking, non-consensual imagery).\n\nSafeguarding Challenges:\n1. Anonymity shields perpetrators of online hate and harassment.\n2. Blanket internet shutdowns or overbroad takedowns risk infringing free speech and livelihoods.\n3. Algorithmic amplification of harassment outpaces slow judicial remedies.\n4. Digital divide leaves marginalized and less digitally literate users disproportionately vulnerable.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Discuss the ethical issues surrounding workplace digital monitoring and employee privacy.',
              answer:
                'Employers deploy monitoring tools (activity trackers, keyloggers, webcam snapshots, email inspection) for security and productivity, raising ethical dilemmas:\n1. Invasion of Personal Boundaries: Especially severe in remote/work-from-home settings where home privacy is compromised.\n2. Erosion of Trust & Mental Stress: Micromanagement causes burnout and signals distrust.\n3. Disproportionate Data Collection: Capturing personal banking/health tabs opened during breaks.\n\nEthical Balance: Strictly limit monitoring to company assets/security logs, disclose monitoring policies transparently, apply data minimization, and avoid covert surveillance.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Discuss the ethical dilemmas associated with autonomous systems and AI accountability.',
              answer:
                '1. Moral Decision-Making ("Trolley Dilemmas"): Autonomous vehicles or triage AI face unavoidable harm trade-offs with no universal moral formula.\n2. Responsibility Gap: When an autonomous drone, trading bot, or surgical robot errs without deliberate human instruction, fault splits ambiguously across designers, data curators, owners, and operators.\n3. Loss of Meaningful Human Control: Lethal autonomous weapon systems risk dehumanizing life-or-death decisions.\n4. Over-Reliance & Deskilling: Human operators blindly trust opaque AI outputs ("automation bias").',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Explain governance and ethical challenges in Decentralized Autonomous Organizations (DAOs).',
              answer:
                'A DAO coordinates treasury and rules via blockchain smart contracts and token-holder voting rather than a traditional board.\n\nChallenges:\n1. Legal Personhood & Liability Vacuum: Unclear whether members face unlimited joint personal liability when sued or taxed.\n2. Governance Centralization ("Whale Control"): Wealthy token holders dominate votes, undermining democratic decentralization.\n3. Code-Exploit Vulnerability: Flash-loan governance attacks or flawed smart contracts can drain treasuries.\n4. Regulatory & AML Risk: Pseudonymous participation complicates KYC, sanctions compliance, and minority investor protection.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Propose practical strategies to improve public awareness of cyber laws and digital ethics.',
              answer:
                '1. Curriculum Integration: Embed cyber hygiene, netiquette, and IT Act essentials in school and university syllabi.\n2. Multilingual Grassroots Campaigns: Short regional-language videos, SMS alerts, and street/community workshops targeting rural citizens, elderly users, and small merchants.\n3. Gamified & Employer Drills: Simulated phishing exercises and mandatory annual security training in workplaces.\n4. Accessible Reporting Signage: Publicize Helpline 1930 and cybercrime.gov.in prominently at banks, ATM booths, and digital payment apps.',
            },
          ],
        },
      ],
    },
  }),

  buildCsvtuPaper({
    idPrefix: 'btech-cle',
    subjectId: 'btech-cle',
    subjectTitle: 'Cyber Laws & Ethics',
    code: '3000B06FT076',
    maxMarks: 50,
    minPassMarks: 17,
    patternType: 'any_two_5',
    spec: {
      paperNumber: 5,
      focusSubtitle: 'Full Mock Examination — Evidence Admissibility, Deepfakes & Professional Ethics',
      units: [
        {
          unitTitle: CLE_UNITS[0],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Differentiate between hard law (statutes) and soft law (guidelines/ethics) in regulating cyberspace.',
              answer:
                '1. Legal Binding Force: Hard law (e.g., IT Act 2000, DPDP Act 2023) consists of binding statutes enforced through courts, fines, and imprisonment; soft law (ethical codes, ISO standards, industry best practices, voluntary AI principles) is non-binding or self-regulatory.\n2. Speed & Adaptability: Hard law undergoes slow legislative processes; soft law adapts rapidly to emerging tech.\n3. Complementarity: Soft law often shapes norms that later mature into hard-law regulations and judicial standards of "reasonable care".',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Explain the admissibility of electronic evidence in legal proceedings.',
              answer:
                'Electronic records (emails, server logs, WhatsApp chats, CCTV footage, forensic disk images) are prone to alteration, so statutes impose strict authentication conditions:\n1. Statutory Framework (India): Governed by Section 65A–65B of the Indian Evidence Act / Section 63 of the Bharatiya Sakshya Adhiniyam (BSA), 2023.\n2. Primary vs. Secondary Certificate: When producing printouts or copies (secondary electronic evidence), a mandatory signed certificate must identify the electronic record, describe the producing device, and confirm lawful control and normal operation.\n3. Integrity Support: Cryptographic hashes (SHA-256) and unbroken Chain of Custody corroborate authenticity (Anvar P.V. / Arjun Panditrao rulings).',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Discuss why continuous updating of cyber laws is essential to keep pace with technological innovation.',
              answer:
                '1. New Attack Surfaces: Cloud computing, 5G IoT, generative AI, and crypto assets create harms not contemplated in 2000-era statutes.\n2. Preventing Legal Loopholes: Outdated definitions let novel offences (e.g., AI voice cloning fraud or SIM-swap syndicates) escape clear prosecution.\n3. Constitutional Alignment: Laws must reflect evolving fundamental rights jurisprudence (e.g., Puttaswamy privacy mandate -> DPDP Act 2023).\n4. Global Interoperability: Updating rules aligns domestic cybersecurity with international incident-response and cross-border commerce standards.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[1],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain insider threats and botnets as major cybersecurity risks for organizations.',
              answer:
                'Insider Threats: Security risks originating from employees, contractors, or partners possessing legitimate access — either malicious (selling customer data, planting logic bombs out of grievance) or negligent (falling for phishing, misconfiguring cloud buckets). Mitigated via least privilege, DLP, and exit offboarding.\n\nBotnets: Networks of internet-connected devices (PCs, servers, IoT cameras) silently infected with malware and controlled remotely by a "botmaster" via Command-and-Control (C2) servers to launch massive DDoS attacks, spam campaigns, or credential stuffing.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss the role of transnational policing and intelligence sharing in curbing global cybercrime.',
              answer:
                '1. Joint Takedown Operations: Agencies (Interpol, Europol, FBI, CBI/I4C) coordinate synchronized raids to seize C2 servers and arrest operators across borders simultaneously.\n2. Threat Intelligence Exchange: Sharing Indicators of Compromise (IoCs), malware signatures, and darknet actor profiles prevents duplicated attacks across countries.\n3. 24/7 Preservation Networks: Rapid cross-border communication preserves volatile ISP/cloud data ahead of formal MLAT paperwork.\n4. Financial Chokepoints: Global AML/FATF cooperation freezes laundered crypto and international mule funds.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Write a note on password hygiene and the risks of password reuse across online platforms.',
              answer:
                'Risks of Password Reuse: When one low-security forum or website suffers a database breach, attackers run automated credential-stuffing bots testing those exact email/password pairs against high-value targets (banking, corporate SSO, primary email).\n\nPassword Hygiene Practices:\n1. Unique Passwords Everywhere: Never reuse passwords across accounts (use a reputable password manager).\n2. Length & Complexity: Prefer 12–16+ character random passphrases.\n3. Enable MFA: Protects accounts even if passwords leak.\n4. Breach Monitoring & Immediate Rotation: Change compromised passwords immediately; avoid writing passwords on sticky notes or unencrypted files.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[2],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Explain the appellate remedies available under the IT Act, 2000 for aggrieved parties.',
              answer:
                '1. First Appeal (Section 57): Any person aggrieved by an order of the Controller of Certifying Authorities or an Adjudicating Officer (compensation claims up to Rs 5 crore) may appeal to the Appellate Tribunal (TDSAT) within 45 days (condonable for sufficient cause).\n2. Tribunal Procedure (Section 58): Follows natural justice, exercises civil-court summoning/discovery powers, and may confirm, modify, or set aside the order.\n3. Second Appeal to High Court (Section 62): Any person aggrieved by the Appellate Tribunal’s decision may appeal on any question of fact or law to the High Court within 60 days.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss the importance of access controls and encryption in safeguarding sensitive electronic records.',
              answer:
                'Access Controls (Authentication, Authorization, RBAC, Least Privilege):\n- Ensure only verified, authorized users view or modify sensitive records (medical, payroll, source code).\n- Prevent horizontal privilege escalation and limit insider-threat blast radius.\n\nEncryption (At Rest: AES-256; In Transit: TLS 1.3):\n- Converts readable plaintext into unreadable ciphertext without secret keys.\n- Even if a laptop is stolen, a cloud bucket leaks, or network traffic is sniffed, encrypted data remains unintelligible, protecting privacy and fulfilling "reasonable security practices" under Section 43A IT Act / DPDP Act.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Summarize the main objectives of the IT (Amendment) Act, 2008.',
              answer:
                '1. Technology Neutrality: Broadened "digital signatures" to "electronic signatures" (Section 3A) so newer authentication methods gain legal validity.\n2. Addressing Modern Cybercrimes: Introduced explicit offences for phishing/identity theft (66C), impersonation (66D), privacy invasion (66E), cyber terrorism (66F), and CSAM (67B).\n3. Corporate Data Protection Duty: Added Section 43A imposing liability on companies failing to protect sensitive personal data.\n4. Intermediary Safe Harbor Reform: Updated Section 79 balancing platform immunity with due-diligence takedown duties.\n5. National Nodal Agency: Empowered CERT-In (Section 70B) and Critical Information Infrastructure protection (Section 70A).',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[3],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Differentiate between volatile and non-volatile digital evidence during forensic data acquisition.',
              answer:
                'Volatile Evidence:\n- Resides in temporary memory/state and vanishes upon power-off or reboot — e.g., RAM contents, running processes, open network sockets, ARP/routing tables, unencrypted disk-encryption keys, and clipboard data.\n- Acquisition Priority: Must be captured FIRST ("Order of Volatility") on a live system.\n\nNon-Volatile Evidence:\n- Persists across power cycles on physical storage — e.g., HDDs/SSDs, USB drives, SD cards, server audit logs, and optical media.\n- Acquisition Priority: Captured after volatile data via hardware write-blockers and bit-stream forensic imaging.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Discuss data sovereignty conflicts faced by multinational cloud service providers.',
              answer:
                '1. Conflicting National Laws: One country’s law (e.g., US CLOUD Act) may compel a cloud provider to hand over data stored in foreign regions, clashing with local data-protection/blocking statutes (EU GDPR, India DPDP Act).\n2. Localization vs. Efficiency: Mandatory local storage fragments global load-balancing, disaster recovery replication, and cost optimization.\n3. Lawful Interception & Encryption: Host governments may demand decryption or log access that conflicts with global customer privacy pledges.\n4. Mitigation: Sovereign cloud regions, customer-managed encryption keys (BYOK/HYOK), and cross-border adequacy agreements.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Explain the ethical implications of doxxing, cyberbullying, and online harassment.',
              answer:
                '1. Real-World Physical & Psychological Harm: Doxxing (maliciously publishing home addresses, phone numbers, workplace details) invites stalking, swatting, and physical danger; cyberbullying causes severe anxiety, depression, and academic/career withdrawal.\n2. Asymmetric Power & Mob Amplification: Anonymous mobs pile onto one victim permanently.\n3. Chilling Effect on Expression: Drives women, journalists, and marginalized voices out of public digital spaces.\n4. Ethical Duty: Users and platforms must never weaponize private data, must verify contexts, and must actively condemn and report harassment.',
            },
          ],
        },
        {
          unitTitle: CLE_UNITS[4],
          parts: [
            {
              label: '(a)',
              marks: 5,
              prompt: 'Discuss the ethical and legal governance challenges posed by deepfakes and synthetic media.',
              answer:
                'Deepfakes use generative AI (GANs/diffusion models) to fabricate hyper-realistic fake video, audio, or images.\n\nGovernance Challenges:\n1. Harms & Abuse: Non-consensual intimate deepfakes, political election disinformation, and CEO/family voice-cloning financial scams.\n2. Rapid Realism vs. Detection: Watermarking and deepfake detectors struggle against open-source model weights.\n3. Evidentiary Erosion ("Liar’s Dividend"): Genuine video/audio evidence in courts or journalism gets dismissed as "possibly AI-faked".\n4. Legal Remedies: Need clear statutory prohibitions, mandatory synthetic-media disclosures/C2PA provenance tags, and rapid platform takedowns.',
            },
            {
              label: '(b)',
              marks: 5,
              prompt: 'Explain the relationship between green computing, sustainability, and ethical technology design.',
              answer:
                'Green Computing means designing, operating, and disposing of IT systems with minimal environmental footprint.\n\nEthical Connection:\n1. Energy & Carbon Stewardship: Large AI training clusters, hyper-scale data centers, and Proof-of-Work blockchains consume vast electricity and cooling water; ethical engineers optimize algorithms, adopt renewables, and avoid wasteful Proof-of-Work.\n2. Anti-Planned Obsolescence & E-Waste: Right-to-repair, modular hardware, and long-term software updates curb toxic electronic waste dumped in developing regions.\n3. Intergenerational Justice: Sustainable engineering protects climate stability for future generations.',
            },
            {
              label: '(c)',
              marks: 5,
              prompt: 'Discuss the importance of professional codes of ethics for software engineers and IT professionals.',
              answer:
                'Codes of ethics (e.g., ACM / IEEE-CS Software Engineering Code of Ethics) anchor technical power in public responsibility:\n1. Public Safety & Trust First: Prevents shipping insecure medical, aviation, banking, or autonomous software under commercial pressure.\n2. Rejecting Deceptive Design: Prohibits dark patterns, covert spyware, or algorithmic discrimination.\n3. Honesty & Competence: Ensures engineers report security vulnerabilities truthfully, respect confidentiality/IP, and work within competence.\n4. Ethical Whistleblowing Guide: Gives practitioners moral and professional backing to refuse unlawful or harmful instructions.',
            },
          ],
        },
      ],
    },
  }),
];
