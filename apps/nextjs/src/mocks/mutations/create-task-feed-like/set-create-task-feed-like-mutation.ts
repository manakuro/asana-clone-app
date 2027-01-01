import { server } from '../../server';
import { createTaskFeedLikeMutation } from '../create-task-feed-like';
import type { Options } from './type';

export const setCreateTaskFeedLikeMutation = (options: Options) => {
  server.use(createTaskFeedLikeMutation(options));
};
