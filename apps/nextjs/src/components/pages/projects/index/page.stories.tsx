import { LayoutDefault } from '@/components/ui/layout';
import preview from '../../../../../.storybook/preview';
import { Page } from './page';

const meta = preview.meta({
  title: 'Pages/Projects',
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
        pathname: '/projects/0AG01GK0BWAWW1RDQ0KJJEKB6HC3G/list',
        segments: [
          ['projectId', '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G'],
          ['projects', ['list']],
        ],
        searchParams: {},
      },
    },
  },
});

export const Detail = meta.story({
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname:
          '/projects/0AG01GK0BWAWW1RDQ0KJJEKB6HC3G/task/0BA01GK0BWB1Z78B3A3PK795SFJW9',
        segments: [
          ['projectId', '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G'],
          'task',
          ['taskId', '0BA01GK0BWB1Z78B3A3PK795SFJW9'],
        ],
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
        pathname: '/projects/0AG01GK0BWAWW1RDQ0KJJEKB6HC3G/board',
        segments: [
          ['projectId', '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G'],
          ['projects', ['board']],
        ],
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
        pathname: '/projects/0AG01GK0BWAWW1RDQ0KJJEKB6HC3G/calendar',
        segments: [
          ['projectId', '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G'],
          ['projects', ['calendar']],
        ],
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
        pathname: '/projects/0AG01GK0BWAWW1RDQ0KJJEKB6HC3G/files',
        segments: [
          ['projectId', '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G'],
          ['projects', ['files']],
        ],
        searchParams: {},
      },
    },
  },
});
