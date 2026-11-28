export const resumeData = {
  name: 'Devanshu Thakur',
  role: 'AI/ML & Full-Stack Software Engineer',
  location: 'Bilaspur, Himachal Pradesh, India',
  phone: '+91 90151 72265',
  email: 'devanshuthakur124@gmail.com',
  linkedin: 'https://www.linkedin.com/in/devanshuthakur124/',
  github: 'https://github.com/Devanshuthakur124',
  summary:
    'Dynamic and innovation-driven B.Tech Computer Science & Engineering (AI & ML) student with proven hands-on expertise in building production-ready full-stack applications, intelligent RAG pipelines, and autonomous web-to-API systems. Demonstrated competence engineering resilient architectures with Python, Django REST Framework, FastAPI, React.js, Node.js, ChromaDB, Groq LPU, and PostgreSQL. Seeking an AI/ML or Full-Stack Engineering role to drive measurable business impact.',
  skills: [
    {
      label: 'Languages',
      items: 'Python, Java, C, C++, JavaScript (ES6+), SQL (PostgreSQL, MySQL), HTML5, CSS3',
    },
    {
      label: 'AI & Deep Learning',
      items: 'RAG Pipelines, ChromaDB (HNSW), NLP, Sentence-Transformers, Groq LPU (Llama 3.3 70B)',
    },
    {
      label: 'Backend & Cloud',
      items: 'Django REST Framework, FastAPI, Node.js, Express.js, Flask, RESTful APIs, JWT Auth, Docker',
    },
    {
      label: 'Frontend & Mobile',
      items: 'React.js, React Native, Bootstrap, Tailwind CSS, Web Audio API, Android SDK (Java)',
    },
    {
      label: 'Databases & Cloud',
      items: 'PostgreSQL, MongoDB, MySQL, Firebase (Auth/Firestore), SQLite, AWS, GCP basics',
    },
    {
      label: 'Core CS & Tools',
      items: 'Data Structures & Algorithms (DSA), OOPs, DBMS, OS, Git, Linux, Docker, VS Code',
    },
  ],
  projects: [
    {
      title: 'Docly: AI Research & Documental Intelligence Platform',
      stack: 'React.js, FastAPI, ChromaDB, Groq LPU, Llama 3.3 70B, Python',
      bullets: [
        'Co-architected an enterprise Advanced RAG platform processing complex multi-column scientific literature, reducing scholarly paper synthesis time by 78.4% across 50 benchmark IEEE papers.',
        'Implemented dense vector search with ChromaDB HNSW indexing (384-dim all-MiniLM-L6-v2), attaining a verified 96.4% faithfulness score and 94.8% answer relevance.',
        'Leveraged Groq LPU infrastructure running Llama 3.3 70B, enabling streaming synthesis at >300 tokens/second with strict deterministic [Page N] citation grounding eliminating hallucinations.',
        'Engineered an Academic Media Studio generating automated PowerPoint (.pptx) decks, live interactive Mermaid.js diagrams, and real-time CrossRef / Semantic Scholar bibliographic verification.',
      ],
    },
    {
      title: 'Dynamic API Engine: Autonomous Web-to-API Platform',
      stack: 'Django REST Framework, Python 3.11, Autonomous Sub-agents, Docker, SQLite',
      bullets: [
        'Architected an on-demand API generation engine deploying autonomous sub-agents to traverse public web DOM structures, extract core content entities, and synthesize dynamic REST API endpoints on the fly.',
        'Constructed a decoupled dual-endpoint architecture (/api/generate/ and /api/serve/<id>/), automating JSON schema discovery and database persistence with <1.2s execution response.',
        'Containerized service utilizing Docker with multi-stage builds and automated migration pipelines, ensuring reliable cross-environment reproducibility and zero-downtime microservice portability.',
      ],
    },
    {
      title: 'AI Virtual Assistant & Task Automation Suite',
      stack: 'Python, SpeechRecognition, Pyttsx3, OS / Subprocess Automation',
      bullets: [
        'Engineered an automated voice-controlled AI assistant executing 8+ critical desktop operations: live query lookup, application launching, system volume control, news scraping, and media playback.',
        'Integrated SpeechRecognition with the pyttsx3 offline TTS engine, achieving <750ms command execution latency with 100% offline functionality and zero paid API dependencies.',
      ],
    },
    {
      title: 'Spotify Full-Stack Web Music Player',
      stack: 'JavaScript (ES6+), Web Audio API, HTML5, CSS3, Node.js',
      bullets: [
        'Developed a responsive music streaming interface featuring real-time playback control, dynamic queue management, persistent seek bars, and volume normalization.',
        'Implemented dynamic playlist state management with smooth 60 FPS transitions, optimizing bundle size and reducing initial asset load latency by 35%.',
      ],
    },
  ],
  education: [
    {
      institution: "Amritsar Group of Colleges (Autonomous | NAAC 'A' Grade)",
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      period: '2023 – 2027',
    },
    {
      institution: 'Senior Secondary Education (Class XII)',
      degree: 'Non-Medical Science & Mathematics, HPBOSE Board',
      period: '2022 – 2023',
    },
  ],
  certifications: [
    { title: 'The Joy of Computing with Python', issuer: 'IIT Madras (NPTEL)' },
    { title: 'Intro to Machine Learning', issuer: 'IIT Madras (NPTEL)' },
    { title: 'Cloud Computing & Distributed Systems', issuer: 'NPTEL' },
    { title: 'Full-Stack Web Development', issuer: 'Udemy' },
    { title: 'Data Structures & Algorithms in Java', issuer: 'Coding Ninjas' },
    { title: 'Computer Architecture', issuer: 'IIT Madras (NPTEL)' },
  ],
  achievements: [
    {
      title: 'Open Source Contributor',
      detail:
        'Actively maintaining 7+ public software repositories with full Docker, CI/CD, and API documentation workflows on GitHub.',
    },
    {
      title: 'Research Platform Contributor',
      detail:
        'Core contributor to the Docly AI project evaluating multi-column PDF RAG accuracy across 50 IEEE benchmark papers.',
    },
    {
      title: 'Technical Lead & Mentor',
      detail:
        'Conducted campus coding sessions and workshops on Python automation and Django REST Framework at AGC.',
    },
    {
      title: 'Hackathon & Project Finalist',
      detail:
        'Recognized for exceptional system design and rapid prototyping in departmental software challenges.',
    },
  ],
}
