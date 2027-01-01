import { server } from '../../server';
import { updateTeammateTaskListStatusMutation } from '../update-teammate-task-list-status';
import type { Options } from './type';

export const setUpdateTeammateTaskListStatusMutation = (options: Options) => {
  server.use(updateTeammateTaskListStatusMutation(options));
};
