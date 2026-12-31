import { LayoutDefault } from '@/components/ui/layout';
import preview from '../../../../../.storybook/preview';
import { Page } from './page';
import { Task } from './task';

const meta = preview.meta({
  title: 'Pages/Inbox',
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
        pathname: '/inbox/task/0BA01GK0BWB1Z78B3A3PK795SFJW9',
        segments: ['task', ['taskId', '0BA01GK0BWB1Z78B3A3PK795SFJW9']],
        searchParams: {},
      },
    },
  },
  render: () => <Page task={<Task taskId="0BA01GK0BWB1Z78B3A3PK795SFJW9" />} />,
});
