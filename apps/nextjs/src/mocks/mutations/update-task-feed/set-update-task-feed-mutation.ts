import { server } from '../../server';
import { updateTaskFeedMutation } from '../update-task-feed';
import type { Options } from './type';

export const setUpdateTaskFeedMutation = (options: Options) => {
  server.use(updateTaskFeedMutation(options));
};
