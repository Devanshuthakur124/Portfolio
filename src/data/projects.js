export const projects = [
  {
    id: "clearspeak",
    number: "01",
    tone: "neon",
    sprite: "chat",
    title: "ClearSpeak",
    category: "Artificial Intelligence | Accessibility | Computer Vision",
    tags: ["AI", "Accessibility", "Computer Vision"],
    description:
      "ClearSpeak is a bidirectional Indian Sign Language accessibility platform designed to bridge communication between sign language users and people who do not understand sign language.",
    longDescription:
      "ClearSpeak addresses communication barriers between sign language users and those unfamiliar with it. The platform uses real-time webcam-based hand gesture recognition to convert sign language into text and spoken voice, while also converting typed English into Indian Sign Language grammar — creating a fully bidirectional communication experience.",
    features: [
      "Real-time webcam-based hand gesture recognition",
      "Converts sign language gestures into text and spoken voice",
      "Converts typed English into Indian Sign Language grammar",
      "Groq Llama-3 integration for language processing",
      "Dynamic 3D generative hand avatar",
      "Browser-based experience — no specialized hardware required",
    ],
    tech: ["Python", "Computer Vision", "Groq Llama-3", "JavaScript", "WebRTC", "Three.js"],
    image: "/images/clearspeak.jpg",
    github: "",
    demo: "",
    featured: true,
  },
  {
    id: "api-engine",
    number: "02",
    tone: "ink",
    sprite: "route",
    title: "API Engine",
    category: "Backend Engineering | API Automation | Web Technologies",
    tags: ["Backend", "API", "Django"],
    description:
      "API Engine is a proof-of-concept application built with Django REST Framework. It accepts a public website URL, uses a sub-agent to navigate and analyze the page DOM, extracts relevant content, and serves the extracted information through a dynamic API endpoint.",
    longDescription:
      "API Engine automates the process of turning any public website into a structured API. It accepts a URL, navigates the page, analyzes the DOM structure, extracts meaningful content, and returns it as a clean, queryable API endpoint with Docker containerization.",
    features: [
      "Public URL input interface & dynamic API generation",
      "Autonomous sub-agent web DOM navigation and extraction",
      "Decoupled dual-endpoint architecture (/api/generate/ & /api/serve/<id>/)",
      "Dockerized multi-stage build with automated migrations",
      "Backend integration using Django REST Framework",
    ],
    tech: ["Django REST", "Python 3.11", "Sub-agents", "Docker", "SQLite"],
    image: "/images/api-engine.jpg",
    github: "https://github.com/Devanshuthakur124/dynamic_api_engine",
    demo: "",
    featured: true,
  },
  {
    id: "dropix",
    number: "03",
    tone: "butter",
    sprite: "drop",
    title: "Dropix",
    category: "Full-Stack Development | Cloud Storage",
    tags: ["Full-Stack", "Cloud", "Microservices"],
    description:
      "Dropix is a cloud storage platform built using a full-stack and microservices-oriented architecture. It focuses on secure file management, intelligent file analytics, and convenient file sharing.",
    longDescription:
      "Dropix is a modern cloud storage solution featuring secure authentication, intelligent file analytics, and easy file sharing. Its microservices architecture ensures scalability and reliability, while the React frontend delivers a smooth user experience backed by Node.js and FastAPI.",
    features: [
      "Secure authentication and authorization",
      "File management with upload, download, and organization",
      "Shareable file links with configurable access",
      "Intelligent file analytics and insights",
      "Microservices-based architecture & CI/CD integration",
    ],
    tech: ["React.js", "Node.js", "SQL", "Python", "FastAPI", "Microservices"],
    image: "/images/dropix.jpg",
    github: "",
    demo: "",
    featured: true,
  },
  {
    id: "movie-rating",
    number: "04",
    tone: "white",
    sprite: "screen",
    title: "Movie Rating Prediction",
    category: "Machine Learning | Data Science",
    tags: ["Machine Learning", "Data Science", "Python"],
    description:
      "A supervised machine learning project using over 100,000 MovieLens ratings to investigate user rating behavior and predict movie ratings.",
    longDescription:
      "This project applies supervised machine learning to the MovieLens dataset to analyze and predict user movie ratings. Using Random Forest Regression as the primary model, it investigates patterns in user behavior, movie popularity, and genre preferences to achieve accurate rating predictions on a 0.5–5.0 scale.",
    features: [
      "Analysis of 100,000+ MovieLens ratings",
      "Comprehensive data preprocessing pipeline",
      "Random Forest Regressor vs Ridge Regression baseline",
      "Rating prediction on a 0.5–5.0 scale evaluated via RMSE",
      "Feature attribution across user activity, popularity & genres",
    ],
    tech: ["Python", "Scikit-learn", "Random Forest", "Pandas", "NumPy"],
    image: "/images/movie-rating.svg",
    github: "",
    demo: "",
    featured: true,
  },
];

export const workbenchProjects = [
  {
    name: "Docly — AI Research & RAG Platform",
    what: "Enterprise Advanced RAG platform indexing 50+ IEEE papers with ChromaDB HNSW and Groq Llama 3.3 70B (>300 tok/s, 96.4% faithfulness).",
    stack: "React.js · FastAPI · ChromaDB · Groq LPU · Python",
    github: "https://github.com/Devanshuthakur124",
  },
  {
    name: "AI Virtual Assistant & Task Suite",
    what: "Voice-controlled desktop AI executing 8+ OS automation commands with offline SpeechRecognition + pyttsx3 (<750ms latency).",
    stack: "Python · SpeechRecognition · Pyttsx3 · Subprocess",
    github: "https://github.com/Devanshuthakur124/Ai-Virtual-Assistant",
  },
];
