export interface Link {
  label: string;
  url: string;
}
export const publications = [
  {
    title:
      'NASReplayLab: An Experimental Analysis of Downlink NAS Replay Protection in the srsRAN 4G UE',
    authors: ['Saad Kabir Uddin', 'Raihan Islam Arnob'],
    venue: 'arXiv',
    citation: 'arXiv:2612.05449 [cs.CR], 2026.',
    type: 'Preprint',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2612.05449' },
      { label: 'PDF', url: 'https://arxiv.org/pdf/2612.05449' },
    ],
  },
  {
    title: 'ResiliLoop: Dual-Layer Detection and Mitigation of Sensor Spoofing in Networked Controllers',
    authors: ['Saad Kabir Uddin', 'Raihan Islam Arnob'],
    venue: 'arXiv',
    citation: 'arXiv:2612.00413 [cs.CR], 2026.',
    type: 'Preprint',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2612.00413' },
      { label: 'PDF', url: 'https://arxiv.org/pdf/2612.00413' },
    ],
  },
  {
    title:
      'Explainable and CPU-Efficient Brain Tumor Classification from MRI Using Two-Phase EfficientNetB3 Fine-Tuning',
    authors: [
      'Deepro Das',
      'Saad Kabir Uddin',
      'Mohammad Alauddin',
      'Bornali Sarker',
      'Thasnim Akhter',
    ],
    venue: 'arXiv',
    citation: 'arXiv:2611.24440 [cs.CV], 2026.',
    type: 'Preprint',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2611.24440' },
      { label: 'PDF', url: 'https://arxiv.org/pdf/2611.24440' },
    ],
  },
  {
    title: 'Enhancing Iris Recognition in Less Cooperative Environments',
    authors: ['Pang Yee Yong', 'Saad Kabir Uddin', 'Sim Hiew Moi'],
    venue: 'Frontiers in Image Processing and Computer Vision',
    citation: 'chapter 4, pp. 47–60. UTM Press, 2025.',
    type: 'Book Chapter',
    links: [
      { label: 'Chapter', url: 'https://epress.utm.my/editedbook/catalog/view/229/585/6657' },
      { label: 'Book', url: 'https://epress.utm.my/editedbook/catalog/book/229' },
      {
        label: 'Google Scholar',
        url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wttp814AAAAJ&authuser=1&citation_for_view=wttp814AAAAJ:u-x6o8ySG0sC',
      },
    ],
  },
  {
    title: 'Improving the Methods of Iris Recognition In Less Cooperative Environments',
    authors: ['Saad Kabir Uddin', 'Sim Hiew Moi'],
    venue: 'UTM Computing Proceedings: Innovations in Computing Technology and Applications',
    citation: 'vol. 6, pp. 71–76, 2024.',
    type: 'Proceedings',
    links: [
      {
        label: 'Paper (PDF)',
        url: 'https://comp.utm.my/proceeding/wp-content/uploads/sites/2658/2025/01/12-Saad_Sim-Proc24-Iris.pdf',
      },
      {
        label: 'Google Scholar',
        url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wttp814AAAAJ&authuser=1&citation_for_view=wttp814AAAAJ:u5HHmVD_uO8C',
      },
    ],
  },
];

export const projects = [
  {
    title:
      'NASReplayLab: An Experimental Analysis of Downlink NAS Replay Protection in the srsRAN 4G UE',
    description:
      'Built a software-only LTE testbed to study attach signaling and how an srsRAN 4G device handles duplicate Non-Access Stratum (NAS) messages.',
    details:
      'Used Python and TShark to turn packet captures into decoded message tables and a sequence diagram of a normal LTE attach.',
    technologies: 'LTE, srsRAN 4G, ZeroMQ, Python, TShark, Matplotlib',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/NASReplayLab' },
    ],
  },
  {
    title: 'ResiliLoop: Dual-Layer Detection and Mitigation of Sensor Spoofing in Networked Controllers',
    description:
      'Built an MQTT attack proxy that injects bias, ramp, and forged messages into a simulated control loop, with a C# temperature-control simulation and local MQTTnet.Server broker.',
    details:
      'Implemented portable C defense modules for HMAC authentication, replay protection, and physics-based anomaly detection using a model observer and CUSUM. Used Python to analyze four defense configurations across seven scenarios; combined defenses detected bias, ramp, and forgery attacks within 0.2 seconds in preliminary host-based trials.',
    technologies: 'C, C#, Python, MQTT; ESP32/FreeRTOS target',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/loopshield' },
    ],
  },
  {
    title: 'Replay Lock — Replay Protection as a Protocol-State Problem Across Restarts',
    description:
      'Identified how a RAM-held replay counter resets on restart, returning the receiver to an earlier protocol state where previously captured messages can be accepted again.',
    details:
      'Only persistent counters rejected replay after restart in all 20 host trials. Python and ESP32 firmware agreed on all 49 test inputs; hardware validation is pending.',
    technologies: 'Python, C, ESP-IDF, ESP32, HMAC-SHA256, NVS',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/replay-lock' },
    ],
  },
  {
    title: 'AgentGuard – LLM Agent Security Gateway',
    description:
      'Built an ASP.NET Core security gateway between an Ollama banking agent and its tools, enforcing role permissions, task scope, and argument provenance independently of the model.',
    details:
      'Added deny-by-default policy checks and audit logging. In a simulated compromised-agent benchmark, full enforcement blocked 8/8 unauthorized calls, including data theft and transfers hidden inside legitimate requests, and allowed 3/3 legitimate calls; role-only checks blocked 3/8.',
    technologies: 'C#, ASP.NET Core, Python, Ollama, SQLite, LLM Security',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/AgentGuard' },
    ],
  },
  {
    title: 'ESP32 FreeRTOS Priority Inversion Experiment',
    description:
      'Built a controlled real-time scheduling experiment in C with ESP-IDF and FreeRTOS to measure priority inversion and evaluate priority inheritance.',
    details:
      'Compared binary semaphores and mutexes with medium-priority interference enabled and disabled. In Wokwi simulation, the mutex reduced mean high-priority lock wait from 339.3 ms to 89.7 ms (73.6%) and 200 ms deadline misses from 95/95 to 0/95 under interference. Results cover 95 measured cycles per condition after warmup in a deterministic scenario; physical ESP32 validation is pending.',
    technologies: 'C, ESP32, ESP-IDF, FreeRTOS, Wokwi, Real-Time Scheduling',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/esp32-freertos-realtime' },
    ],
  },
  {
    title: 'Roslyn Security Analyzer',
    description:
      'Built a Roslyn-based static analyzer for security issues in ASP.NET Core Web APIs, with a deliberately vulnerable banking API as its evaluation target.',
    details:
      'Implemented RSA001 to detect SQL command text assembled through string concatenation or interpolation. On the documented benchmark, it found both planted SQL injection cases and raised no warnings on three parameterized-query controls; other vulnerability categories remain on the roadmap.',
    technologies: 'C#, Roslyn, ASP.NET Core, SQLite, xUnit, Static Analysis',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/RoslynSecurityAnalyzer' },
    ],
  },
  {
    title: 'ML Backdoor Security Lab',
    description:
      'Reproduced BadNets-style training-data poisoning in a PyTorch image classifier on MNIST and evaluated fine-pruning as a defense.',
    details:
      'In single-seed experiments, poisoning 1% of training data achieved 99.82% attack success with 99.01% clean accuracy. In a separate defense experiment using the saved 10%-poisoned model (100% attack success, 99.00% clean accuracy), pruning 90% of the last convolutional layer’s channels and fine-tuning reduced attack success to 50.06% while retaining 97.90% clean accuracy, showing the defense’s limits in this setting.',
    technologies: 'Python, PyTorch, torchvision, MNIST, Matplotlib, Jupyter',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/ml-backdoor-security-lab' },
    ],
  },
  {
    title: 'PacketLens',
    description:
      'Built a Rust packet analyzer for Ethernet and IPv4 with a dependency-free CLI for offline PCAP files, optional live capture, and an egui desktop interface.',
    details:
      'Decodes TCP, UDP, and ICMP headers and distinguishes truncated capture records from malformed packets. The desktop interface shows a filterable packet table, decoded headers, protocol summaries, and a packet-rate chart.',
    technologies: 'Rust, PCAP, Ethernet, IPv4, egui, Npcap, libpcap',
    links: [
      { label: 'GitHub', url: 'https://github.com/saadkabiruddin/packetlens' },
    ],
  },
];

export const experience = [
  {
    organization: 'The Dhaka Mercantile Co-operative Bank Ltd.',
    position: 'Software Engineer (Senior Technical Officer)',
    period: 'November 2024 – Present',
    responsibilities: [
      "Enforced branch-level record access from the authenticated user's identity rather than a caller-supplied branch code.",
      'Served as primary developer and technical owner of the Case Management Application, driving architecture, database design, backend APIs, legal-case workflows, integrations, and deployment. Coordinated technical decisions and delivery with senior team members and business stakeholders.',
      'Built Member Transfer from scratch; contributed to Cheque Book Management for banking operations.',
      'Built RecWiz using ASP.NET Core Web API, Angular, TypeScript, CQRS, and EF Core. Implemented reconciliation workflows, file processing, API integration, and result management with modular architecture.',
      'Developed a centralized SMS gateway for automated notifications across banking systems.',
      'Contributed authentication, authorization, secure access control, and identity workflows to the Auth Gateway.',
      'Worked on banking application reliability, data validation, and production issue resolution.',
      'Contributing to the ongoing migration of legacy Core Banking modules to a new system using Clean Architecture and the Repository pattern.',
      'Maintained and supported an internal Email Gateway built with Python, FastAPI, React, Next.js, and SQL Server, contributing to enterprise system integration and application reliability.',
    ],
  },
  {
    organization: 'BigLedger Sdn Bhd',
    position: 'Software Developer Intern',
    period: 'September 2023 – February 2024',
    responsibilities: [
      'Contributed to ERP software development using Java and Spring Boot for backend functionality and Angular for the frontend, supporting enterprise business workflows.',
      'Investigated and corrected PostgreSQL data issues in ERP software.',
      'Supported AWS server operations and production troubleshooting.',
      'Tested ERP workflows and validated data consistency between backend APIs and the frontend.',
    ],
  },
];

export const skills = [
  { category: 'Systems Programming', items: 'C, C++, Rust' },
  { category: 'Embedded', items: 'ESP-IDF, FreeRTOS, MQTT, Wokwi' },
  { category: 'Programming Languages', items: 'C#, Python, TypeScript, JavaScript' },
  {
    category: 'Backend / Web',
    items: 'ASP.NET Core, FastAPI, Angular',
  },
  { category: 'Databases', items: 'Microsoft SQL Server, PostgreSQL' },
  {
    category: 'Machine Learning',
    items: 'PyTorch, OpenCV, scikit-learn, Albumentations, NumPy, Pandas, Matplotlib',
  },
  {
    category: 'Tools / Platforms',
    items:
      'Linux, Git, AWS, Jira, DBeaver, SQL Server Management Studio, Unity 2D',
  },
];
