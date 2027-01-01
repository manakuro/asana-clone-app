import { server } from '../../server';
import { undeleteTaskFeedMutation } from '../undelete-task-feed';
import type { Options } from './type';

export const setUndeleteTaskFeedMutation = (options: Options) => {
  server.use(undeleteTaskFeedMutation(options));
};
