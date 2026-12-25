// A third screen of a chosen project: a line to copy.
import { CodeBlock } from '@astryxdesign/core/CodeBlock';
import { Page } from '../../kit/Page.tsx';
import { screen, trailOf } from '../projects.ts';
import type { Project } from '../sample.ts';

const Connect = ({ one }: { one: Project }) => (
  <Page title="Connect" trail={trailOf(one)} about="Copy this line into the head of your site to count its visitors." width="mixed">
    <CodeBlock width="100%" isWrapped language="html" code={`<script defer data-domain="${one.site}" src="https://analytics.flisk.si/a.js"></script>`} />
  </Page>
);

export default screen('Connect', Connect);
