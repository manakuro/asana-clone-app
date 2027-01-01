import { server } from '../../server';
import { updateTeammateTaskTabStatusMutation } from '../update-teammate-task-tab-status';
import type { Options } from './type';

export const setUpdateTeammateTaskTabStatusMutation = (options: Options) => {
  server.use(updateTeammateTaskTabStatusMutation(options));
};
