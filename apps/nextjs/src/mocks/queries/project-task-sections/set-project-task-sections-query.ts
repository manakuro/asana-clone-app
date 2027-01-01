import { server } from '../../server';
import { projectTaskSectionsQuery } from '../project-task-sections';
import type { Options } from './type';

export const setProjectTaskSectionsQuery = (options: Options) => {
  server.use(projectTaskSectionsQuery(options));
};
