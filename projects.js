window.portfolioProjects = [
  {
    id: "invar",
    number: "01",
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
    number: "02",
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
    number: "03",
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
