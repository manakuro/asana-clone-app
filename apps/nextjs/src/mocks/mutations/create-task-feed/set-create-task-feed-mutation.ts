import { server } from '../../server';
import { createTaskFeedMutation } from '../create-task-feed';
import type { Options } from './type';

export const setCreateTaskFeedMutation = (options: Options) => {
  server.use(createTaskFeedMutation(options));
};
