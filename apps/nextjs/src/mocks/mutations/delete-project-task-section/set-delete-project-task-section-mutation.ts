import { server } from '../../server';
import { deleteProjectTaskSectionMutation } from '../delete-project-task-section';
import type { Options } from './type';

export const setDeleteProjectTaskSectionMutation = (options: Options) => {
  server.use(deleteProjectTaskSectionMutation(options));
};
