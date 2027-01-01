import { server } from '../../server';
import { createTeammateTaskSectionMutation } from '../create-teammate-task-section';
import type { Options } from './type';

export const setCreateTeammateTaskSectionMutation = (options: Options) => {
  server.use(createTeammateTaskSectionMutation(options));
};
