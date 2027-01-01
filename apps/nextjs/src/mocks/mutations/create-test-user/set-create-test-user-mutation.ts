import { server } from '../../server';
import { createTestUserMutation } from '../create-test-user';
import type { Options } from './type';

export const setCreateTestUserMutation = (options: Options) => {
  server.use(createTestUserMutation(options));
};
