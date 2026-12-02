import { PROFILE } from '../data/profile';

const CACHE_KEY = `gh_portfolio_cache_${PROFILE.githubUsername}`;
const CACHE_TTL_MS = 15 * 60 * 1000;

export const FALLBACK_GITHUB_DATA = {
  profile: {
    login: PROFILE.githubUsername,
    name: PROFILE.name,
    html_url: PROFILE.githubUrl,
    bio: 'Software Developer | Python Developer | AI/ML Enthusiast',
    public_repos: null,
    followers: null,
  },
  repos: [
    {
      id: 'lifeledger-fallback',
      name: 'Lifeledger_app',
      html_url: 'https://github.com/parthasarathit5/Lifeledger_app',
      description:
        'Intelligent personal finance and lifestyle management system combining Flutter, Django, PostgreSQL, and Machine Learning pipelines.',
      language: 'Python / Dart',
      topics: ['flutter', 'django', 'postgresql', 'machine-learning'],
      stargazers_count: null,
      forks_count: null,
      updated_at: null,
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
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, { headers }),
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

