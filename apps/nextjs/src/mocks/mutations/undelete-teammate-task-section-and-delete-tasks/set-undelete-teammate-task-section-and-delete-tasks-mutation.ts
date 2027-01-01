import { server } from '../../server';
import { undeleteTeammateTaskSectionAndDeleteTasksMutation } from '../undelete-teammate-task-section-and-delete-tasks';
import type { Options } from './type';

export const setUndeleteTeammateTaskSectionAndDeleteTasksMutation = (
  options: Options,
) => {
  server.use(undeleteTeammateTaskSectionAndDeleteTasksMutation(options));
};
