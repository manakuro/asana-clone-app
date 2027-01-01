import { server } from '../../server';
import { deleteProjectTaskMutation } from '../delete-project-task';
import type { Options } from './type';

export const setDeleteProjectTaskMutation = (options: Options) => {
  server.use(deleteProjectTaskMutation(options));
};
