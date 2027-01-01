import { server } from '../../server';
import { deleteTeammateTaskMutation } from '../delete-teammate-task';
import type { Options } from './type';

export const setDeleteTeammateTaskMutation = (options: Options) => {
  server.use(deleteTeammateTaskMutation(options));
};
