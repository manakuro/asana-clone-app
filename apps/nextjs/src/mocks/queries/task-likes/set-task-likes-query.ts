import { server } from '../../server';
import { taskLikesQuery } from '../task-likes';
import type { Options } from './type';

export const setTaskLikesQuery = (options: Options) => {
  server.use(taskLikesQuery(options));
};
