export const projects = [
  {
    id: "clearspeak",
    number: "01",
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
    github: "", // Add your GitHub URL here
    demo: "",   // Add your live demo URL here
    featured: true,
    color: "blue",
    gradient: "from-blue-500/20 to-violet-500/20",
    accentColor: "#7295FF",
  },
  {
    id: "api-engine",
    number: "02",
    title: "API Engine",
    category: "Backend Engineering | API Automation | Web Technologies",
    tags: ["Backend", "API", "Django"],
    description:
      "API Engine is a proof-of-concept application built with Django REST Framework. It accepts a public website URL, uses a sub-agent to navigate and analyze the page DOM, extracts relevant content, and serves the extracted information through a dynamic API endpoint.",
    longDescription:
      "API Engine automates the process of turning any public website into a structured API. It accepts a URL, navigates the page, analyzes the DOM structure, extracts meaningful content, and returns it as a clean, queryable API endpoint — enabling developers to consume web content programmatically.",
    features: [
      "Public URL input interface",
      "Automated website navigation and analysis",
      "DOM content extraction and structuring",
      "Dynamic API endpoint generation",
      "Backend integration using Django REST Framework",
    ],
    tech: ["Django REST Framework", "Python", "Web Scraping", "REST API", "DOM Analysis"],
    image: "/images/api-engine.jpg",
    github: "https://github.com/Devanshuthakur124/dynamic_api_engine",
    demo: "",   // Add your live demo URL here
    featured: true,
    color: "violet",
    gradient: "from-violet-500/20 to-purple-500/20",
    accentColor: "#A78BFA",
  },
  {
    id: "dropix",
    number: "03",
    title: "Dropix",
    category: "Full-Stack Development | Cloud Storage",
    tags: ["Full-Stack", "Cloud", "Microservices"],
    description:
      "Dropix is a cloud storage platform built using a full-stack and microservices-oriented architecture. It focuses on secure file management, intelligent file analytics, and convenient file sharing.",
    longDescription:
      "Dropix is a modern cloud storage solution featuring secure authentication, intelligent file analytics, and easy file sharing. Its microservices architecture ensures scalability and reliability, while the React frontend delivers a smooth user experience backed by a robust Node.js and Python microservice ecosystem.",
    features: [
      "Secure authentication and authorization",
      "File management with upload, download, and organization",
      "Shareable file links with configurable access",
      "Intelligent file analytics and insights",
      "Microservices-based architecture",
      "CI/CD integration for continuous deployment",
      "Scalable file processing pipeline",
    ],
    tech: ["React.js", "Node.js", "SQL", "Python", "FastAPI", "Microservices"],
    image: "/images/dropix.jpg",
    github: "", // Add your GitHub URL here
    demo: "",   // Add your live demo URL here
    featured: false,
    color: "emerald",
    gradient: "from-emerald-500/20 to-teal-500/20",
    accentColor: "#10B981",
  },
  {
    id: "movie-rating",
    number: "04",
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
      "Random Forest Regressor as primary model",
      "Rating prediction on a 0.5–5.0 scale",
      "Feature attribution and importance analysis",
      "Model evaluation using RMSE",
      "Comparison with Ridge Regression baseline",
      "Analysis of user activity, popularity, and genre patterns",
    ],
    tech: ["Python", "scikit-learn", "Random Forest", "Pandas", "NumPy", "Data Analysis"],
    image: "/images/movie-rating.svg",
    github: "", // Add your GitHub URL here
    demo: "",   // Add your live demo URL here
    featured: false,
    color: "orange",
    gradient: "from-orange-500/20 to-amber-500/20",
    accentColor: "#F97316",
  },
];
