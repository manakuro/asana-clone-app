import { server } from '../../server';
import { updateTeammateTaskColumnOrderMutation } from '../update-teammate-task-column-order';
import type { Options } from './type';

export const setUpdateTeammateTaskColumnOrderMutation = (options: Options) => {
  server.use(updateTeammateTaskColumnOrderMutation(options));
};
