import { server } from '../../server';
import { deleteTeammateTaskSectionAndKeepTasksMutation } from '../delete-teammate-task-section-and-keep-tasks';
import type { Options } from './type';

export const setDeleteTeammateTaskSectionAndKeepTasksMutation = (
  options: Options,
) => {
  server.use(deleteTeammateTaskSectionAndKeepTasksMutation(options));
};
