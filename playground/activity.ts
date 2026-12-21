import {
  getContributors,
  getPrototypes,
  type Contributor,
  type Prototype,
} from '@/playground/prototypes';
import { redis } from '@/playground/redis';
import {
  listVersions,
  prototypeKey,
  type Version,
} from '@/playground/versions';

export interface ActivePrototype extends Prototype {
  collaborators: Contributor[];
  updated?: string;
}

export async function getActivePrototypes(): Promise<ActivePrototype[]> {
  const contributors = getContributors();
  const prototypes = await Promise.all(
    getPrototypes().map(async (prototype) => {
      const versions = await readActivity(prototype);
      return {
        ...prototype,
        updated: versions[0]?.createdAt,
        collaborators: contributors.filter(
          ({ username, name }) =>
            username !== prototype.username &&
            versions.some((version) => version.author === name),
        ),
      };
    }),
  );

  return prototypes.sort((a, b) =>
    (b.updated ?? b.created).localeCompare(a.updated ?? a.created),
  );
}

async function readActivity({ username, slug }: Prototype): Promise<Version[]> {
  if (!redis) return [];
  try {
    return await listVersions(prototypeKey(`/${username}/${slug}`)!);
  } catch {
    return [];
  }
}
