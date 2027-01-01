import { server } from '../../server';
import { myTasksPageQuery } from '../my-tasks-page';
import type { Options } from './type';

export const setMyTasksPageQuery = (options: Options) => {
  server.use(myTasksPageQuery(options));
};
