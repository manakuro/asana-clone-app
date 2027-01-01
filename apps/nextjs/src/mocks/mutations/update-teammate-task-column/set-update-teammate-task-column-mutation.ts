import { server } from '../../server';
import { updateTeammateTaskColumnMutation } from '../update-teammate-task-column';
import type { Options } from './type';

export const setUpdateTeammateTaskColumnMutation = (options: Options) => {
  server.use(updateTeammateTaskColumnMutation(options));
};
