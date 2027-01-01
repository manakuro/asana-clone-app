import { server } from '../../server';
import { deleteTaskMutation } from '../delete-task';
import type { Options } from './type';

export const setDeleteTaskMutation = (options: Options) => {
  server.use(deleteTaskMutation(options));
};
