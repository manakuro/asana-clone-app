import { server } from '../../server';
import { deleteTeammateTaskSectionMutation } from '../delete-teammate-task-section';
import type { Options } from './type';

export const setDeleteTeammateTaskSectionMutation = (options: Options) => {
  server.use(deleteTeammateTaskSectionMutation(options));
};
