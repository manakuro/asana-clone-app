import { server } from '../../server';
import { inboxActivityPageQuery } from '../inbox-activity-page';
import type { Options } from './type';

export const setInboxActivityPageQuery = (options: Options) => {
  server.use(inboxActivityPageQuery(options));
};
