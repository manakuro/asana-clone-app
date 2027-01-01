import { server } from '../../server';
import { inboxArchivePageQuery } from '../inbox-archive-page';
import type { Options } from './type';

export const setInboxArchivePageQuery = (options: Options) => {
  server.use(inboxArchivePageQuery(options));
};
