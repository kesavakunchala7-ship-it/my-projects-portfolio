export const githubProfile = 'https://github.com/kesavakunchala7-ship-it'
export const emailAddress = 'kesavakunchala7@gmail.com'
export const resumePath = '/assets/resume.pdf'
export const resumeFilename = 'K-Chennakesava-Reddy-Resume.pdf'

export const projects = [
  {
    slug: 'real-time-ai-powered-online-interview-system',
    title: 'Real-Time AI-Powered Online Interview System',
    homeDescription:
      'AI-powered interview platform built with Python, Flask, OpenCV, and YOLO.',
    description:
      'A web-based platform for aptitude, technical, coding, and HR voice interview rounds, with candidate management and AI-based monitoring.',
    problemStatement:
      'Bring multiple interview rounds into one online platform while supporting candidate verification and interview monitoring.',
    features: [
      'Candidate registration and login',
      'Aptitude, technical, coding, and voice-based HR interview rounds',
      'Face verification and AI-based proctoring',
      'Interview attempts, warning tracking, scoring, and results',
    ],
    repository:
      `${githubProfile}/real-time-online-interview`,
    documentationUrl: `${githubProfile}/real-time-online-interview#readme`,
    documentationAvailable: true,
    screenshots: [
      {
        src: '/assets/projects/real-time-ai-interview-system/dashboard.png',
        alt: 'Unauthenticated guest dashboard for the Real-Time AI-Powered Online Interview System',
        caption: 'Dashboard — public guest view with no candidate account data.',
      },
      {
        src: '/assets/projects/real-time-ai-interview-system/login.png',
        alt: 'Candidate login page with empty email and password fields',
        caption: 'Candidate Login — blank sign-in form; no credentials entered.',
      },
      {
        src: '/assets/projects/real-time-ai-interview-system/candidate-registration.png',
        alt: 'Candidate registration page with an empty form',
        caption: 'Candidate Registration — blank form; no candidate details entered.',
      },
      {
        src: '/assets/projects/real-time-ai-interview-system/welcome.png',
        alt: 'Public welcome page with candidate and admin sign-in entry points',
        caption: 'Public Welcome — entry page before authentication.',
      },
    ],
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQLite', 'OpenCV', 'YOLO'],
    imageNote: 'Only public pages are shown; authenticated views require an authorized demo account.',
    result: '',
  },
  {
    slug: 'aurix-ai',
    title: 'AURIX AI',
    homeDescription:
      'A local AI assistant with conversational AI, memory, and document intelligence.',
    description:
      'A locally running AI assistant with conversational AI, memory, and document intelligence.',
    problemStatement:
      'Provide a local assistant for conversation, memory, and document-related tasks.',
    features: [
      'AI-powered chat with a local LLM',
      'Memory and document intelligence',
      'Notes and task management',
      'Document processing',
    ],
    repository: `${githubProfile}/AURIX-AI`,
    documentationUrl: `${githubProfile}/AURIX-AI#readme`,
    documentationAvailable: true,
    screenshots: [
      {
        src: '/assets/projects/aurix-ai/main-chat.png',
        alt: 'AURIX AI main chat interface showing the local model ready status',
        caption: 'Main Chat — qwen2.5:1.5b-instruct is ready in a clean local session.',
      },
      {
        src: '/assets/projects/aurix-ai/ai-conversation.png',
        alt: 'Synthetic Python slicing question and local model response in AURIX AI',
        caption: 'AI Conversation — a synthetic Python question answered by the local model.',
      },
      {
        src: '/assets/projects/aurix-ai/memory-interface.png',
        alt: 'Saved memories dialog showing the empty state in a temporary database',
        caption: 'Memory Interface — empty isolated memory store; no existing memories accessed.',
      },
      {
        src: '/assets/projects/aurix-ai/document-intelligence.png',
        alt: 'Document workspace showing the empty Documents tab and search controls',
        caption: 'Document Intelligence — upload and search controls with no documents loaded.',
      },
    ],
    stack: ['Python', 'FastAPI', 'Ollama', 'Qwen 2.5', 'JavaScript', 'HTML', 'CSS'],
    imageNote: '',
    result: '',
  },
  {
    slug: 'ai-career-path-predictor',
    title: 'AI Career Path Predictor',
    homeDescription:
      'A Streamlit career exploration prototype that compares confirmed skills and interests with curated role examples.',
    description:
      'A student-focused career exploration prototype that compares confirmed skills and interests with curated roles using a transparent deterministic heuristic.',
    problemStatement:
      'Students need a transparent way to compare their confirmed skills and interests with example career roles.',
    features: [],
    repository: `${githubProfile}/AI-Career-Path-Predictor`,
    documentationUrl: `${githubProfile}/AI-Career-Path-Predictor#readme`,
    documentationAvailable: true,
    screenshots: [
      {
        src: '/assets/projects/career-dashboard.png',
        alt: 'Career Path Predictor dashboard showing a sample student and example career paths',
        caption: 'Dashboard - sample account view of example career paths and profile progress.',
      },
      {
        src: '/assets/projects/career-recommendations.png',
        alt: 'Career recommendation cards showing heuristic relevance scores',
        caption: 'Results - deterministic heuristic relevance examples with matched skills and interests.',
      },
      {
        src: '/assets/projects/ai-career-path-predictor/welcome-login.png',
        alt: 'Public welcome page with Google sign-in options for the AI Career Path Predictor',
        caption: 'Welcome - public landing page and secure Google sign-in entry point.',
      },
      {
        src: '/assets/projects/ai-career-path-predictor/sign-up.png',
        alt: 'Account creation information page with Google sign-in',
        caption: 'Account creation - explains Google-managed sign-in; no authentication was performed.',
      },
      {
        src: '/assets/projects/ai-career-path-predictor/about-project.png',
        alt: 'About page describing the career exploration prototype and deterministic rankings',
        caption: 'About - overview of the project and its rules-based career exploration.',
      },
    ],
    stack: [],
    imageNote: '',
    result: '',
  },
  {
    slug: 'women-safety-machine-learning',
    title: 'Women Safety Machine Learning',
    homeDescription:
      'A Tkinter desktop tool that cleans tweet text and groups TextBlob sentiment polarity into positive, negative, and neutral labels.',
    description:
      'The app reads tweet text from CSV files, applies basic token cleaning, and displays TextBlob polarity categories with a Matplotlib summary chart. It is not a trained threat-detection model.',
    problemStatement:
      'Explore a basic sentiment-analysis workflow on tweet text; the output does not identify or predict safety threats.',
    features: [
      'Read tweet text from a CSV Text column',
      'Clean punctuation, non-letter tokens, stopwords, and short tokens',
      'Group TextBlob polarity into positive, negative, and neutral labels',
      'Show category counts and a Matplotlib pie chart',
    ],
    repository: `${githubProfile}/WomenSafteyMachineLearning`,
    documentationUrl: '',
    documentationAvailable: false,
    screenshots: [
      {
        src: '/assets/projects/women-safety-ml/sentiment-chart-synthetic.png',
        alt: 'Sentiment category pie chart generated from six synthetic demo tweets',
        caption:
          'Synthetic demo output - original sentiment and chart functions applied to six generic sample sentences; not an evaluation or safety-threat prediction.',
      },
    ],
    stack: ['Python', 'Tkinter', 'pandas', 'TextBlob', 'NLTK', 'Matplotlib', 'NumPy'],
    imageNote: '',
    result: '',
  },
]

export const homeSkills = [
  { label: 'Java', icon: 'java' },
  { label: 'Python', icon: 'python' },
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'React.js', icon: 'react' },
  { label: 'HTML5', icon: 'html5' },
  { label: 'CSS3', icon: 'css3' },
  { label: 'SQL', icon: 'database' },
  { label: 'Flask', icon: 'code' },
  { label: 'OpenCV', icon: 'vision' },
  { label: 'Machine Learning', icon: 'chip' },
  { label: 'AI/ML', icon: 'chip' },
  { label: 'Generative AI Fundamentals', icon: 'chip' },
  { label: 'Prompt Engineering', icon: 'code' },
  { label: 'LLMs', icon: 'layers' },
  { label: 'YOLO', icon: 'vision' },
]

export const skillsByCategory = [
  { title: 'Programming Languages', icon: 'code', skills: ['Java', 'Python', 'JavaScript'] },
  { title: 'Frontend Development', icon: 'react', skills: ['HTML5', 'CSS3', 'React.js'] },
  { title: 'Backend Development', icon: 'layers', skills: ['Flask', 'Java Full Stack Development'] },
  { title: 'Databases', icon: 'database', skills: ['SQL', 'SQLite'] },
  { title: 'Frameworks & Libraries', icon: 'layers', skills: ['Flask', 'OpenCV'] },
  { title: 'AI & Machine Learning', icon: 'chip', skills: ['Machine Learning Basics', 'YOLO'] },
  {
    title: 'Generative AI',
    icon: 'chip',
    skills: ['Generative AI Fundamentals', 'Prompt Engineering', 'LLMs'],
  },
]

export const certifications = [
  { name: 'Java Full Stack Development', issuer: 'Ashok IT', homeIssuer: 'Ashok IT', icon: 'code', type: 'Certification' },
  {
    name: 'AWS 3-day workshop',
    issuer: '',
    homeIssuer: '',
    detail: 'Certificate of Participation',
    icon: 'cloud',
    type: 'Workshop',
  },
  {
    name: 'Web Developing and Web Designing',
    issuer: 'SSCT Computer Technologies',
    homeIssuer: 'SSCT',
    icon: 'layers',
    type: 'Certification',
  },
  {
    name: 'CSI Membership',
    issuer: 'Computer Society of India',
    homeIssuer: '',
    icon: 'user',
    type: 'Membership',
  },
]

export const education = [
  {
    qualification: 'Master of Computer Applications (MCA)',
    institution: "Aurora's PG College, Uppal",
    affiliation: 'Osmania University',
    note: '',
  },
  {
    qualification: 'Bachelor of Computer Applications (BCA)',
    institution: 'ISO Junior & Degree College',
    affiliation: 'Osmania University',
    note: '',
  },
  {
    qualification: 'Intermediate',
    institution: 'Board of Intermediate AP',
    affiliation: '',
    note: '',
  },
  {
    qualification: 'Secondary School Certificate (SSC)',
    institution: 'Board of Secondary Education AP',
    affiliation: '',
    note: '2018',
  },
]

export const softSkills = [
  'Self-confidence and positive attitude',
  'Quick learner and self-motivated',
  'Effective communication',
  'Teamwork and ability to perform under pressure',
  'Hard-working and able to meet deadlines',
]

export const professionalInterests = [
  'Java full-stack development',
  'AI and machine learning',
  'Exploring new technologies',
  'Building useful software and web applications',
]
