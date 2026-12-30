import type { SamplePaper } from '../../types/exam';
import { buildCsvtuPaper } from './btechBuilder';
import type { BtechPaperSpec } from './btechBuilder';

const CNSS_SPECS: BtechPaperSpec[] = [
  {
    paperNumber: 1,
    focusSubtitle: 'Standard University Level – Forouzan & Kurose Pattern',
    units: [
      {
        unitTitle: 'Unit I: Introduction to Computer Networking',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'What is Wi-Fi? Explain its advantages and disadvantages.',
            answer: 'Wi-Fi (Wireless Fidelity, IEEE 802.11) uses radio waves (2.4 GHz / 5 GHz / 6 GHz) to connect devices wirelessly to a LAN and the Internet via an Access Point. Advantages: mobility, easy installation without cabling, multi-device support, scalability. Disadvantages: limited range, signal interference/attenuation through walls, lower security than wired Ethernet if unencrypted.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Explain the OSI reference model and describe the functions of each layer. Compare it with the TCP/IP model.',
            answer: 'OSI 7 Layers: (1) Physical (bits, signals, media), (2) Data Link (framing, MAC addressing, error detection), (3) Network (logical IP addressing, routing), (4) Transport (end-to-end delivery, TCP/UDP, ports, flow control), (5) Session (dialog control, sync), (6) Presentation (encryption, compression, syntax), (7) Application (HTTP, SMTP, FTP user services). Comparison with TCP/IP: OSI has 7 layers vs TCP/IP 4 layers (Network Interface, Internet, Transport, Application); OSI separates Session & Presentation explicitly whereas TCP/IP merges them into Application; OSI is a theoretical reference model while TCP/IP is the practical Internet protocol suite.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Explain networking topologies (Star, Ring, Bus, Tree, Mesh, Hybrid) with neat diagrams. Write the advantages and disadvantages of each.',
            answer: 'Bus: Single backbone cable; cheap, easy setup, but backbone break halts network. Star: Nodes connect to central switch/hub; easy fault isolation, scalable, but central switch is single point of failure. Ring: Closed loop with token passing; orderly access, no collisions, but single node break disrupts ring unless dual-ring. Tree: Hierarchical star-bus; scalable for campuses, but root failure affects subtrees. Mesh: Dedicated point-to-point links; highest fault tolerance & privacy, but expensive n(n−1)/2 cabling. Hybrid: Combines two+ topologies (e.g., Star-Bus) balancing cost and reliability.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Explain the different types of networks (LAN, MAN, PAN, CAN, WAN) with their typical range, advantages, and disadvantages.',
            answer: 'PAN (~1–10 m, Bluetooth/USB): low power, personal devices, short range. LAN (~10 m–1 km, Ethernet/Wi-Fi in office/lab): high speed, low latency, local administration. CAN (~1–5 km, university campus/industrial park): connects multiple buildings, moderate cost. MAN (~5–50 km, city-wide cable/fibre): links branches across a metro, higher cost. WAN (>50 km to global, Internet/MPLS): connects cities/countries, global reach, higher latency, security & operational costs.',
          },
        ],
      },
      {
        unitTitle: 'Unit II: Crimping & Punching',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'What is a network switch? Explain its primary working function.',
            answer: 'A Network Switch is a Data Link (Layer 2) device that connects devices within a LAN. It inspects incoming Ethernet frame MAC addresses, builds a MAC address table, and forwards frames ONLY to the specific destination port—eliminating unnecessary broadcasts and minimizing collisions.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Explain different wired communication media: Unshielded Twisted-Pair (UTP), Shielded Twisted-Pair (STP), and RJ-45 connectors.',
            answer: 'UTP: 4 twisted copper pairs inside an outer PVC jacket without metallic shield; lightweight, inexpensive, used in CAT5e/CAT6 LANs (100m max). STP: Adds braided foil/mesh shielding around pairs or overall bundle to block EMI/crosstalk in noisy industrial environments; costlier and needs grounding. RJ-45 (Registered Jack-45): Standard 8P8C modular connector crimped onto twisted-pair Ethernet cables to plug into NICs, switches, and patch panels.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Explain the color coding of CAT5 cable according to TIA/EIA-568A and 568B conventions.',
            answer: 'TIA/EIA-568A (Pins 1–8): 1-White/Green, 2-Green, 3-White/Orange, 4-Blue, 5-White/Blue, 6-Orange, 7-White/Brown, 8-Brown. TIA/EIA-568B (Pins 1–8): 1-White/Orange, 2-Orange, 3-White/Green, 4-Blue, 5-White/Blue, 6-Green, 7-White/Brown, 8-Brown. Straight-through uses same standard (usually 568B) on both ends; Crossover uses 568A on one end and 568B on the other (swapping Tx/Rx pairs 1-2 with 3-6).',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Explain the working and types of a firewall. Differentiate between Hubs, Bridges, Routers, Gateways, and Repeaters.',
            answer: 'Firewall inspects incoming/outgoing traffic against security rules (Types: Packet-Filtering, Stateful Inspection, Proxy/Application, Next-Gen Firewall). Devices: Repeater (L1 regenerates signal), Hub (L1 multiport repeater, shared collision domain), Bridge (L2 filters traffic between 2 LAN segments via MAC), Router (L3 routes IP packets between networks), Gateway (L4–L7 translates between dissimilar protocols).',
          },
        ],
      },
      {
        unitTitle: 'Unit III: Control & Monitoring of Network Devices and Network Security',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'What is remote desktop software? Give two examples.',
            answer: 'Remote desktop software allows a user or administrator to view and control another computer’s graphical desktop over a LAN or the Internet as if sitting in front of it. Examples: TeamViewer, AnyDesk (also Microsoft RDP / Chrome Remote Desktop).',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Explain modern network security and discuss the various types of threats in a computer network.',
            answer: 'Modern network security protects confidentiality, integrity, and availability (CIA) of data in transit and devices using defense-in-depth (firewalls, IDS/IPS, encryption, Zero Trust). Threats: Malware (viruses, ransomware, trojans), Phishing & Social Engineering, Denial of Service (DoS/DDoS), Man-in-the-Middle (MITM) eavesdropping, SQL Injection, Insider threats, and Rogue Access Points.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'What is remote management of network devices? Explain the audit process of a switch, router, and access point.',
            answer: 'Remote management configures and monitors switches, routers, and APs from a central console via encrypted protocols (SSH, HTTPS, SNMPv3). Audit process: (1) Inventory & firmware version check, (2) Verify default passwords disabled & RBAC/MFA enabled, (3) Inspect open ports/unused interfaces (shut unused switch ports), (4) Review ACLs, routing tables, VLANs, and Wi-Fi encryption (WPA2/WPA3), (5) Verify syslog/SNMP logging & config backups.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Describe the various LAN security and Wi-Fi security considerations to be taken care of while designing a network.',
            answer: 'LAN Security: VLAN segmentation (isolating guest/IoT/admin traffic), Port Security (MAC limiting/802.1X NAC), DHCP Snooping, ARP Inspection, disabling unused ports. Wi-Fi Security: Enforce WPA3 or WPA2-AES (avoid WEP/TKIP), 802.1X RADIUS enterprise auth, separate Guest SSID with client isolation, rogue AP detection, strong passphrase & hidden/managed management VLAN.',
          },
        ],
      },
      {
        unitTitle: 'Unit IV: Introduction to Surveillance Systems',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'What is an intrusion alarm system? State one commercial application.',
            answer: 'An intrusion alarm system detects unauthorized physical entry into a protected zone using sensors (PIR motion, magnetic door contacts, glass-break detectors) and triggers sirens, alerts, or monitoring center notifications. Commercial application: Bank vaults and jewelry showrooms after business hours.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Differentiate between analog and digital (IP) cameras. Explain the role and types of IP cameras in the current scenario.',
            answer: 'Analog CCTV transmits video over coaxial cable to a DVR, limited resolution and requires separate power cables. IP cameras digitize and compress video (H.264/H.265), transmit over Ethernet/PoE or Wi-Fi to an NVR/cloud, support HD/4K, remote mobile viewing, and AI analytics. Types: Dome, Bullet, PTZ, Fisheye/360°, Thermal, and Wireless IP cameras.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Explain DVR (Digital Video Recorder) and NVR (Network Video Recorder) in surveillance systems. Compare their features.',
            answer: 'DVR encodes and records video from analog CCTV cameras connected via coaxial BNC cables; processing happens at the DVR. NVR receives pre-encoded digital video streams over Ethernet/IP from IP cameras (often powered via PoE); higher resolution (4K), PoE single-cable convenience, better scalability, and smart analytics support.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Explain Pan-Tilt-Zoom (PTZ), thermal imaging, and night vision cameras with their applications.',
            answer: 'PTZ Cameras: Motorized horizontal pan, vertical tilt, and optical zoom for wide-area tracking (airports, stadiums, highways). Thermal Imaging Cameras: Detect infrared heat signatures rather than visible light; ideal for perimeter security in total darkness, fog, or smoke (borders, power plants). Night Vision (IR) Cameras: Use IR LEDs to illuminate scenes invisibly for clear monochrome night footage (warehouses, residential gates).',
          },
        ],
      },
      {
        unitTitle: 'Unit V: Installation, Maintenance & Emerging Trends',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'What is IoT-based surveillance?',
            answer: 'IoT-based surveillance connects smart cameras, motion/environmental sensors, smart locks, and alarms over IP networks so they communicate autonomously, send real-time mobile alerts, and trigger automated responses (e.g., turning on floodlights upon motion).',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Explain the steps involved in planning, site survey, and designing of a surveillance system.',
            answer: '1. Requirement Analysis (threat assessment, coverage goals, retention days). 2. Site Survey (lighting/backlight conditions, entry/exit choke points, blind spots, mounting heights, power & cable routes). 3. Camera Selection & FOV Calculation (indoor/outdoor IP ratings, lens focal length). 4. Network & Storage Sizing (bitrate × cameras × retention days + PoE budget). 5. Layout Blueprint & Compliance Check.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Describe cloud-based surveillance systems and edge computing in detail.',
            answer: 'Cloud Surveillance (VSaaS) streams encrypted video directly to remote cloud servers for off-site storage, centralized multi-site viewing, automatic updates, and elastic retention. Edge Computing processes AI tasks (motion/face/plate detection) directly inside the camera or local gateway before uploading, cutting WAN bandwidth usage, reducing latency, and enhancing privacy.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Explain global standards and ethical/regulatory considerations for surveillance systems (GDPR, HIPAA, etc.).',
            answer: 'GDPR (EU): Requires lawful basis, public CCTV signage notices, data minimization, limited retention periods, and strict access controls. HIPAA (US Healthcare): Protects patient privacy—prohibits cameras inside clinical exam areas where Protected Health Information (PHI) is exposed and mandates encrypted storage. Ethical duties: avoid covert intrusive monitoring, mask private neighbouring areas, and maintain audit logs.',
          },
        ],
      },
    ],
  },
  {
    paperNumber: 2,
    focusSubtitle: 'Hardware, Media & Security Focus',
    units: [
      {
        unitTitle: 'Unit I: Introduction to Computer Networking',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Differentiate between Bluetooth and Wi-Fi technologies.',
            answer: 'Bluetooth (IEEE 802.15.1): PAN (~10m), low bandwidth (~1–3 Mbps), ultra-low power, ideal for peripherals/audio. Wi-Fi (IEEE 802.11): LAN (~30–100m), high bandwidth (100 Mbps–several Gbps), higher power draw, designed for high-speed Internet and multi-device networking.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'What are the five fundamental components of a data communication system? Explain with a neat diagram.',
            answer: 'Five components: (1) Message (data—text, audio, video to transmit), (2) Sender (device generating message—PC/phone), (3) Receiver (destination device), (4) Transmission Medium (physical path—twisted pair, optical fibre, or radio waves), (5) Protocol (set of rules governing timing, syntax, and error handling). Diagram shows Sender → [Message over Medium governed by Protocol] → Receiver.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Compare Star, Ring, and Bus topologies with respect to cabling cost, fault tolerance, and ease of troubleshooting.',
            answer: 'Bus: Lowest cabling cost, poor fault tolerance (single break downs network), hard troubleshooting. Star: Higher cable cost (dedicated runs to switch), good node fault tolerance (one cable cut affects only 1 PC, though central switch is critical), easiest troubleshooting via switch LEDs. Ring: Moderate cabling, low fault tolerance unless dual-ring, moderate troubleshooting (break breaks token circulation).',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Give an overview of Ethernet and its role in Local Area Networks (LANs).',
            answer: 'Ethernet (IEEE 802.3) is the dominant wired LAN standard operating at Physical and Data Link layers. It uses 48-bit MAC addresses, structured frames with FCS error checking, and evolved from shared coaxial CSMA/CD to full-duplex switched Fast Ethernet (100 Mbps), Gigabit Ethernet (1 Gbps), and 10GbE over CAT5e/CAT6 and optical fibre.',
          },
        ],
      },
      {
        unitTitle: 'Unit II: Crimping & Punching',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Define repeaters and transceivers in networking.',
            answer: 'Repeater: Physical-layer device that receives attenuated signals, regenerates/reshapes clean bits, and retransmits them to extend cable distance. Transceiver: Combined Transmitter + Receiver module (e.g., SFP optical transceiver) that converts electrical signals to optical/RF signals and vice versa.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Explain the step-by-step procedure for crimping a CAT5/CAT6 cable with an RJ-45 connector and testing it.',
            answer: 'Steps: (1) Strip ~2 cm of outer jacket carefully without nicking inner insulation. (2) Untwist and flatten all 8 wires in TIA/EIA-568B order (WO, O, WG, B, WB, G, WBr, Br). (3) Trim wire tips evenly (~1.2 cm). (4) Insert firmly into RJ-45 plug until copper tips touch front and jacket sits under strain-relief tab. (5) Crimp firmly with RJ-45 crimping tool. (6) Repeat on other end and verify Pins 1–8 sequence & continuity using an RJ-45 LAN cable tester.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Explain the importance of a Firewall and a Gateway in designing a large enterprise network.',
            answer: 'Firewall enforces perimeter and internal segmentation policies—blocking unauthorized ports, DDoS floods, and malware traffic between untrusted Internet, DMZ, and trusted internal LAN. Gateway bridges networks using different architectures/protocols (e.g., translating enterprise VoIP/PSTN or IoT Zigbee/MQTT to IP cloud), enabling seamless heterogeneous integration.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Compare a network Switch and a Router in terms of OSI layer, addressing, and packet forwarding.',
            answer: 'Switch: Layer 2 (Data Link), uses 48-bit hardware MAC addresses, forwards frames within a single LAN/subnet using CAM table, creates separate collision domains per port (same broadcast domain). Router: Layer 3 (Network), uses logical IP addresses, forwards packets across distinct IP networks/subnets using Routing Tables, separates broadcast domains.',
          },
        ],
      },
      {
        unitTitle: 'Unit III: Control & Monitoring of Network Devices and Network Security',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'What are the primary goals of network security (CIA triad)?',
            answer: 'CIA Triad: (1) Confidentiality — ensuring data is readable only by authorized parties (via encryption/ACLs); (2) Integrity — preventing unauthorized modification in transit/storage (hashes, HMAC); (3) Availability — ensuring networks and services remain accessible to legitimate users (redundancy, DDoS protection).',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'What is TeamViewer? Explain the tools and security risks associated with remote desktop applications.',
            answer: 'TeamViewer is a cross-platform remote desktop & support tool enabling screen sharing, file transfer, and unattended access via encrypted sessions. Tools: AnyDesk, Chrome Remote Desktop, MS RDP, VNC. Security Risks: Credential brute-forcing, phishing users into sharing session IDs, unpatched client vulnerabilities, lateral movement if unattended access lacks 2FA/IP whitelisting.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Explain the basic principles of securing a corporate network against unauthorized access.',
            answer: 'Principles: Defense-in-depth, Principle of Least Privilege, Network Segmentation (VLANs & DMZ), Strong Authentication (802.1X + MFA), Encryption in transit (TLS/VPN/SSH), Endpoint Protection & Patch Management, Continuous Monitoring (IDS/SIEM logs), and disabling unused services/ports.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Discuss wireless security protocols (WEP, WPA2, WPA3) and mitigation of rogue access points.',
            answer: 'WEP: Obsolete RC4 24-bit IV, crackable in minutes. WPA2: Uses AES-CCMP (strong) with PSK or 802.1X Enterprise. WPA3: Introduces SAE (Simultaneous Authentication of Equals) resisting offline dictionary attacks and mandates Protected Management Frames (PMF). Rogue AP Mitigation: WIPS/WLC RF scanning, 802.1X port authentication, disabling unauthorized Ethernet jacks.',
          },
        ],
      },
      {
        unitTitle: 'Unit IV: Introduction to Surveillance Systems',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'Define a surveillance system and state its importance in public safety.',
            answer: 'A surveillance system monitors behavior, activities, or assets using cameras, sensors, and recording/analytics tools. Public safety importance: deters street crime, aids rapid emergency response, assists post-incident forensic investigation, and manages traffic/crowds.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'What is motion detection? Explain the design of an intrusion alarm surveillance system using a motion detector.',
            answer: 'Motion detection identifies movement via Passive Infrared (PIR) heat change, microwave Doppler, or pixel-frame comparison. Design: PIR sensor covers entry corridor → wires to Alarm Control Panel (armed via keypad/RFID) → paired with IP camera recording pre/post-motion buffer → triggers local siren, push alert, and NVR event bookmark upon breach.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Discuss cloud storage and edge computing architectures for modern video surveillance.',
            answer: 'Cloud Architecture streams video via HTTPS/RTSP to cloud buckets for off-site redundancy, AI search, and multi-branch management. Edge Architecture runs video analytics (person/vehicle detection, compression) on camera SoCs or local edge boxes—transmitting only relevant clips/metadata to cloud, saving 70–90% bandwidth and ensuring recording continues if Internet drops.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Explain the applications of CCTV surveillance across commercial, industrial, and residential sectors.',
            answer: 'Commercial: Retail POS theft prevention, bank ATMs, malls, access audit. Industrial: Hazardous zone monitoring, assembly-line QA, perimeter thermal intrusion, PPE compliance. Residential: Gate intercoms, parcel/porch monitoring, elder/child safety, smart mobile alerts.',
          },
        ],
      },
      {
        unitTitle: 'Unit V: Installation, Maintenance & Emerging Trends',
        parts: [
          {
            label: '(a)',
            marks: 4,
            prompt: 'State two limitations of using drones in surveillance.',
            answer: '1. Limited battery flight endurance (typically 20–45 minutes per charge) and weather vulnerability (high winds/rain). 2. Strict aviation regulations (DGCA/FAA no-fly zones) and severe privacy/noise concerns over populated areas.',
          },
          {
            label: '(b)',
            marks: 8,
            prompt: 'Discuss the components of drones and their emerging applications in surveillance systems.',
            answer: 'Components: Frame, brushless motors & propellers, ESCs, flight controller (IMU/GPS), LiPo battery, RF telemetry link, gimbal-stabilized optical/thermal camera. Applications: Large perimeter/border patrol, disaster search & rescue, pipeline/power-line inspection, crowd safety overflight, and automated dock-based security patrols.',
          },
          {
            label: '(c)',
            marks: 8,
            prompt: 'Explain equipment placement, cabling layout, and troubleshooting best practices during surveillance maintenance.',
            answer: 'Placement: Mount cameras 3–4m high out of tamper reach, avoid direct glare/backlight, ensure overlapping FOVs. Cabling: Use outdoor UV-rated/conduit CAT6, maintain <100m PoE runs, label both cable ends, install surge protectors & UPS. Troubleshooting: Check PoE link LEDs, test cable continuity, inspect IR cut-filter, verify NVR disk SMART health & firmware.',
          },
          {
            label: '(d)',
            marks: 8,
            prompt: 'Discuss privacy concerns and ethical auditing practices for public CCTV deployments.',
            answer: 'Privacy Concerns: Mass biometric tracking, function creep, unauthorized leaks, chilling effect on public assembly. Ethical Auditing: Periodic Data Protection Impact Assessments (DPIAs), strict RBAC & dual-control footage export logs, automatic retention deletion schedules, privacy masking over private windows, and independent oversight reviews.',
          },
        ],
      },
    ],
  },
  {
    paperNumber: 3,
    focusSubtitle: 'Architecture & Protocol Focus',
    units: [
      {
        unitTitle: 'Unit I: Introduction to Computer Networking',
        parts: [
          { label: '(a)', marks: 4, prompt: 'List any four major advantages of computer networking.', answer: '1. Resource sharing (printers, storage, internet). 2. Fast electronic communication (email, VoIP, video). 3. Centralized data management & backup. 4. Cost efficiency and collaborative teamwork.' },
          { label: '(b)', marks: 8, prompt: 'Explain data encapsulation and decapsulation as packets move down and up the TCP/IP protocol stack.', answer: 'Encapsulation (Sender): Application data → Transport adds TCP/UDP port header (Segment) → Internet adds IP header (Packet) → Link adds Ethernet MAC header + FCS trailer (Frame) → Physical transmits bits. Decapsulation (Receiver): Each layer strips its matching header/trailer upward from Frame → Packet → Segment → Application data.' },
          { label: '(c)', marks: 8, prompt: 'Explain Mesh and Hybrid topologies with diagrams and discuss their fault-tolerance characteristics.', answer: 'Full Mesh connects every node to every other node via n(n−1)/2 links; single or multiple link failures are automatically routed around, delivering maximum fault tolerance at high cable cost. Hybrid combines topologies (e.g., core mesh backbone linking departmental star LANs), concentrating fault tolerance at the backbone while keeping access wiring affordable.' },
          { label: '(d)', marks: 8, prompt: 'What is a Controller Area Network (CAN)? Explain its architecture and typical applications.', answer: 'CAN (ISO 11898) is a robust multi-master serial bus protocol originally built by Bosch allowing microcontrollers and sensors to communicate without a host PC using message-ID priority arbitration (CSMA/CR) over differential twisted pairs. Applications: Automotive ECUs (ABS, airbags, engine), industrial automation, medical devices, and Campus Area Networks (when CAN denotes Campus Area Network spanning multi-building LANs).' },
        ],
      },
      {
        unitTitle: 'Unit II: Crimping & Punching',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is the function of a wireless Access Point (AP)?', answer: 'A wireless Access Point bridges wireless IEEE 802.11 client devices onto a wired Ethernet LAN, broadcasting SSIDs, handling wireless authentication/encryption, and forwarding frames between Wi-Fi stations and the wired switch.' },
          { label: '(b)', marks: 8, prompt: 'Explain signal attenuation, crosstalk, and EMI in twisted-pair cables. How does STP mitigate these issues?', answer: 'Attenuation: Gradual loss of signal strength over distance due to copper resistance/capacitance. Crosstalk (NEXT/FEXT): Electromagnetic coupling of signals from adjacent wire pairs. EMI: External noise from motors, power lines, or fluorescent ballasts. STP wraps conductive foil/braided shielding around wire pairs and cable bundle and drains induced noise to earth ground, neutralizing EMI and alien crosstalk.' },
          { label: '(c)', marks: 8, prompt: 'Explain the difference between straight-through and crossover Ethernet cables and when each is used.', answer: 'Straight-Through Cable (568B–568B or 568A–568A): Pins 1–8 map 1-to-1; used to connect UNLIKE devices (PC ↔ Switch, Switch ↔ Router). Crossover Cable (568A–568B): Swaps Tx (1,2) and Rx (3,6); used to connect LIKE devices directly (PC ↔ PC, Switch ↔ Switch without Auto-MDIX).' },
          { label: '(d)', marks: 8, prompt: 'Describe the functions and applications of Modems, Hubs, Bridges, and Switches in a campus network.', answer: 'Modem: Modulates/demodulates digital LAN data over ISP DSL/cable/fibre lines at campus WAN edge. Hub: Legacy L1 broadcaster (rarely used due to collisions). Bridge: L2 segment separator reducing traffic across two legacy wings. Switch: Core & distribution L2/L3 workhorse connecting classrooms, labs, and PoE APs/cameras cleanly.' },
        ],
      },
      {
        unitTitle: 'Unit III: Control & Monitoring of Network Devices and Network Security',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Briefly explain what is meant by a network device audit.', answer: 'A network device audit is a systematic inspection of switches, routers, firewalls, and APs—reviewing firmware patches, user accounts, ACL rules, open ports, VLANs, and logs—to uncover misconfigurations and security vulnerabilities.' },
          { label: '(b)', marks: 8, prompt: 'Discuss common network attacks such as DDoS, Man-in-the-Middle (MITM), and phishing.', answer: 'DDoS: Botnets overwhelm a server/link with flood traffic (SYN/UDP/HTTP floods) denying legitimate access. MITM: Attacker intercepts/alters communication silently between client and server (e.g., ARP spoofing, rogue Wi-Fi). Phishing: Deceptive emails/pages trick users into revealing credentials or installing malware.' },
          { label: '(c)', marks: 8, prompt: 'Explain remote device management practices including SSH, SNMP, and firmware hardening.', answer: 'SSH (Port 22): Encrypted CLI access replacing insecure Telnet. SNMPv3: Monitors device CPU, interface errors, and link traps using authentication & encryption (avoiding clear-text SNMPv1/v2c community strings). Firmware Hardening: Apply vendor security patches, disable unused HTTP/Telnet/CDP services, enforce management ACLs and strong passwords.' },
          { label: '(d)', marks: 8, prompt: 'Discuss LAN security considerations including VLAN segmentation and port security.', answer: 'VLAN Segmentation isolates departments (Finance, CCTV, Guest Wi-Fi) into separate broadcast domains so malware cannot spread laterally. Port Security limits allowed MAC addresses per switch port (e.g., max 1–2, shutdown/restrict on violation), blocking unauthorized laptops or rogue switches plugged into wall jacks.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Introduction to Surveillance Systems',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Differentiate between DVR and NVR storage systems.', answer: 'DVR encodes analog coax feeds locally at the recorder (lower cost, legacy coax). NVR receives digital IP streams already encoded inside IP cameras over Ethernet/PoE (higher resolution, single-cable PoE, remote analytics).' },
          { label: '(b)', marks: 8, prompt: 'Explain how thermal imaging cameras work and where they outperform standard optical cameras.', answer: 'Thermal cameras use microbolometer sensors to detect long-wave infrared radiation (heat) emitted by objects above absolute zero and map temperature differences into false-color/grayscale images. They outperform optical cameras in zero-light darkness, heavy fog, smoke, rain, and camouflaged foliage for perimeter intrusion detection.' },
          { label: '(c)', marks: 8, prompt: 'Explain video recording, storage capacity considerations, and cloud backup in digital surveillance.', answer: 'Storage depends on Camera Count × Bitrate (resolution, FPS, H.265 codec) × Recording Hours/Day (continuous vs motion-triggered) × Retention Days (e.g., 30 days) + RAID redundancy overhead. Cloud backup mirrors critical motion clips or alerts off-site so footage survives local NVR theft or fire.' },
          { label: '(d)', marks: 8, prompt: 'Describe the integration of IP cameras, motion detectors, and intrusion alarms into a unified security system.', answer: 'Unified Security (VMS + PSIM): External PIR/door sensors wire into camera alarm-I/O pins or IP alarm controllers; triggered sensors force nearby PTZ cameras to slew to preset zones, switch NVR recording to high FPS, sound sirens, lock access doors, and push live video pop-ups to guard consoles.' },
        ],
      },
      {
        unitTitle: 'Unit V: Installation, Maintenance & Emerging Trends',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is a site survey in surveillance installation?', answer: 'A physical pre-installation inspection of the premises to map camera mounting locations, lighting glare, blind spots, cable lengths, power sources, and weatherproofing requirements before buying or installing hardware.' },
          { label: '(b)', marks: 8, prompt: 'Explain how IoT integration enhances smart surveillance systems and automated alerting.', answer: 'IoT links cameras with smart lighting, RFID badges, smoke/gas detectors, and cloud APIs. On an anomalous event (after-hours door breach or thermal spike), the system automatically activates floodlights, locks gates, sends SMS/app snapshots with timestamps, and logs events in a central dashboard without manual polling.' },
          { label: '(c)', marks: 8, prompt: 'Discuss routine maintenance, camera cleaning, firmware updates, and fault troubleshooting in CCTV networks.', answer: 'Maintenance schedule: Clean camera domes/lenses quarterly, inspect waterproof glands & cable connectors for corrosion, test UPS backup runtime, verify NVR HDD health & recording retention, apply signed firmware patches, and troubleshoot no-video faults by checking PoE power, IP ping, and RJ-45 crimps.' },
          { label: '(d)', marks: 8, prompt: 'Explain GDPR compliance requirements for storing and processing surveillance video data.', answer: 'GDPR mandates: (1) Clear visible CCTV signage stating data controller & purpose; (2) Lawful basis / legitimate interest; (3) Storage limitation (delete footage promptly after 14–30 days unless needed for incident); (4) Encryption & access logs; (5) Fulfilling Subject Access Requests (SARs) with third-party face blurring.' },
        ],
      },
    ],
  },
  {
    paperNumber: 4,
    focusSubtitle: 'Design & Deployment Focus',
    units: [
      {
        unitTitle: 'Unit I: Introduction to Computer Networking',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define a Wide Area Network (WAN) and give one real-world example.', answer: 'A WAN spans large geographical distances (cities, countries, or continents) connecting multiple LANs/MANs over leased telecom lines, optical backbones, or satellites. Example: The global Internet or a bank’s nationwide ATM network.' },
          { label: '(b)', marks: 8, prompt: 'Describe the functions of the Physical, Data Link, Network, and Transport layers of the OSI model.', answer: 'Physical (L1): Transmits raw bitstreams as electrical/optical/radio signals and defines connectors/voltages. Data Link (L2): Frames bits, assigns MAC addresses, performs CRC error detection & switch forwarding. Network (L3): Handles logical IP addressing and best-path packet routing across subnets. Transport (L4): Provides process-to-process port delivery, segmentation/reassembly, reliability (TCP), and flow/congestion control.' },
          { label: '(c)', marks: 8, prompt: 'Explain Tree topology and compare it with Star and Bus topologies.', answer: 'Tree topology arranges multiple Star clusters hierarchically connected to a central Bus/Root switch. Compared to Bus (single cable, cheap, fragile) and Star (single hub/switch, limited span), Tree easily scales across multi-floor campuses and isolates branch faults, though failure of the root backbone isolates lower tiers.' },
          { label: '(d)', marks: 8, prompt: 'Explain how the Internet, Ethernet, and Wi-Fi work together to connect end-user devices.', answer: 'A laptop/phone connects wirelessly via Wi-Fi (802.11) to an Access Point/Router; the AP bridges frames onto wired Ethernet (802.3) switches within the local LAN; the edge Router translates/routes IP packets over the ISP’s WAN fiber backbone onto the global Internet using TCP/IP and DNS.' },
        ],
      },
      {
        unitTitle: 'Unit II: Crimping & Punching',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is the function of a Modem in data communication?', answer: 'A Modem (Modulator-Demodulator) converts digital binary data from a router/PC into analog/modulated signals suited for telephone, coax cable, or fibre-optic ISP lines, and demodulates incoming carrier signals back into digital bits.' },
          { label: '(b)', marks: 8, prompt: 'Compare UTP and STP cables in terms of construction, cost, shielding, and maximum distance.', answer: 'Construction: UTP has 4 unshielded twisted copper pairs in PVC; STP adds metallic foil/braid shield around pairs/cable + drain wire. Cost: UTP is cheaper; STP is costlier and bulkier. Shielding: UTP relies solely on twist cancellation; STP blocks heavy external EMI/RFI. Distance: Both support 100 metres max per Ethernet segment.' },
          { label: '(c)', marks: 8, prompt: 'Draw and label the pin-out diagrams for TIA/EIA-568A and TIA/EIA-568B standards.', answer: 'Pin order left-to-right (clip facing away, gold pins up): 568A = [1:WG, 2:G, 3:WO, 4:B, 5:WB, 6:O, 7:WBr, 8:Br]; 568B = [1:WO, 2:O, 3:WG, 4:B, 5:WB, 6:G, 7:WBr, 8:Br]. Notice Orange and Green pairs swap between pins (1,2) and (3,6), while Blue (4,5) and Brown (7,8) stay identical.' },
          { label: '(d)', marks: 8, prompt: 'Explain how Firewalls, Routers, and Gateways are positioned at the perimeter of an organizational network.', answer: 'Perimeter Architecture: ISP WAN link enters Edge Router (handles BGP/static routing & basic ACLs) → connects to Next-Gen Perimeter Firewall (creates 3 zones: Untrusted WAN, DMZ for public web/mail servers, Trusted Internal LAN) → Application/Protocol Gateways inspect/translate specialized traffic (e.g., VoIP SIP, mail proxy) before reaching internal switches.' },
        ],
      },
      {
        unitTitle: 'Unit III: Control & Monitoring of Network Devices and Network Security',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is the purpose of NetMeeting or similar remote collaboration tools?', answer: 'Remote collaboration tools (like legacy NetMeeting, Zoom, Teams, or TeamViewer) enable real-time audio/video conferencing, desktop screen sharing, whiteboarding, and remote assistance across distributed teams.' },
          { label: '(b)', marks: 8, prompt: 'Discuss insider threats vs. external threats in computer networks and how to mitigate them.', answer: 'Insider Threats originate from employees/contractors misusing legitimate credentials (data theft, sabotage); mitigated via Least Privilege, DLP, behavior monitoring, and prompt offboarding. External Threats originate outside (hackers, ransomware, DDoS); mitigated via firewalls, IDS/IPS, MFA, email filtering, and patching.' },
          { label: '(c)', marks: 8, prompt: 'Explain configuration backup, logging, and monitoring as part of network device auditing.', answer: 'Config Backup: Automated scheduled snapshots of router/switch running-configs allow rapid recovery after hardware failure or unauthorized edits. Logging (Syslog): Centralizes login attempts, port flaps, and ACL drops with NTP timestamps. Monitoring (SNMP/NetFlow): Tracks bandwidth spikes, CPU health, and anomalous traffic.' },
          { label: '(d)', marks: 8, prompt: 'Describe best practices for securing an enterprise Wi-Fi network.', answer: 'Use WPA3-Enterprise / WPA2-Enterprise with 802.1X RADIUS per-user authentication, isolate Guest Wi-Fi on a separate VLAN with internet-only firewall rules, enforce WIPS rogue AP alerts, enable Protected Management Frames, disable WPS, and restrict AP admin interfaces to management VLAN.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Introduction to Surveillance Systems',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is a PTZ (Pan-Tilt-Zoom) camera?', answer: 'A PTZ camera is a motorized surveillance camera capable of panning horizontally (up to 360°), tilting vertically, and optically zooming in/out remotely or via automated presets to monitor wide expanses.' },
          { label: '(b)', marks: 8, prompt: 'Compare analog CCTV systems and modern IP-based digital surveillance systems.', answer: 'Analog CCTV: Coax cabling + separate power, DVR encoding, lower resolution, limited cable runs, hard to scale. IP Digital: CAT6 PoE single-cable power+data, high-def 4K/AI edge analytics, NVR/cloud recording, encrypted streams, easy remote scaling across campuses.' },
          { label: '(c)', marks: 8, prompt: 'Explain the role of edge computing in reducing bandwidth usage for IP surveillance cameras.', answer: 'Instead of streaming raw 24/7 4K video over limited WAN links to the cloud, edge-enabled IP cameras run AI object detection locally—storing high-res video on microSD/local NVR and uploading only lightweight metadata, alerts, or relevant motion-triggered clips, reducing WAN bandwidth by 70–90%.' },
          { label: '(d)', marks: 8, prompt: 'Discuss residential vs. industrial surveillance requirements and camera selection criteria.', answer: 'Residential: Compact, Wi-Fi/PoE, affordable 2–4MP night-vision cameras, mobile app alerts, indoor privacy modes. Industrial: Rugged IP66/IP67 weatherproof & IK10 vandal-resistant housings, thermal/explosion-proof models, high-FPS LPR/PTZ tracking, redundant NVR RAID + UPS power.' },
        ],
      },
      {
        unitTitle: 'Unit V: Installation, Maintenance & Emerging Trends',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is meant by autonomous surveillance systems?', answer: 'Autonomous surveillance systems use AI computer vision, automated PTZ/drones, and IoT sensors to detect threats, track targets, and trigger alerts or access locks automatically without continuous human screen-watching.' },
          { label: '(b)', marks: 8, prompt: 'Explain a complete site survey checklist covering lighting, field of view, blind spots, and cable routing.', answer: 'Checklist: (1) Lighting: Check strong sunlight/headlight glare (use WDR cameras) & zero-light zones (IR/thermal). (2) FOV & Height: Verify pixels-per-foot for face/plate ID at choke points. (3) Blind Spots: Check pillars, foliage, overhangs. (4) Cable Routing: Measure <100m CAT6 paths, weatherproof conduits, surge protection, PoE switch & UPS locations.' },
          { label: '(c)', marks: 8, prompt: 'Compare on-premises NVR storage with cloud-based video surveillance systems.', answer: 'On-Premises NVR: One-time hardware CapEx, zero recurring cloud fees, keeps footage local even if Internet fails, high local LAN bandwidth, vulnerable to physical theft/fire without backup. Cloud (VSaaS): Predictable OpEx subscription, off-site disaster resilience, effortless multi-site viewing & AI updates, requires steady upload bandwidth.' },
          { label: '(d)', marks: 8, prompt: 'Discuss HIPAA and privacy regulations applicable to surveillance cameras in healthcare facilities.', answer: 'Under HIPAA, patient treatment areas, exam rooms, and screens displaying electronic Protected Health Information (ePHI) must never be captured inappropriately. Cameras are limited to public lobbies, exits, and pharmacy vaults; recorded video linked to identifiable patients must be encrypted, access-audited, and retained under strict hospital compliance policies.' },
        ],
      },
    ],
  },
  {
    paperNumber: 5,
    focusSubtitle: 'Full Mock Examination',
    units: [
      {
        unitTitle: 'Unit I: Introduction to Computer Networking',
        parts: [
          { label: '(a)', marks: 4, prompt: 'What is a Personal Area Network (PAN)? Give two examples.', answer: 'A PAN connects personal digital devices within a ~1–10 metre range around an individual. Examples: (1) Bluetooth pairing between smartphone and wireless earbuds/smartwatch; (2) USB tethering or NFC file transfer between phone and laptop.' },
          { label: '(b)', marks: 8, prompt: 'Compare the OSI 7-layer model and the TCP/IP 4-layer model in a tabular format.', answer: 'Layers: OSI has 7 (Physical, Data Link, Network, Transport, Session, Presentation, Application); TCP/IP has 4 (Link/Network Access, Internet, Transport, Application). Approach: OSI is conceptual/protocol-independent; TCP/IP grew from practical Internet protocols. Session/Presentation: Explicit in OSI, merged into Application in TCP/IP. Connectionless/Oriented: OSI Network supports both, Transport connection-oriented; TCP/IP Internet is connectionless IP, Transport supports TCP & UDP.' },
          { label: '(c)', marks: 8, prompt: 'Explain the advantages of protocol layering in computer networking.', answer: '1. Modularity: Breaks complex networking into manageable independent layers. 2. Interoperability: Different vendors’ hardware/software work together cleanly via standard interfaces. 3. Ease of Troubleshooting & Upgrade: Updating Wi-Fi (L1/L2) requires zero changes to HTTP/browser (L7). 4. Abstraction: Higher layers use services without worrying about physical hardware details.' },
          { label: '(d)', marks: 8, prompt: 'Explain how wireless technologies (Wi-Fi and Bluetooth) differ in range, bandwidth, and power consumption.', answer: 'Range: Bluetooth ~10m (Class 2) vs Wi-Fi ~30–100m indoors/outdoors. Bandwidth: Bluetooth ~1–3 Mbps (BLE lower) vs Wi-Fi 100 Mbps–9.6 Gbps (Wi-Fi 6). Power Consumption: Bluetooth/BLE uses milliwatts lasting weeks/months on small batteries; Wi-Fi consumes significantly more power for high-throughput LAN access.' },
        ],
      },
      {
        unitTitle: 'Unit II: Crimping & Punching',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Why is twisting used in UTP and STP cables?', answer: 'Twisting the two conductors of each pair tightly together cancels out Electromagnetic Interference (EMI) and reduces crosstalk between adjacent pairs, because external noise affects both wires equally and cancels at the differential receiver.' },
          { label: '(b)', marks: 8, prompt: 'Describe the RJ-45 connector and the 568B wiring standard used for horizontal Ethernet cabling.', answer: 'RJ-45 (8P8C) has 8 brass contacts crimped onto 8 insulated copper conductors for Ethernet LAN termination. TIA/EIA-568B pinout: 1-White/Orange, 2-Orange, 3-White/Green, 4-Blue, 5-White/Blue, 6-Green, 7-White/Brown, 8-Brown. Horizontal cabling runs from wall RJ-45 keystone jack to telecom closet patch panel under 90m solid-core + 10m patch cords.' },
          { label: '(c)', marks: 8, prompt: 'Differentiate between Hubs, Switches, and Routers in terms of collision domains and broadcast domains.', answer: 'Hub: All ports share 1 Collision Domain and 1 Broadcast Domain (half-duplex collisions). Switch: Each port is a separate Collision Domain, while all ports (in default VLAN) share 1 Broadcast Domain. Router: Every router interface creates a separate Collision Domain AND a separate Broadcast Domain.' },
          { label: '(d)', marks: 8, prompt: 'Explain the types and advantages of network components: Repeaters, Bridges, Gateways, and Firewalls.', answer: 'Repeaters extend cable reach by regenerating attenuated signals. Bridges segment busy LANs at L2 reducing collisions. Gateways translate incompatible network protocols/architectures. Firewalls enforce security filtering rules blocking intrusions, malware, and unauthorized access.' },
        ],
      },
      {
        unitTitle: 'Unit III: Control & Monitoring of Network Devices and Network Security',
        parts: [
          { label: '(a)', marks: 4, prompt: 'State any four basic principles of network security.', answer: '1. Confidentiality (encryption/access control). 2. Integrity (tamper protection/hashing). 3. Availability (uptime/DDoS resilience). 4. Authentication & Non-Repudiation (verifying user identity & audit trails).' },
          { label: '(b)', marks: 8, prompt: 'Explain the step-by-step audit process for securing a network switch and wireless access point.', answer: 'Switch Audit: Disable unused ports, enable Port Security/802.1X, verify VLAN separation & spanning-tree BPDU guard, enforce SSHv2/disable Telnet, check firmware & syslog. AP Audit: Verify WPA2/WPA3-AES encryption, isolate Guest SSID VLAN, scan for rogue APs, rotate admin passwords, verify management ACL & latest firmware.' },
          { label: '(c)', marks: 8, prompt: 'Discuss remote management tools and the security controls required when enabling remote administration.', answer: 'Tools: SSH, HTTPS Web GUI, SNMPv3, TeamViewer/AnyDesk/RDP. Security Controls: Never expose management ports directly to public Internet—place behind VPN, enforce MFA & strong passwords, restrict via Management IP ACLs, disable legacy Telnet/HTTP, and log every admin session.' },
          { label: '(d)', marks: 8, prompt: 'Explain LAN security considerations and how to protect a local network from unauthorized devices.', answer: 'Protections: Physical port disabling in public lobbies, Switch Port Security (MAC sticky/limit), IEEE 802.1X Network Access Control (NAC) with RADIUS certificates, DHCP Snooping + Dynamic ARP Inspection, VLAN isolation for IoT/CCTV, and endpoint firewalls.' },
        ],
      },
      {
        unitTitle: 'Unit IV: Introduction to Surveillance Systems',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Define CCTV and explain its basic purpose.', answer: 'CCTV (Closed-Circuit Television) transmits video signals from cameras to specific authorized monitors/recorders over a private closed network (unlike public broadcast TV). Purpose: continuous security monitoring, crime deterrence, safety oversight, and forensic evidence capture.' },
          { label: '(b)', marks: 8, prompt: 'Explain the working and applications of night vision and thermal imaging cameras.', answer: 'Night Vision (IR): Built-in 850nm IR LEDs illuminate dark scenes invisibly while an IR-sensitive CMOS sensor records clear black-and-white video (used in parking lots, homes, corridors). Thermal Cameras: Detect passive body/object heat radiation without any light; excel in zero visibility, smoke, fog, and long-range perimeter/border security.' },
          { label: '(c)', marks: 8, prompt: 'Discuss DVR, NVR, cloud storage, and edge computing as recording and storage options in surveillance.', answer: 'DVR records analog coax feeds; NVR records digital PoE IP camera streams locally with RAID; Cloud Storage stores encrypted off-site footage for multi-site resilience; Edge Computing performs AI filtering and local SD/gateway caching before selective cloud upload.' },
          { label: '(d)', marks: 8, prompt: 'Explain the purpose and operation of motion detectors and intrusion alarm systems.', answer: 'Motion detectors sense infrared body heat changes (PIR), microwave reflection, or video pixel shifts when an intruder enters a zone. Connected to an armed intrusion control panel, they trigger audible sirens, strobe lights, NVR event tagging, and instant SMS/CMS notifications to security personnel.' },
        ],
      },
      {
        unitTitle: 'Unit V: Installation, Maintenance & Emerging Trends',
        parts: [
          { label: '(a)', marks: 4, prompt: 'Mention two key ethical principles in video surveillance.', answer: '1. Transparency & Informed Notice: Publicly inform people with clear CCTV signage rather than covert spying. 2. Proportionality & Privacy Respect: Place cameras only in legitimate security zones, excluding washrooms/private spaces and restricting footage access.' },
          { label: '(b)', marks: 8, prompt: 'Describe the planning, design, installation, and commissioning workflow of a campus surveillance system.', answer: '1. Planning & Scope (security goals, retention policy). 2. Site Survey (choke points, lighting, cable paths). 3. System Design (camera map, PoE switches, NVR storage calc, UPS). 4. Physical Installation (mounting, CAT6 crimping, weatherproofing). 5. Commissioning & Handover (IP setup, angle tuning, motion zones, user training & documentation).' },
          { label: '(c)', marks: 8, prompt: 'Discuss emerging trends in surveillance: IoT integration, cloud surveillance, drones, and autonomous systems.', answer: 'IoT links cameras with smart doors/alarms; Cloud (VSaaS) delivers scalable AI search & remote management; Autonomous Drones patrol wide industrial perimeters; Edge AI enables real-time anomaly detection, PPE/crowd analytics, and automated incident dispatch.' },
          { label: '(d)', marks: 8, prompt: 'Explain regulatory standards (GDPR, HIPAA) and how organizations ensure lawful and ethical surveillance.', answer: 'GDPR mandates lawful basis, signage notices, limited retention, and data subject access rights; HIPAA protects healthcare patient privacy from camera exposure. Organizations comply via written CCTV policies, Data Protection Impact Assessments (DPIAs), encryption, strict role-based playback logs, and automated deletion schedules.' },
        ],
      },
    ],
  },
];

export const BTECH_CNSS_PAPERS: SamplePaper[] = CNSS_SPECS.map((spec) =>
  buildCsvtuPaper({
    idPrefix: 'csvtu-cnss',
    subjectId: 'btech-cnss',
    subjectTitle: 'CNSS (Networking & Security Surveillance)',
    code: '3022B01CT022',
    maxMarks: 100,
    minPassMarks: 35,
    patternType: '4_8_8',
    spec,
  })
);
