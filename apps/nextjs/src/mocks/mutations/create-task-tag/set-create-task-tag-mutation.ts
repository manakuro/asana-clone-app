import { server } from '../../server';
import { createTaskTagMutation } from '../create-task-tag';
import type { Options } from './type';

export const setCreateTaskTagMutation = (options: Options) => {
  server.use(createTaskTagMutation(options));
};
