import { server } from '../../server';
import { homeTaskDetailPageQuery } from '../home-task-detail-page';
import type { Options } from './type';

export const setHomeTaskDetailPageQuery = (options: Options) => {
  server.use(homeTaskDetailPageQuery(options));
};
