import { server } from '../../server';
import { updateProjectTaskSectionMutation } from '../update-project-task-section';
import type { Options } from './type';

export const setUpdateProjectTaskSectionMutation = (options: Options) => {
  server.use(updateProjectTaskSectionMutation(options));
};
