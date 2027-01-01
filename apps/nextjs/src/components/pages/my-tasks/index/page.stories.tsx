import { LayoutDefault } from '@/components/ui/layout';
import preview from '../../../../../.storybook/preview';
import { Page } from './page';

const meta = preview.meta({
  title: 'Pages/MyTasks',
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

export const List = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/my_tasks',
      },
    },
  },
});

export const Detail = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/my_tasks/task/0BA01GK0BWB1Z78B3A3PK795SFJW9',
        segments: ['task', ['taskId', '0BA01GK0BWB1Z78B3A3PK795SFJW9']],
        searchParams: {},
      },
    },
  },
});

export const Board = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/my_tasks/board',
        searchParams: {},
      },
    },
  },
});

export const Calendar = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/my_tasks/calendar',
        searchParams: {},
      },
    },
  },
});

export const Files = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/my_tasks/files',
        searchParams: {},
      },
    },
  },
});
