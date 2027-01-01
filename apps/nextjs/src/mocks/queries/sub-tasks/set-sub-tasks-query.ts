import { server } from '../../server';
import { subTasksQuery } from '../sub-tasks';
import type { Options } from './type';

export const setSubTasksQuery = (options: Options) => {
  server.use(subTasksQuery(options));
};
