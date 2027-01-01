import { server } from '../../server';
import { createTaskMutation } from '../create-task';
import type { Options } from './type';

export const setCreateTaskMutation = (options: Options) => {
  server.use(createTaskMutation(options));
};
