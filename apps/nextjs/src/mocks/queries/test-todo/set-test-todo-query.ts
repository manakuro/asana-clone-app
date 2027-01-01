import { server } from '../../server';
import { testTodoQuery } from '../test-todo';
import type { Options } from './type';

export const setTestTodoQuery = (options: Options) => {
  server.use(testTodoQuery(options));
};
