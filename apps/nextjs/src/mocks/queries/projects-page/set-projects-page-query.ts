import { server } from '../../server';
import { projectsPageQuery } from '../projects-page';
import type { Options } from './type';

export const setProjectsPageQuery = (options: Options) => {
  server.use(projectsPageQuery(options));
};
