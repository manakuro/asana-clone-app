import { server } from '../../server';
import { deleteTaskLikeMutation } from '../delete-task-like';
import type { Options } from './type';

export const setDeleteTaskLikeMutation = (options: Options) => {
  server.use(deleteTaskLikeMutation(options));
};
