import { server } from '../../server';
import { favoriteWorkspaceIdsQuery } from '../favorite-workspace-ids';
import type { Options } from './type';

export const setFavoriteWorkspaceIdsQuery = (options: Options) => {
  server.use(favoriteWorkspaceIdsQuery(options));
};
