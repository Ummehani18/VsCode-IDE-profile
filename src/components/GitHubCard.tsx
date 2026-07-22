import { useEffect, useState } from 'react';

interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

const GITHUB_USERNAME = 'Ummehani18';

export default function GitHubCard() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="rounded-lg border border-border p-4 animate-pulse">
        <div className="h-4 bg-border rounded w-1/2 mb-3" />
        <div className="h-12 w-12 bg-border rounded-full mb-3" />
        <div className="h-3 bg-border rounded w-3/4 mb-2" />
        <div className="h-3 bg-border rounded w-1/2" />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="rounded-lg border border-border p-4">
        <div className="font-semibold flex items-center gap-2 mb-2">🐙 GitHub</div>
        <p className="text-muted text-[12px]">Unable to load GitHub profile. Check back later.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold flex items-center gap-2">🐙 GitHub</div>
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accentBlue text-[11px] hover:underline"
        >
          @{user.login}
        </a>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <img
          src={user.avatar_url}
          alt={user.name || user.login}
          className="w-12 h-12 rounded-full border border-border"
        />
        <div>
          <div className="font-semibold text-[13px]">{user.name || user.login}</div>
          {user.bio && (
            <p className="text-muted text-[11.5px] leading-snug mt-0.5">{user.bio}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-md bg-editor border border-border p-2">
          <div className="font-bold text-[14px] text-accentBlue">{user.public_repos}</div>
          <div className="text-dim text-[10px]">Repos</div>
        </div>
        <div className="rounded-md bg-editor border border-border p-2">
          <div className="font-bold text-[14px] text-accentGreen">{user.followers}</div>
          <div className="text-dim text-[10px]">Followers</div>
        </div>
        <div className="rounded-md bg-editor border border-border p-2">
          <div className="font-bold text-[14px] text-accentPurple">{user.following}</div>
          <div className="text-dim text-[10px]">Following</div>
        </div>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 block text-center text-[11.5px] text-accentBlue hover:underline"
      >
        View Full Profile →
      </a>
    </div>
  );
}
