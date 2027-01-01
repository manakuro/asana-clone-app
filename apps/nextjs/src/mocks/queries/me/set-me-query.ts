import { server } from '../../server';
import { meQuery } from '../me';
import type { Options } from './type';

export const setMeQuery = (options: Options) => {
  server.use(meQuery(options));
};
