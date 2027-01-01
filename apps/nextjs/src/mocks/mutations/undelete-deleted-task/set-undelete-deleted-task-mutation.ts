import { server } from '../../server';
import { undeleteDeletedTaskMutation } from '../undelete-deleted-task';
import type { Options } from './type';

export const setUndeleteDeletedTaskMutation = (options: Options) => {
  server.use(undeleteDeletedTaskMutation(options));
};
