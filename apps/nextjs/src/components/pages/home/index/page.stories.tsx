import { LayoutDefault } from '@/components/ui/layout';
import preview from '../../../../../.storybook/preview';
import { Page } from './page';

const meta = preview.meta({
  title: 'Pages/Home',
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

export const Default = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/',
        searchParams: {},
      },
    },
  },
});
