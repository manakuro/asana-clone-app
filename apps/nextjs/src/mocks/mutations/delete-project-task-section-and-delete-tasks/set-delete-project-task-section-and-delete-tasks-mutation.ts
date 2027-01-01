import { server } from '../../server';
import { deleteProjectTaskSectionAndDeleteTasksMutation } from '../delete-project-task-section-and-delete-tasks';
import type { Options } from './type';

export const setDeleteProjectTaskSectionAndDeleteTasksMutation = (
  options: Options,
) => {
  server.use(deleteProjectTaskSectionAndDeleteTasksMutation(options));
};
