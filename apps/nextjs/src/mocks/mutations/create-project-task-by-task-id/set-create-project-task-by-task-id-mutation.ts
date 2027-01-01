import { server } from '../../server';
import { createProjectTaskByTaskIdMutation } from '../create-project-task-by-task-id';
import type { Options } from './type';

export const setCreateProjectTaskByTaskIdMutation = (options: Options) => {
  server.use(createProjectTaskByTaskIdMutation(options));
};
