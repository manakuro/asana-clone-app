import { server } from '../../server';
import { deleteTaskFeedLikeMutation } from '../delete-task-feed-like';
import type { Options } from './type';

export const setDeleteTaskFeedLikeMutation = (options: Options) => {
  server.use(deleteTaskFeedLikeMutation(options));
};
