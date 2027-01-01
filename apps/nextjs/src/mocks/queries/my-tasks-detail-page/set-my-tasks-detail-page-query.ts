import { server } from '../../server';
import { myTasksDetailPageQuery } from '../my-tasks-detail-page';
import type { Options } from './type';

export const setMyTasksDetailPageQuery = (options: Options) => {
  server.use(myTasksDetailPageQuery(options));
};
