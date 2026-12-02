import { PROFILE } from '../data/profile';

const CACHE_KEY = `gh_portfolio_cache_v2_${PROFILE.githubUsername}`;
const CACHE_TTL_MS = 15 * 60 * 1000;

export const FALLBACK_GITHUB_DATA = {
  profile: {
    login: PROFILE.githubUsername,
    name: PROFILE.name,
    html_url: PROFILE.githubReposUrl,
    bio: 'Software Developer | Python Developer | AI/ML Enthusiast',
    public_repos: 8,
    followers: null,
  },
  repos: [
    {
      id: 'morsel-fallback',
      name: 'Morsel',
      html_url: 'https://github.com/parthasarathit5/Morsel',
      homepage: 'https://foodiebay-app-2026.web.app/',
      description:
        'Full-stack food delivery web app + Android APK: browse restaurants, build a cart, pay via UPI or Razorpay, and track orders live.',
      language: 'Python',
      topics: ['django', 'flutter', 'firebase'],
      stargazers_count: 0,
      forks_count: 0,
    },
    {
      id: 'betrally-fallback',
      name: 'BetRally',
      html_url: 'https://github.com/parthasarathit5/BetRally',
      homepage: 'https://nexlyn-8fd9c.web.app',
      description:
        'WinPlay full-stack platform built using Flutter, Django, DRF, JWT authentication, virtual wallets, matchmaking, and Supabase PostgreSQL.',
      language: 'Dart',
      topics: ['flutter', 'django', 'postgresql'],
      stargazers_count: 1,
      forks_count: 0,
    },
    {
      id: 'attendx-fallback',
      name: 'AttendX',
      html_url: 'https://github.com/parthasarathit5/AttendX',
      homepage: 'https://attendx-saveetha-2026.web.app/',
      description:
        'Enterprise institutional LMS & Online Attendance Management System with web portal and Android APK release.',
      language: 'JavaScript',
      topics: ['lms', 'firebase', 'web'],
      stargazers_count: 1,
      forks_count: 0,
    },
    {
      id: 'grocery-fallback',
      name: 'Grocery',
      html_url: 'https://github.com/parthasarathit5/Grocery',
      homepage: null,
      description:
        'Online Grocery E-Commerce Web Application built with Python and Django for browsing products, viewing details, and placing orders.',
      language: 'Python',
      topics: ['django', 'ecommerce', 'python'],
      stargazers_count: 1,
      forks_count: 0,
    },
    {
      id: 'mlproject-fallback',
      name: 'MLproject',
      html_url: 'https://github.com/parthasarathit5/MLproject',
      homepage: null,
      description:
        'Quantum-Inspired Financial Fraud Detection using Random Forest, Isolation Forest, and F1-score-based model evaluation.',
      language: 'Python',
      topics: ['machine-learning', 'random-forest', 'isolation-forest'],
      stargazers_count: 1,
      forks_count: 0,
    },
    {
      id: 'student-perf-fallback',
      name: 'StudentPerformancePrediction',
      html_url: 'https://github.com/parthasarathit5/StudentPerformancePrediction',
      homepage: null,
      description:
        'Machine Learning project predicting student pass/fail outcomes using Logistic Regression and Decision Tree classification.',
      language: 'Python',
      topics: ['scikit-learn', 'pandas', 'logistic-regression'],
      stargazers_count: 1,
      forks_count: 0,
    },
    {
      id: 'weather-fallback',
      name: 'weather',
      html_url: 'https://github.com/parthasarathit5/weather',
      homepage: null,
      description:
        'Python Weather Information Application integrated with OpenWeatherMap API via CLI and Tkinter GUI.',
      language: 'Python',
      topics: ['python', 'tkinter', 'openweathermap'],
      stargazers_count: 1,
      forks_count: 0,
    },
    {
      id: 'personalsite-fallback',
      name: 'PersonalSIte',
      html_url: 'https://github.com/parthasarathit5/PersonalSIte',
      homepage: 'https://parthasarathi-portfolio-2026.web.app',
      description:
        'Personal developer portfolio built with React, Tailwind CSS, Framer Motion, FastAPI, and Firebase Hosting.',
      language: 'JavaScript',
      topics: ['react', 'fastapi', 'firebase'],
      stargazers_count: 1,
      forks_count: 0,
    },
  ],
  isFallback: true,
};

/**
 * Fetches public GitHub profile & repository metadata with session caching
 * and graceful fallback when rate-limited or offline.
 */
export async function fetchGitHubShowcase() {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.timestamp < CACHE_TTL_MS && cached.data) {
        return cached.data;
      }
    }
  } catch {
    // Ignore storage access errors
  }

  const username = PROFILE.githubUsername;
  const headers = { Accept: 'application/vnd.github+json' };

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`, { headers }),
    ]);

    if (profileRes.status === 403 || profileRes.status === 429 || reposRes.status === 403 || reposRes.status === 429) {
      return {
        ...FALLBACK_GITHUB_DATA,
        notice: 'GitHub API rate limit reached. Showing verified portfolio repository details.',
      };
    }

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with ${profileRes.status}/${reposRes.status}`);
    }

    const [profile, repos] = await Promise.all([profileRes.json(), reposRes.json()]);

    const result = {
      profile,
      repos: Array.isArray(repos) && repos.length > 0 ? repos : FALLBACK_GITHUB_DATA.repos,
      isFallback: false,
      notice: null,
    };

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: result }));
    } catch {
      // Ignore storage quota errors
    }

    return result;
  } catch {
    return {
      ...FALLBACK_GITHUB_DATA,
      notice: 'Unable to reach GitHub API live. Showing verified repository snapshot.',
    };
  }
}
