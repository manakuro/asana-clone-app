import { server } from '../../server';
import { undeleteProjectTaskSectionAndDeleteTasksMutation } from '../undelete-project-task-section-and-delete-tasks';
import type { Options } from './type';

export const setUndeleteProjectTaskSectionAndDeleteTasksMutation = (
  options: Options,
) => {
  server.use(undeleteProjectTaskSectionAndDeleteTasksMutation(options));
};
