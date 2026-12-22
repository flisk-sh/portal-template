// The whole portal around the screens. src/main.tsx gives it portal.config.tsx and nothing else.
import { StrictMode, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell } from '@astryxdesign/core/AppShell';
import { LayerProvider } from '@astryxdesign/core/Layer';
import { useHotkeys } from '@astryxdesign/core/hooks';
import { findScreen, type PortalConfig } from './config.ts';
import { Finder } from './Finder.tsx';
import { LookProvider, useLook } from './look.tsx';
import { Sidebar, TopBar } from './Menu.tsx';
import { Page } from './Page.tsx';
import { listenToLinks, useRoute } from './router.ts';
import { SessionProvider, useSession } from './session.tsx';
import { LoadingRows, Missing, SignIn } from './states.tsx';

const Waiting = ({ title }: { title: string }) => <Page title={title}><LoadingRows label={`Loading ${title}`} /></Page>;

function Screens({ config, path }: { config: PortalConfig; path: string }) {
  const { who } = useSession();
  const found = findScreen(config.screens, path);
  if (!found) return <Missing />;
  const { screen, params } = found;
  if (screen.needsSignIn && who === undefined) return <Waiting title={screen.title} />;
  if (screen.needsSignIn && !who) return <SignIn name={config.name} icon={config.icon} />;
  const Screen = screen.page;
  return <Suspense fallback={<Waiting title={screen.title} />}><Screen key={path} params={params} /></Suspense>;
}

function Shell({ config }: { config: PortalConfig }) {
  const { path } = useRoute();
  const { frame } = useLook();
  const [isFinding, setIsFinding] = useState(false);
  const search = () => setIsFinding(true);
  useHotkeys([{ keys: 'mod+k', onPress: () => setIsFinding((o) => !o), allowInInputs: true }]);
  useEffect(() => listenToLinks((to) => Boolean(findScreen(config.screens, to))), [config]);
  const title = findScreen(config.screens, path)?.screen.title;
  useEffect(() => { document.title = title && path !== '/' ? `${title} · ${config.name}` : config.name; }, [title, path, config.name]);
  return (
    <>
      <AppShell variant={frame.background} contentPadding={0}
        topNav={frame.menu === 'side' ? undefined : <TopBar config={config} path={path} onSearch={search} hasMenu={frame.menu === 'top'} />}
        sideNav={frame.menu === 'top' ? undefined : <Sidebar config={config} path={path} onSearch={search} hasHeading={frame.menu === 'side'} />}>
        <Screens config={config} path={path} />
      </AppShell>
      <Finder config={config} isOpen={isFinding} setIsOpen={setIsFinding} />
    </>
  );
}

export function openPortal(config: PortalConfig) {
  const root = document.getElementById('root');
  if (!root) throw new Error('index.html has no #root.');
  createRoot(root).render(
    <StrictMode>
      <LookProvider slug={config.slug}><LayerProvider><SessionProvider><Shell config={config} /></SessionProvider></LayerProvider></LookProvider>
    </StrictMode>,
  );
}
