import { server } from '../../server';
import { createTeammateTaskMutation } from '../create-teammate-task';
import type { Options } from './type';

export const setCreateTeammateTaskMutation = (options: Options) => {
  server.use(createTeammateTaskMutation(options));
};
