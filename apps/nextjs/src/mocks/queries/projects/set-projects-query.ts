import { server } from '../../server';
import { projectsQuery } from '../projects';
import type { Options } from './type';

export const setProjectsQuery = (options: Options) => {
  server.use(projectsQuery(options));
};
