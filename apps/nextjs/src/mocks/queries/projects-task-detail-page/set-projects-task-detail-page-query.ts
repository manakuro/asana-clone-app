import { server } from '../../server';
import { projectsTaskDetailPageQuery } from '../projects-task-detail-page';
import type { Options } from './type';

export const setProjectsTaskDetailPageQuery = (options: Options) => {
  server.use(projectsTaskDetailPageQuery(options));
};
