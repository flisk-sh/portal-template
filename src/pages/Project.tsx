// The first screen of a chosen project: its facts. The other screens are in the menu beside it.
import { lazy, Suspense } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { Skeleton } from '@astryxdesign/core/Skeleton';
import { VStack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Text';
import { Timestamp } from '@astryxdesign/core/Timestamp';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { Page } from '../../kit/Page.tsx';
import { screen, trailOf } from '../projects.ts';
import { visits, type Project } from '../sample.ts';
import { StatusCell } from './Projects.tsx';

const Chart = lazy(() => import('../../kit/Chart.tsx'));

function Overview({ one: project }: { one: Project }) {
  return (
    <Page title={project.name} trail={trailOf(project).slice(0, 1)} mark={<StatusCell status={project.status} />} width="mixed"
      actions={<Button label="Open the site" icon={<Icon icon={ArrowTopRightOnSquareIcon} size="sm" />} href={`https://${project.site}`} target="_blank" rel="noopener" />}>
      <Grid columns={{ minWidth: 320, max: 2 }} gap={6}>
        <Card padding={5}><VStack gap={4}><Heading level={2}>Visitors</Heading><Suspense fallback={<Skeleton width="100%" height={220} />}><Chart kind="bar" height={220} label={`Visitors of ${project.name} for each day`} rows={visits.slice(-14)} series={[{ key: 'people', label: 'People' }]} /></Suspense></VStack></Card>
        <VStack gap={4}>
          <Heading level={2}>Facts</Heading>
          <MetadataList>
            <MetadataListItem label="Address">{project.site}</MetadataListItem>
            <MetadataListItem label="Owner">{project.owner}</MetadataListItem>
            <MetadataListItem label="Changed"><Timestamp value={project.updated} format="date_time" /></MetadataListItem>
          </MetadataList>
        </VStack>
      </Grid>
    </Page>
  );
}

export default screen('Project', Overview);
