import { server } from '../../server';
import { mentionQuery } from '../mention';
import type { Options } from './type';

export const setMentionQuery = (options: Options) => {
  server.use(mentionQuery(options));
};
