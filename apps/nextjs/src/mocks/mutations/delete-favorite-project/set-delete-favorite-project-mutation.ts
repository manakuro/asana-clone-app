import { server } from '../../server';
import { deleteFavoriteProjectMutation } from '../delete-favorite-project';
import type { Options } from './type';

export const setDeleteFavoriteProjectMutation = (options: Options) => {
  server.use(deleteFavoriteProjectMutation(options));
};
