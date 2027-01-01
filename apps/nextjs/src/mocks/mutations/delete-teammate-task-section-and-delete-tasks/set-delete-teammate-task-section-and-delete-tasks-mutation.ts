import { server } from '../../server';
import { deleteTeammateTaskSectionAndDeleteTasksMutation } from '../delete-teammate-task-section-and-delete-tasks';
import type { Options } from './type';

export const setDeleteTeammateTaskSectionAndDeleteTasksMutation = (
  options: Options,
) => {
  server.use(deleteTeammateTaskSectionAndDeleteTasksMutation(options));
};
