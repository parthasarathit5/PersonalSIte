/**
 * Featured projects configuration aligned with https://github.com/parthasarathit5?tab=repositories.
 * Verified repository & live URLs are populated directly.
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
    githubUrl: null, // Private / restricted repo — use live web link below
    repoLabel: 'Private Repository',
    liveUrl: import.meta.env.VITE_LIFELEDGER_LIVE_URL?.trim() || 'https://lifeledger-29015.web.app/',
    visualType: 'finance-ai',
  },
  {
    slug: 'morsel-foodiebay',
    title: 'Morsel (FoodieBay)',
    subtitle: 'Full-Stack Food Delivery Web App & Android APK',
    featured: false,
    category: 'Full-Stack & Mobile',
    description:
      'A full-stack food delivery web app and Android APK inspired by Swiggy: browse restaurants, build a cart, pay via UPI or Razorpay, and track orders live.',
    longDescription:
      'Morsel (FoodieBay) brings restaurant discovery, dynamic cart management, real-time order tracking, and integrated payment flows (direct-to-merchant UPI and Razorpay) into a unified full-stack web and Android experience.',
    technologies: ['Python', 'Django', 'Flutter', 'Firebase', 'REST APIs'],
    features: [
      'Restaurant browsing and menu filtering',
      'Persistent cart & checkout workflow',
      'Direct UPI and Razorpay payment integration',
      'Live order status tracking',
    ],
    mlPipeline: [],
    githubUrl: 'https://github.com/parthasarathit5/Morsel',
    liveUrl: 'https://foodiebay-app-2026.web.app/',
    visualType: 'delivery',
  },
  {
    slug: 'betrally-winplay',
    title: 'BetRally (WinPlay)',
    subtitle: 'Full-Stack Virtual-Credit Gaming Platform',
    featured: false,
    category: 'Flutter & Django REST',
    description:
      'A full-stack virtual-credit gaming platform built with Flutter, Django, and Django REST Framework featuring JWT auth, matchmaking, tournaments, virtual wallets, and admin analytics.',
    longDescription:
      'WinPlay (BetRally) combines a responsive Flutter client with a Django REST Framework backend powered by Supabase PostgreSQL and Firebase. It implements secure JWT authentication, player and game management, tournament matchmaking, virtual credit wallets, transaction logs, and an administrative dashboard.',
    technologies: ['Flutter', 'Dart', 'Python', 'Django', 'PostgreSQL', 'Supabase', 'REST APIs'],
    features: [
      'Secure JWT authentication & role controls',
      'Matchmaking & tournament management',
      'Virtual wallets & transaction tracking',
      'Admin dashboard powered by PostgreSQL',
    ],
    mlPipeline: [],
    githubUrl: 'https://github.com/parthasarathit5/BetRally',
    liveUrl: 'https://nexlyn-8fd9c.web.app',
    visualType: 'gaming',
  },
  {
    slug: 'attendx-lms',
    title: 'AttendX (MaccaAttendX)',
    subtitle: 'Institutional LMS Online Attendance Management System',
    featured: false,
    category: 'Web & EdTech',
    description:
      'An institutional Learning Management & Online Attendance Management System built for structured student tracking, reporting, and mobile accessibility.',
    longDescription:
      'AttendX streamlines institutional attendance workflows with role-based student/faculty views, real-time attendance logging, structured reporting, and an accompanying Android APK release.',
    technologies: ['JavaScript', 'React.js', 'Firebase', 'REST APIs'],
    features: [
      'Institutional attendance logging & tracking',
      'Real-time cloud synchronization via Firebase',
      'Web portal plus Android APK release',
      'Structured attendance visibility for classes',
    ],
    mlPipeline: [],
    githubUrl: 'https://github.com/parthasarathit5/AttendX',
    liveUrl: 'https://attendx-saveetha-2026.web.app/',
    visualType: 'attendance',
  },
  {
    slug: 'grocery-management-application',
    title: 'Grocery Store Web Application',
    subtitle: 'Online Grocery E-Commerce Platform',
    featured: false,
    category: 'Web & Backend',
    description:
      'An online grocery e-commerce web application built with Python and Django for browsing products, viewing product details, managing inventory, and placing orders.',
    longDescription:
      'Built with Python, Django, and relational database persistence, this e-commerce web application provides structured product catalogs, product detail pages, order placement workflows, and responsive HTML/CSS templates deployed on Render.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS'],
    features: [
      'Product catalog & category browsing',
      'Product details and order placement flow',
      'Django backend routing and form validation',
      'Relational database persistence',
    ],
    mlPipeline: [],
    githubUrl: 'https://github.com/parthasarathit5/Grocery',
    liveUrl: null, // Render deployment timed out during verification; repo link active
    visualType: 'grocery',
  },
  {
    slug: 'fraud-detection-system',
    title: 'Quantum-Inspired Fraud Detection',
    subtitle: 'Financial Transaction Anomaly & Classification Pipeline',
    featured: false,
    category: 'AI / Machine Learning',
    description:
      'A research-driven machine learning project exploring Random Forest, Isolation Forest, and quantum-inspired optimization techniques for detecting fraudulent financial transactions.',
    longDescription:
      'An end-to-end fraud detection pipeline built in Python using Pandas, NumPy, and Scikit-learn. Combines supervised Random Forest classification with unsupervised Isolation Forest anomaly detection and F1-score-centered model evaluation.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'Isolation Forest', 'Machine Learning'],
    features: [
      'Data cleaning and imbalanced dataset handling',
      'Random Forest & Isolation Forest modeling',
      'Quantum-inspired optimization exploration',
      'F1-score, precision, and recall evaluation',
    ],
    mlPipeline: [
      {
        title: 'Supervised Classification',
        technique: 'Random Forest',
        detail: 'Classifies legitimate vs. fraudulent transaction patterns across engineered features.',
      },
      {
        title: 'Outlier Detection',
        technique: 'Isolation Forest',
        detail: 'Identifies rare anomalous transactions using unsupervised tree isolation.',
      },
    ],
    githubUrl: 'https://github.com/parthasarathit5/MLproject',
    liveUrl: null,
    visualType: 'fraud',
  },
  {
    slug: 'student-performance-prediction',
    title: 'Student Performance Prediction',
    subtitle: 'Academic Pass/Fail Classification ML Model',
    featured: false,
    category: 'AI / Machine Learning',
    description:
      'A machine learning project predicting student pass/fail outcomes using academic performance data with Logistic Regression and Decision Tree classifiers.',
    longDescription:
      'Applies Logistic Regression and Decision Tree classification within a clean Scikit-learn pipeline to forecast student academic outcomes from historical metrics, evaluated across classification accuracy and diagnostic metrics.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'],
    features: [
      'Structured academic dataset preprocessing',
      'Logistic Regression & Decision Tree modeling',
      'Feature correlation analysis with Pandas & NumPy',
      'Classification metric evaluation',
    ],
    mlPipeline: [
      {
        title: 'Predictive Classification',
        technique: 'Logistic Regression & Decision Tree',
        detail: 'Predicts student pass/fail outcomes from key academic indicators.',
      },
    ],
    githubUrl: 'https://github.com/parthasarathit5/StudentPerformancePrediction',
    liveUrl: null,
    visualType: 'student',
  },
  {
    slug: 'weather-application',
    title: 'Weather Information Application',
    subtitle: 'CLI & Tkinter Real-Time Weather Client',
    featured: false,
    category: 'Python & API Integration',
    description:
      'A Python weather application integrated with the OpenWeatherMap API to retrieve real-time temperature, conditions, humidity, and wind speed via CLI and Tkinter GUI.',
    longDescription:
      'Built in Python with both command-line and Tkinter graphical interfaces and integrated with the OpenWeatherMap API, this application queries live meteorological conditions by city, parses JSON responses safely, and displays temperature, humidity, wind speed, and condition indicators.',
    technologies: ['Python', 'Tkinter', 'OpenWeatherMap API'],
    features: [
      'City-based real-time weather lookup',
      'OpenWeatherMap REST API integration',
      'Dual CLI and Tkinter desktop GUI interfaces',
      'Temperature, humidity & wind speed display',
    ],
    mlPipeline: [],
    githubUrl: 'https://github.com/parthasarathit5/weather',
    liveUrl: null,
    visualType: 'weather',
  },
  {
    slug: 'personal-portfolio',
    title: 'Personal Developer Portfolio',
    subtitle: 'Full-Stack React, FastAPI & Firebase Portfolio',
    featured: false,
    category: 'Full-Stack Web',
    description:
      'This production developer portfolio featuring React, Tailwind CSS, Framer Motion, an Academic Document Viewer, live GitHub integration, and an integration-ready FastAPI + PostgreSQL backend.',
    longDescription:
      'Designed and engineered as a complete recruiter-facing portfolio platform with dark/light theming, interactive project case studies, automatic certificate/resume rendering, print optimization, and a FastAPI + SQLAlchemy backend.',
    technologies: ['React.js', 'JavaScript', 'FastAPI', 'PostgreSQL', 'HTML', 'CSS'],
    features: [
      'Responsive glassmorphic UI with Dark/Light themes',
      'Automated academic & certificate PDF/image viewer',
      'GitHub REST API integration with fallback',
      'FastAPI + PostgreSQL / SQLite backend architecture',
    ],
    mlPipeline: [],
    githubUrl: 'https://github.com/parthasarathit5/PersonalSIte',
    liveUrl: 'https://parthasarathi-portfolio-2026.web.app',
    visualType: 'portfolio',
  },
];

export const PROJECT_FILTERS = [
  'All',
  'Python',
  'Django',
  'Machine Learning',
  'PostgreSQL',
  'Flutter',
  'React.js',
  'Scikit-learn',
];
