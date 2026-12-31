import { LayoutDefault } from '@/components/ui/layout';
import preview from '../../../../../.storybook/preview';
import { Page } from './page';

const meta = preview.meta({
  title: 'Pages/Workspaces',
  component: Page,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <LayoutDefault>
        <Story />
      </LayoutDefault>
    ),
  ],
});

export const Overview = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/workspaces/0AD01GK0BWAQZYWRN2T89M5K2620Z/overview',
        searchParams: {},
      },
    },
  },
});
