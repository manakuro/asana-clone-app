import { server } from '../../server';
import { unassignTaskMutation } from '../unassign-task';
import type { Options } from './type';

export const setUnassignTaskMutation = (options: Options) => {
  server.use(unassignTaskMutation(options));
};
