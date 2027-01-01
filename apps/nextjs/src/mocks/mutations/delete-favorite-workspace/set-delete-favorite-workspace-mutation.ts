import { server } from '../../server';
import { deleteFavoriteWorkspaceMutation } from '../delete-favorite-workspace';
import type { Options } from './type';

export const setDeleteFavoriteWorkspaceMutation = (options: Options) => {
  server.use(deleteFavoriteWorkspaceMutation(options));
};
