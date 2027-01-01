import { server } from '../../server';
import { favoriteProjectIdsQuery } from '../favorite-project-ids';
import type { Options } from './type';

export const setFavoriteProjectIdsQuery = (options: Options) => {
  server.use(favoriteProjectIdsQuery(options));
};
