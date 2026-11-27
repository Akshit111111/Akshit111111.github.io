window.portfolioProjects = [
  {
    id: "launchbrief",
    number: "01",
    title: "LaunchBrief",
    short: "An AI app that turns a rough app idea into an editable product brief.",
    description: "An AI app that turns a rough app idea and its audience into an editable product brief, with Markdown download.",
    problem: "Turn a rough app idea into a structured product brief.",
    briefSections: ["Problem", "Target users", "User stories", "Must-have and later features", "First-version plan", "Risks", "Assumptions", "Open questions"],
    features: ["Generate a structured brief from an app idea and audience", "Edit the generated brief", "Download the brief as Markdown"],
    flow: ["Idea and audience", "Gemini API", "Response validation", "Editable brief", "Markdown download"],
    testing: "13 tests passed using mocked AI responses. Real requests were also tried manually.",
    promptIteration: "One test surfaced a user story about automatic rescheduling that was not covered by the must-have features, along with an unsupported competition claim. The prompt was updated. In a rerun with the same input, the features matched, and the problem and risks used more cautious wording. One run does not prove it will always work.",
    limitation: "The output is an AI-generated draft that needs human review; it is not verified market research. The app runs locally and has no live demo.",
    developmentNote: "Built with AI coding assistance.",
    tech: ["Python", "Streamlit", "Google Gemini API"],
    github: "https://github.com/Akshit111111/launchbrief",
    skills: ["Python", "Streamlit", "Gemini API", "AI-assisted development"]
  },
  {
    id: "invar",
    number: "02",
    title: "Invar: Real-Time Metrics Dashboard",
    short: "A local, full-stack demonstration of live simulated server metrics, paired with a recent event history.",
    description: "A full-stack dashboard that streams simulated CPU, memory and disk data using Express and Server-Sent Events, with React charts, an event feed and JSON-based history.",
    problem: "Viewing incoming server metrics live while keeping recent history. This version is a local demonstration using simulated data.",
    features: ["CPU, memory and disk charts", "Latest 7 events in a live feed", "Latest 20 saved events in history", "Start/stop simulation", "Responsive dark interface"],
    tech: ["React", "Chart.js", "Node.js", "Express", "Server-Sent Events", "CSS", "JSON file storage"],
    storageFlow: ["Simulator", "Express API", "In-memory buffer", "JSON file"],
    liveFlow: ["Express API", "Server-Sent Events", "React dashboard"],
    limitation: "Simulated data, local setup, JSON file storage, no authentication.",
    skills: ["React", "Chart.js", "Node.js", "Express", "Server-Sent Events", "JavaScript"]
  },
  {
    id: "retinopathy",
    number: "03",
    title: "Diabetic Retinopathy Detection Using Retinal Image Analysis",
    short: "An academic CNN project that classifies retinal fundus images across diabetic retinopathy stages.",
    description: "An academic project: a CNN model built in Python with TensorFlow/Keras to classify retinal fundus images and detect diabetic retinopathy stages.",
    problem: "Classifying retinal fundus images into diabetic retinopathy stages as an academic machine-learning project.",
    dataset: "3,000+ images from Kaggle.",
    preprocessing: ["Image normalization", "Augmentation", "Train-test splitting", "Data validation"],
    flow: ["Retinal images", "Preprocessing", "CNN", "Stage classification"],
    evaluation: ["Accuracy", "Precision", "Confusion-matrix analysis across multiple disease stages"],
    result: "97% classification accuracy on this dataset.",
    limitation: "This is an academic project and is not a medical diagnostic tool.",
    tech: ["Python", "TensorFlow", "Keras", "CNN", "Image Processing"],
    skills: ["Python", "TensorFlow", "Keras", "Deep Learning", "CNN", "Image Processing", "Model Evaluation"]
  },
  {
    id: "trashtrack",
    number: "04",
    title: "TrashTrack Smart Bin",
    short: "An IoT-based smart bin concept for fill-level monitoring, alerts and wet/dry waste segregation.",
    description: "An IoT-based smart bin using ultrasonic and moisture sensors to monitor fill level and automate wet/dry waste segregation.",
    problem: "Monitor bin fill level and automate wet/dry waste segregation to reduce manual bin-checking effort.",
    flows: [
      ["Sensors", "Fill-level monitoring", "Alerts and dashboard"],
      ["Sensors", "Wet/dry segregation"]
    ],
    result: "100% accuracy in wet/dry waste classification, with sensor calibration and testing.",
    features: ["Real-time alerts and dashboard integration", "Reduced manual bin-checking effort"],
    tech: ["IoT Systems", "Ultrasonic sensor integration", "Moisture sensor integration"],
    skills: ["IoT Systems", "Ultrasonic and moisture sensor integration"]
  }
];
