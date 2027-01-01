import { server } from '../../server';
import { workspaceQuery } from '../workspace';
import type { Options } from './type';

export const setWorkspaceQuery = (options: Options) => {
  server.use(workspaceQuery(options));
};
