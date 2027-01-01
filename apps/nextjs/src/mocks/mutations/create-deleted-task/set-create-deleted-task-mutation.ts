import { server } from '../../server';
import { createDeletedTaskMutation } from '../create-deleted-task';
import type { Options } from './type';

export const setCreateDeletedTaskMutation = (options: Options) => {
  server.use(createDeletedTaskMutation(options));
};
