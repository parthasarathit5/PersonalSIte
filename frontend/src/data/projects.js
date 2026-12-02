/**
 * Featured projects configuration.
 * Only verified links are populated; missing links remain `null` and render safely in the UI.
 */
export const PROJECTS = [
  {
    slug: 'lifeledger-ai',
    title: 'LifeLedger AI',
    subtitle: 'Intelligent Personal Finance Management System',
    featured: true,
    category: 'Full-Stack & AI/ML',
    description:
      'An intelligent personal finance and lifestyle management application that helps users track income, expenses, budgets, habits, tasks, moods, and financial activities.',
    longDescription:
      'LifeLedger AI is a flagship full-stack and machine learning platform built to unify everyday financial tracking with behavioral intelligence. Beyond recording income, expenses, and budgets, it applies NLP and ensemble ML models to automatically categorize transactions, forecast upcoming spending, detect anomalous outlays, and surface insights linking mood and impulse habits to affordability.',
    technologies: [
      'Flutter',
      'Dart',
      'Python',
      'Django',
      'PostgreSQL',
      'Supabase',
      'Machine Learning',
      'REST APIs',
    ],
    features: [
      'Income and expense tracking',
      'Budget management',
      'Financial analytics',
      'AI-powered expense categorization',
      'Financial forecasting',
      'Anomaly detection',
      'Mood and impulse tracking',
      'Affordability analysis',
      'Habit and task tracking',
      'Financial alerts',
    ],
    mlPipeline: [
      {
        title: 'Expense Categorization',
        technique: 'TF-IDF + Random Forest',
        detail: 'Vectorizes transaction descriptions and classifies spending categories automatically.',
      },
      {
        title: 'Financial Forecasting',
        technique: 'Random Forest Regressor',
        detail: 'Models historical cashflow patterns to estimate upcoming expense trajectories.',
      },
      {
        title: 'Anomaly Detection',
        technique: 'Isolation Forest',
        detail: 'Flags unusual spending spikes and outlier transactions for proactive alerts.',
      },
      {
        title: 'Behavioral Insights',
        technique: 'Mood & Impulse Correlation',
        detail: 'Connects logged mood states and impulse tags with affordability and budget adherence.',
      },
    ],
    githubUrl: 'https://github.com/parthasarathit5/Lifeledger_app',
    liveUrl: import.meta.env.VITE_LIFELEDGER_LIVE_URL?.trim() || null,
    visualType: 'finance-ai',
  },
  {
    slug: 'weather-application',
    title: 'Weather Application',
    subtitle: 'Real-Time Desktop Weather Client',
    featured: false,
    category: 'Python & API Integration',
    description:
      'A weather application that retrieves live weather information using a weather API and presents it through an interactive desktop interface.',
    longDescription:
      'Built in Python with Tkinter and integrated with the OpenWeatherMap API, this application queries live meteorological conditions by city, parses JSON responses safely, and displays temperature, humidity, wind, and condition indicators in a clean interactive UI.',
    technologies: ['Python', 'Tkinter', 'OpenWeatherMap API'],
    features: [
      'City-based real-time weather lookup',
      'OpenWeatherMap REST API integration',
      'Structured temperature, humidity, and condition display',
      'Interactive Tkinter GUI with input error handling',
    ],
    mlPipeline: [],
    githubUrl: null,
    liveUrl: null,
    visualType: 'weather',
  },
  {
    slug: 'fraud-detection-system',
    title: 'Fraud Detection System',
    subtitle: 'Transaction Anomaly & Classification Pipeline',
    featured: false,
    category: 'AI / Machine Learning',
    description:
      'A machine learning project designed to identify potentially fraudulent transactions through data preprocessing and classification techniques.',
    longDescription:
      'An end-to-end supervised classification workflow focused on detecting fraudulent financial activity. Handles data cleaning, feature engineering, class imbalance awareness, and model evaluation using Scikit-learn, Pandas, and NumPy.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'],
    features: [
      'Data cleaning and exploratory analysis',
      'Feature engineering for transaction patterns',
      'Classification modeling with Scikit-learn',
      'Model evaluation across precision, recall, and accuracy metrics',
    ],
    mlPipeline: [
      {
        title: 'Preprocessing & Features',
        technique: 'Pandas + NumPy',
        detail: 'Normalizes transaction attributes and handles skewed feature distributions.',
      },
      {
        title: 'Fraud Classification',
        technique: 'Scikit-learn Classifier',
        detail: 'Separates legitimate vs. suspicious transactions using trained decision boundaries.',
      },
    ],
    githubUrl: null,
    liveUrl: null,
    visualType: 'fraud',
  },
  {
    slug: 'student-performance-prediction',
    title: 'Student Performance Prediction',
    subtitle: 'Academic Outcome ML Model',
    featured: false,
    category: 'AI / Machine Learning',
    description:
      'A machine learning model for predicting student academic performance using structured educational and behavioral data.',
    longDescription:
      'Applies Logistic Regression within a clean Scikit-learn pipeline to forecast student performance outcomes from historical academic indicators, enabling early identification of performance trends.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Logistic Regression'],
    features: [
      'Structured academic dataset preprocessing',
      'Logistic Regression classification modeling',
      'Feature correlation analysis with Pandas & NumPy',
      'Evaluation of prediction reliability and metrics',
    ],
    mlPipeline: [
      {
        title: 'Predictive Modeling',
        technique: 'Logistic Regression',
        detail: 'Estimates probability of academic performance tiers from key student metrics.',
      },
    ],
    githubUrl: null,
    liveUrl: null,
    visualType: 'student',
  },
  {
    slug: 'grocery-management-application',
    title: 'Grocery Management Application',
    subtitle: 'Full-Stack Inventory & Store Web App',
    featured: false,
    category: 'Web & Backend',
    description:
      'A web application with backend and relational database functionality for managing grocery inventory, products, and operations.',
    longDescription:
      'Built with Python, Django, and PostgreSQL, this web application streamlines grocery inventory and operational workflows with persistent relational storage, structured models, and responsive HTML/CSS templates.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS'],
    features: [
      'Product and inventory CRUD operations',
      'Django backend routing and form validation',
      'PostgreSQL relational data persistence',
      'Structured HTML & CSS frontend templates',
    ],
    mlPipeline: [],
    githubUrl: null,
    liveUrl: null,
    visualType: 'grocery',
  },
];

export const PROJECT_FILTERS = [
  'All',
  'Python',
  'Django',
  'Machine Learning',
  'PostgreSQL',
  'Flutter',
  'Scikit-learn',
];

