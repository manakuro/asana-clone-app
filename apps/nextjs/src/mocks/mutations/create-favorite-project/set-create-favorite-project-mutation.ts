import { server } from '../../server';
import { createFavoriteProjectMutation } from '../create-favorite-project';
import type { Options } from './type';

export const setCreateFavoriteProjectMutation = (options: Options) => {
  server.use(createFavoriteProjectMutation(options));
};
