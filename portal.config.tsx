// This portal: its name, its menu and its screens. A new screen is one file in src/pages and one line here.
import { lazy } from 'react';
import { ArrowPathIcon, ChartBarSquareIcon, CodeBracketIcon, Cog6ToothIcon, CubeIcon, FolderIcon, HomeIcon, QuestionMarkCircleIcon, RectangleGroupIcon, DocumentTextIcon, MapIcon, ShieldCheckIcon, WindowIcon } from '@heroicons/react/24/outline';
import { Cog6ToothIcon as Cog6ToothSolid, FolderIcon as FolderSolid, HomeIcon as HomeSolid } from '@heroicons/react/24/solid';
import { definePortal } from './kit/config.ts';
import { Choose, useLive } from './src/projects.ts';

const Settings = lazy(() => import('./src/pages/Settings.tsx'));

export default definePortal({
  name: 'Portal template',
  slug: 'portal-template',
  icon: CubeIcon,
  color: 'purple',
  create: { label: 'New project', to: '/projects/new' },
  menu: [
    { title: 'Portal', isTitleHidden: true, items: [
      { label: 'Home', to: '/', icon: HomeIcon, selectedIcon: HomeSolid, picture: 'websites' },
      { label: 'Projects', to: '/projects', icon: FolderIcon, selectedIcon: FolderSolid, picture: 'stack', count: 3 },
      { label: 'Settings', icon: Cog6ToothIcon, selectedIcon: Cog6ToothSolid, picture: 'control', items: [
        { label: 'Appearance', to: '/settings' }, { label: 'Notifications', to: '/settings/notifications' }, { label: 'Your data', to: '/settings/data' }] },
    ] },
    // examples:start (bun run setup removes this part)
    { title: 'What Astryx offers', items: [
      { label: 'Sidebar options', to: '/examples/sidebars', icon: RectangleGroupIcon, picture: 'template' },
      { label: 'Frame options', to: '/examples/frames', icon: WindowIcon, picture: 'browser' },
      { label: 'Page kinds', to: '/examples/pages', icon: ChartBarSquareIcon, picture: 'cilytics' },
      { label: 'Maps', to: '/examples/maps', icon: MapIcon, picture: 'maps' },
      { label: 'Loading, empty, failed', to: '/examples/states', icon: ArrowPathIcon, picture: 'live-preview' },
    ] },
    // examples:end
  ],
  screens: [
    { path: '/', title: 'Home', page: lazy(() => import('./src/pages/Home.tsx')), words: ['start', 'numbers', 'visitors'] },
    { path: '/projects', title: 'Projects', page: lazy(() => import('./src/pages/Projects.tsx')), words: ['sites', 'list'] },
    { path: '/projects/new', title: 'New project', page: lazy(() => import('./src/pages/NewProject.tsx')), words: ['add', 'create'] },
    // The screens of a chosen project, and where to choose one (src/projects.ts).
    { path: '/p/:id', title: 'Project', page: lazy(() => import('./src/pages/Project.tsx')) },
    { path: '/p/:id/activity', title: 'Activity', page: lazy(() => import('./src/pages/Activity.tsx')) },
    { path: '/p/:id/connect', title: 'Connect', page: lazy(() => import('./src/pages/Connect.tsx')) },
    { path: '/activity', title: 'Activity', page: Choose, words: ['history'] },
    { path: '/connect', title: 'Connect', page: Choose, words: ['code'] },
    { path: '/settings', title: 'Appearance', page: Settings, words: ['settings', 'dark', 'light', 'theme'] },
    { path: '/settings/notifications', title: 'Notifications', page: () => <Settings params={{ part: 'notifications' }} />, words: ['settings', 'email'] },
    { path: '/settings/data', title: 'Your data', page: () => <Settings params={{ part: 'data' }} />, words: ['settings', 'delete', 'privacy'] },
    // examples:start
    { path: '/examples/sidebars', title: 'Sidebar options', page: lazy(() => import('./src/examples/Sidebars.tsx')) },
    { path: '/examples/frames', title: 'Frame options', page: lazy(() => import('./src/examples/Frames.tsx')) },
    { path: '/examples/pages', title: 'Page kinds', page: lazy(() => import('./src/examples/PageKinds.tsx')) },
    { path: '/examples/maps', title: 'Maps', page: lazy(() => import('./src/examples/Maps.tsx')) },
    { path: '/examples/states', title: 'Loading, empty, failed', page: lazy(() => import('./src/examples/States.tsx')) },
    // examples:end
  ],
  links: [
    { label: 'Learn', href: 'https://learn.flisk.si/', icon: QuestionMarkCircleIcon },
    { label: 'Source', href: 'https://github.com/flisk-sh/portal-template', icon: CodeBracketIcon },
    { label: 'Privacy', href: 'https://flisk.si/privacy/', icon: ShieldCheckIcon },
    { label: 'Terms', href: 'https://flisk.si/terms/', icon: DocumentTextIcon },
  ],
  useLive,
});
