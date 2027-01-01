import { server } from '../../server';
import { teammateTaskTabStatusQuery } from '../teammate-task-tab-status';
import type { Options } from './type';

export const setTeammateTaskTabStatusQuery = (options: Options) => {
  server.use(teammateTaskTabStatusQuery(options));
};
