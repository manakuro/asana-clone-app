import { server } from '../../server';
import { testUsersQuery } from '../test-users';
import type { Options } from './type';

export const setTestUsersQuery = (options: Options) => {
  server.use(testUsersQuery(options));
};
