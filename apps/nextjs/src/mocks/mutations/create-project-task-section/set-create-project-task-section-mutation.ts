import { server } from '../../server';
import { createProjectTaskSectionMutation } from '../create-project-task-section';
import type { Options } from './type';

export const setCreateProjectTaskSectionMutation = (options: Options) => {
  server.use(createProjectTaskSectionMutation(options));
};
