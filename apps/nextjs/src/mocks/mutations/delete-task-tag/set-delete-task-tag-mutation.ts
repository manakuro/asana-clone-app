import { server } from '../../server';
import { deleteTaskTagMutation } from '../delete-task-tag';
import type { Options } from './type';

export const setDeleteTaskTagMutation = (options: Options) => {
  server.use(deleteTaskTagMutation(options));
};
