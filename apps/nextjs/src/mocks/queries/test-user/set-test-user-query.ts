import { server } from '../../server';
import { testUserQuery } from '../test-user';
import type { Options } from './type';

export const setTestUserQuery = (options: Options) => {
  server.use(testUserQuery(options));
};
