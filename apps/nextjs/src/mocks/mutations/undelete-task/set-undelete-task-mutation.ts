import { server } from '../../server';
import { undeleteTaskMutation } from '../undelete-task';
import type { Options } from './type';

export const setUndeleteTaskMutation = (options: Options) => {
  server.use(undeleteTaskMutation(options));
};
