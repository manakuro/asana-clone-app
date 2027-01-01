import { server } from '../../server';
import { taskPrioritiesQuery } from '../task-priorities';
import type { Options } from './type';

export const setTaskPrioritiesQuery = (options: Options) => {
  server.use(taskPrioritiesQuery(options));
};
