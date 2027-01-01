import { server } from '../../server';
import { createFavoriteWorkspaceMutation } from '../create-favorite-workspace';
import type { Options } from './type';

export const setCreateFavoriteWorkspaceMutation = (options: Options) => {
  server.use(createFavoriteWorkspaceMutation(options));
};
