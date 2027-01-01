import { server } from '../../server';
import { undeleteProjectTaskSectionAndKeepTasksMutation } from '../undelete-project-task-section-and-keep-tasks';
import type { Options } from './type';

export const setUndeleteProjectTaskSectionAndKeepTasksMutation = (
  options: Options,
) => {
  server.use(undeleteProjectTaskSectionAndKeepTasksMutation(options));
};
