import { server } from '../../server';
import { createProjectTaskMutation } from '../create-project-task';
import type { Options } from './type';

export const setCreateProjectTaskMutation = (options: Options) => {
  server.use(createProjectTaskMutation(options));
};
