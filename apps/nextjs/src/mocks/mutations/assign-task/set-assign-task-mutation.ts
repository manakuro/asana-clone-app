import { server } from '../../server';
import { assignTaskMutation } from '../assign-task';
import type { Options } from './type';

export const setAssignTaskMutation = (options: Options) => {
  server.use(assignTaskMutation(options));
};
