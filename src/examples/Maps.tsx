// A map: one thing in the middle and what it leads to. The list under it is the same, for everybody who does not use the picture.
import { useState } from 'react';
import { Page } from '../../kit/Page.tsx';
import { Map, type MapPoint } from '../../kit/Map.tsx';

const LINKS: Record<string, string[]> = { Fruit: ['Apples', 'Pears', 'Berries'], Apples: ['Fruit', 'Cider', 'Pie'], Pears: ['Fruit', 'Pie'], Berries: ['Fruit', 'Jam', 'Pie'], Cider: ['Apples'], Pie: ['Apples', 'Pears', 'Berries'], Jam: ['Berries'] };
const GROUP: Record<string, number> = { Cider: 1, Pie: 1, Jam: 1 };

const linksOf = (id: string) => LINKS[id] ?? [];

export default function Maps() {
  const [way, setWay] = useState(['Fruit']);
  const here = way.at(-1) ?? 'Fruit', before = way.at(-2);
  const point = (id: string): MapPoint => ({ id, label: id, count: linksOf(id).length, group: GROUP[id] ?? 0 });
  const around = linksOf(here).map((id) => ({ ...point(id), isBack: id === before, next: linksOf(id).filter((n) => n !== here && !linksOf(here).includes(n)).map(point) }));
  const seen = new Set<string>();
  for (const p of around) p.next = p.next.filter((n) => !seen.has(n.id) && seen.add(n.id));
  return (
    <Page title="Maps" about="kit/Map.tsx: pick a point and it moves to the middle." isFilled>
      <Map label="Fruit and what is made of it" mid={point(here)} around={around} onPick={(id) => setWay((w) => (w.at(-2) === id ? w.slice(0, -1) : [...w, id]))} />
    </Page>
  );
}
