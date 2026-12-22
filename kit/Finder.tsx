// Command or Ctrl + K: every screen of this portal, the other portals, and whatever a portal adds.
import { useMemo } from 'react';
import { CommandPalette } from '@astryxdesign/core/CommandPalette';
import { Icon, type IconType } from '@astryxdesign/core/Icon';
import { HStack, StackItem } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { createStaticSource } from '@astryxdesign/core/Typeahead';
import { ArrowTopRightOnSquareIcon, DocumentIcon } from '@heroicons/react/24/outline';
import type { MenuItem, PortalConfig } from './config.ts';
import { family } from './family.ts';
import { go } from './router.ts';

interface Found { id: string; label: string; auxiliaryData: { group: string; to: string; icon: IconType; words: string[]; about?: string } }

export function findables({ menu, screens, name }: PortalConfig): Found[] {
  const icons = new Map<string, IconType>();
  const walk = (items: MenuItem[], parent?: IconType) => items.forEach((i) => {
    const icon = i.icon ?? parent;
    if (i.to && icon) icons.set(i.to, icon);
    walk(i.items ?? [], icon);
  });
  menu.forEach((s) => walk(s.items));
  return [
    ...screens.filter((s) => !s.isHidden && !s.path.includes(':')).map((s) => ({ id: s.path, label: s.title, auxiliaryData: { group: 'Pages', to: s.path, icon: icons.get(s.path) ?? DocumentIcon, words: s.words ?? [] } })),
    ...family.filter((f) => f.name !== name).map((f) => ({ id: f.href, label: f.name, auxiliaryData: { group: 'Other portals', to: f.href, icon: ArrowTopRightOnSquareIcon, words: [], about: f.about } })),
  ];
}

export function Finder({ config, isOpen, setIsOpen }: { config: PortalConfig; isOpen: boolean; setIsOpen: (o: boolean) => void }) {
  const items = useMemo(() => findables(config), [config]);
  const source = useMemo(() => createStaticSource(items, { keywords: (i) => i.auxiliaryData.words }), [items]);
  const open = (id: string) => {
    const to = items.find((i) => i.id === id)?.auxiliaryData.to;
    setIsOpen(false);
    if (to) { if (to.startsWith('/')) go(to); else window.open(to, '_blank', 'noopener'); }
  };
  return (
    <CommandPalette label={`Search ${config.name}`} isOpen={isOpen} onOpenChange={setIsOpen} searchSource={source} onValueChange={open}
      renderItem={(i) => (
        <HStack gap={3} vAlign="center" width="100%">
          <Icon icon={i.auxiliaryData.icon} size="sm" color="secondary" />
          <StackItem size="fill"><Text maxLines={1}>{i.label}</Text></StackItem>
          {i.auxiliaryData.about && <Text type="supporting" color="secondary">{i.auxiliaryData.about}</Text>}
        </HStack>
      )} />
  );
}
