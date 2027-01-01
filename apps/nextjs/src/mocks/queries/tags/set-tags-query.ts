import { server } from '../../server';
import { tagsQuery } from '../tags';
import type { Options } from './type';

export const setTagsQuery = (options: Options) => {
  server.use(tagsQuery(options));
};
