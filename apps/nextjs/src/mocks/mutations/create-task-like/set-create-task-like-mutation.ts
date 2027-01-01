import { server } from '../../server';
import { createTaskLikeMutation } from '../create-task-like';
import type { Options } from './type';

export const setCreateTaskLikeMutation = (options: Options) => {
  server.use(createTaskLikeMutation(options));
};
