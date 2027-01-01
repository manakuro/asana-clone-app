import { server } from '../../server';
import { deleteProjectTaskSectionAndKeepTasksMutation } from '../delete-project-task-section-and-keep-tasks';
import type { Options } from './type';

export const setDeleteProjectTaskSectionAndKeepTasksMutation = (
  options: Options,
) => {
  server.use(deleteProjectTaskSectionAndKeepTasksMutation(options));
};
