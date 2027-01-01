import { server } from '../../server';
import { updateProjectTaskMutation } from '../update-project-task';
import type { Options } from './type';

export const setUpdateProjectTaskMutation = (options: Options) => {
  server.use(updateProjectTaskMutation(options));
};
