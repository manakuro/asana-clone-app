import { server } from '../../server';
import { updateTeammateTaskMutation } from '../update-teammate-task';
import type { Options } from './type';

export const setUpdateTeammateTaskMutation = (options: Options) => {
  server.use(updateTeammateTaskMutation(options));
};
