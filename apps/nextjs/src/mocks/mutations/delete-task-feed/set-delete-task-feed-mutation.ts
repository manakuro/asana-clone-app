import { server } from '../../server';
import { deleteTaskFeedMutation } from '../delete-task-feed';
import type { Options } from './type';

export const setDeleteTaskFeedMutation = (options: Options) => {
  server.use(deleteTaskFeedMutation(options));
};
