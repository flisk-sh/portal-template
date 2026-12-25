// One project is chosen, and the menu is about it (docs/adr/0005). A new screen of a project is a line here, a file in src/pages,
// and a line in portal.config.tsx.
import { createElement, useMemo } from 'react';
import { BoltIcon, CodeBracketSquareIcon, FolderIcon, RectangleStackIcon } from '@heroicons/react/24/outline';
import { BoltIcon as BoltSolid, CodeBracketSquareIcon as CodeSolid, RectangleStackIcon as StackSolid } from '@heroicons/react/24/solid';
import type { Live } from '../kit/config.ts';
import { useRoute } from '../kit/router.ts';
import { Empty } from '../kit/states.tsx';
import { defineThings } from '../kit/things.ts';
import { thingPages } from '../kit/ThingScreen.tsx';
import { projects, type Project } from './sample.ts';

export const project = defineThings({ base: '/p', screens: [
  { part: '', label: 'Overview', icon: RectangleStackIcon, selectedIcon: StackSolid, picture: 'platform' },
  { part: 'activity', label: 'Activity', icon: BoltIcon, selectedIcon: BoltSolid, picture: 'traces' },
  { part: 'connect', label: 'Connect', icon: CodeBracketSquareIcon, selectedIcon: CodeSolid, picture: 'connectors' },
] });

// A real portal reads them from its API, as flisk-sh/platform does in src/projects.tsx.
const all = { all: projects, error: '', load: async () => {} };

export const { screen, Choose, trailOf } = thingPages<Project>({
  things: project, useAll: () => all, nameOf: (p) => p.name, aboutOf: (p) => p.site,
  list: { label: 'Projects', to: '/projects' },
  words: { loading: 'Loading the project', loadingAll: 'Loading your projects', choose: 'Choose a project' },
  empty: createElement(Empty, { icon: FolderIcon, title: 'No projects yet', message: 'Make the first one. It appears on top of the menu.' }),
});

export function useLive(): Live {
  const { path } = useRoute();
  return useMemo(() => ({
    ...project.live(projects, path, { label: 'Your project', placeholder: 'Choose a project' }),
    find: projects.map((p) => ({ id: p.id, label: p.name, group: 'Projects', to: project.path(p.id), icon: FolderIcon, words: [p.site] })),
  }), [path]);
}
