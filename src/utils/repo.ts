export interface RepoData {
  name: string;
  full_name: string;
  html_url: string;
  description: string;
  homepage: string;
  language: string;
  topics: string[];
  stars: number;
  forks: number;
  created_at: string;
  updated_at: string;
  license: string;
  is_fork: boolean;
  archived: boolean;
  owner_type: string;
}

export interface ParsedRepo extends RepoData {
  slug: string;
  logo: string;
  category: string;
  alternatives: string[];
  relativeTime: string;
  verified: boolean;
}

/**
 * Calculates a relative time string (e.g., "5 hours ago") based on a reference build date.
 * Using a fixed build date reference ensures builds are 100% deterministic.
 */
export function formatRelativeTime(dateStr: string): string {
  if (!dateStr) return 'some time ago';
  
  const date = new Date(dateStr);
  const now = new Date('2026-05-28T15:14:00Z'); // Fixed reference to user's build date
  const diffMs = now.getTime() - date.getTime();
  
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffYears > 0) return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
  if (diffMonths > 0) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  return 'just now';
}

/**
 * Parses description text to extract standard alternative mappings
 */
export function extractAlternatives(description: string): string[] {
  if (!description) return [];
  
  const list: string[] = [];
  
  // Pattern matches: "alternative to Screen Studio", "replacement for Mintlify"
  const regexes = [
    /alternative\s+to\s+([a-zA-Z0-9\.\-\s]+?)(?:\.|$|,|;|\(|and\s)/i,
    /replacement\s+for\s+([a-zA-Z0-9\.\-\s]+?)(?:\.|$|,|;|\(|and\s)/i,
    /replace\s+([a-zA-Z0-9\.\-\s]+?)(?:\.|$|,|;|\(|and\s)/i
  ];
  
  for (const regex of regexes) {
    const match = description.match(regex);
    if (match && match[1]) {
      const name = match[1].trim();
      if (name.length > 1 && name.length < 30 && !name.toLowerCase().includes('open-source')) {
        list.push(name);
      }
    }
  }
  
  return list;
}

/**
 * Assigns category based on repository metadata
 */
export function getCategory(repo: RepoData): string {
  const topics = (repo.topics || []).map(t => t.toLowerCase());
  const desc = (repo.description || '').toLowerCase();
  const lang = (repo.language || '').toLowerCase();

  // AI & Agents
  if (
    topics.some(t => ['ai', 'llm', 'agent', 'nlp', 'rag', 'mcp-server', 'deep-learning', 'openai', 'claude'].includes(t)) ||
    desc.includes('artificial intelligence') || desc.includes('large language model') || desc.includes('ai agent')
  ) {
    return 'AI & Machine Learning';
  }

  // Security & Identity
  if (
    topics.some(t => ['auth', 'security', 'authentication', 'passkey', 'encryption', 'identity', 'cybersecurity'].includes(t)) ||
    desc.includes('auth') || desc.includes('security') || desc.includes('passkey')
  ) {
    return 'Security & Identity';
  }

  // Databases & Storage
  if (
    topics.some(t => ['database', 'postgres', 'mysql', 'mongodb', 'redis', 'nosql', 'sqlite', 'db'].includes(t)) ||
    desc.includes('database') || desc.includes('key-value store')
  ) {
    return 'Databases & Storage';
  }

  // Developer Tools & Infrastructure
  if (
    topics.some(t => ['cli', 'devtools', 'compiler', 'bundler', 'editor', 'git', 'docker', 'kubernetes', 'devops', 'cicd', 'infrastructure'].includes(t)) ||
    desc.includes('developer tool') || desc.includes('cli') || desc.includes('bundler') || desc.includes('orchestration')
  ) {
    return 'Developer Tools';
  }

  // Web & Frontend
  if (
    topics.some(t => ['react', 'vue', 'nextjs', 'astro', 'svelte', 'frontend', 'tailwindcss', 'css', 'html', 'javascript', 'typescript'].includes(t)) ||
    ['typescript', 'javascript', 'html', 'css'].includes(lang) ||
    desc.includes('frontend') || desc.includes('ui components')
  ) {
    return 'Web & Frontend';
  }

  // Default: Utilities & Productivity
  return 'Utilities & Productivity';
}

/**
 * Prepares list of parsed and formatted repos with guaranteed unique slugs
 */
export function parseRepos(rawRepos: RepoData[]): ParsedRepo[] {
  const usedSlugs = new Set<string>();
  
  return rawRepos.map(repo => {
    const owner = repo.full_name.split('/')[0].toLowerCase();
    let cleanSlug = repo.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    
    // Uniqueness fallback
    if (usedSlugs.has(cleanSlug)) {
      cleanSlug = `${cleanSlug}-${owner}`;
    }
    usedSlugs.add(cleanSlug);
    
    return {
      ...repo,
      slug: cleanSlug,
      logo: `https://github.com/${repo.full_name.split('/')[0]}.png?size=80`,
      category: getCategory(repo),
      alternatives: extractAlternatives(repo.description),
      relativeTime: formatRelativeTime(repo.updated_at),
      verified: repo.stars > 5000
    };
  });
}
