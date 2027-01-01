import { server } from '../../server';
import { homePageQuery } from '../home-page';
import type { Options } from './type';

export const setHomePageQuery = (options: Options) => {
  server.use(homePageQuery(options));
};
