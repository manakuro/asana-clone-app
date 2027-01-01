import { server } from '../../server';
import { updateDeletedTaskMutation } from '../update-deleted-task';
import type { Options } from './type';

export const setUpdateDeletedTaskMutation = (options: Options) => {
  server.use(updateDeletedTaskMutation(options));
};
