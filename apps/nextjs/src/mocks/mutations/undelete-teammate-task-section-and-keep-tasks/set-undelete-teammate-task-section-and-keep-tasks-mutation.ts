import { server } from '../../server';
import { undeleteTeammateTaskSectionAndKeepTasksMutation } from '../undelete-teammate-task-section-and-keep-tasks';
import type { Options } from './type';

export const setUndeleteTeammateTaskSectionAndKeepTasksMutation = (
  options: Options,
) => {
  server.use(undeleteTeammateTaskSectionAndKeepTasksMutation(options));
};
