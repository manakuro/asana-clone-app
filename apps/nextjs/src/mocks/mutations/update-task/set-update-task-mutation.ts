import { server } from '../../server';
import { updateTaskMutation } from '../update-task';
import type { Options } from './type';

export const setUpdateTaskMutation = (options: Options) => {
  server.use(updateTaskMutation(options));
};
