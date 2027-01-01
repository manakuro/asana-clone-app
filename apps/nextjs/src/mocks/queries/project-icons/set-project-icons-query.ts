import { server } from '../../server';
import { projectIconsQuery } from '../project-icons';
import type { Options } from './type';

export const setProjectIconsQuery = (options: Options) => {
  server.use(projectIconsQuery(options));
};
