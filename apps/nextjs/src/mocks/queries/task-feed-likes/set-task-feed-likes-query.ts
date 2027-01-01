import { server } from '../../server';
import { taskFeedLikesQuery } from '../task-feed-likes';
import type { Options } from './type';

export const setTaskFeedLikesQuery = (options: Options) => {
  server.use(taskFeedLikesQuery(options));
};
