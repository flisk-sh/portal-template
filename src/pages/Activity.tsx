// A second screen of a chosen project: what happened.
import { Icon } from '@astryxdesign/core/Icon';
import { List, ListItem } from '@astryxdesign/core/List';
import { Timestamp } from '@astryxdesign/core/Timestamp';
import { BoltIcon, PencilSquareIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import { Page } from '../../kit/Page.tsx';
import { screen, trailOf } from '../projects.ts';
import type { Project } from '../sample.ts';

const EVENTS = [
  { icon: RocketLaunchIcon, label: 'New version is live', when: '2026-12-22T09:00:00Z' },
  { icon: PencilSquareIcon, label: 'ana changed the opening hours', when: '2026-12-21T15:20:00Z' },
  { icon: BoltIcon, label: 'Loading got 0.3 s faster', when: '2026-12-19T11:05:00Z' },
];

const Activity = ({ one }: { one: Project }) => (
  <Page title="Activity" trail={trailOf(one)} width="mixed">
    <List hasDividers edge="flush">{EVENTS.map((e) => <ListItem key={e.label} label={e.label} startContent={<Icon icon={e.icon} color="secondary" />} endContent={<Timestamp value={e.when} format="date" color="secondary" />} />)}</List>
  </Page>
);

export default screen('Activity', Activity);
