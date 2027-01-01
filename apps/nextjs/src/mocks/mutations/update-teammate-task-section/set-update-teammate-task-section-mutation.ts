import { server } from '../../server';
import { updateTeammateTaskSectionMutation } from '../update-teammate-task-section';
import type { Options } from './type';

export const setUpdateTeammateTaskSectionMutation = (options: Options) => {
  server.use(updateTeammateTaskSectionMutation(options));
};
