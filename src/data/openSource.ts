/**
 * Open-source pull requests opened from the GitHub account Ummehani18 to other people's repositories.
 * PRs to my own repositories are not listed. The Hero stats are derived from this list,
 * so add a record here (with its PR URL) to change the count. Only list PRs whose status has been checked on GitHub.
 */

export type PrStatus = 'merged' | 'open';

export interface OpenSourcePr {
  repo: string;
  number: number;
  url: string;
  status: PrStatus;
}

export const openSourcePrs: OpenSourcePr[] = [
  {
    repo: 'meshery/meshery.io',
    number: 3395,
    url: 'https://github.com/meshery/meshery.io/pull/3395',
    status: 'merged',
  },
  {
    repo: 'blowhorn-ai/blowhorn-site',
    number: 767,
    url: 'https://github.com/blowhorn-ai/blowhorn-site/pull/767',
    status: 'merged',
  },
  {
    repo: 'meshery/meshery',
    number: 23488,
    url: 'https://github.com/meshery/meshery/pull/23488',
    status: 'merged',
  },
  {
    repo: 'layer5io/layer5',
    number: 8351,
    url: 'https://github.com/layer5io/layer5/pull/8351',
    status: 'merged',
  },
  {
    repo: 'meshery/meshery',
    number: 25678,
    url: 'https://github.com/meshery/meshery/pull/25678',
    status: 'open',
  },
];

export const GITHUB_PROFILE_URL = 'https://github.com/Ummehani18';

export function countPrs(status: PrStatus): number {
  return openSourcePrs.filter((pr) => pr.status === status).length;
}
