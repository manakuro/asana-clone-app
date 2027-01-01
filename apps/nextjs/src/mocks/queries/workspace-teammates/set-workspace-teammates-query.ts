import { server } from '../../server';
import { workspaceTeammatesQuery } from '../workspace-teammates';
import type { Options } from './type';

export const setWorkspaceTeammatesQuery = (options: Options) => {
  server.use(workspaceTeammatesQuery(options));
};
