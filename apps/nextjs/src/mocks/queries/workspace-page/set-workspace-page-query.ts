import { server } from '../../server';
import { workspacePageQuery } from '../workspace-page';
import type { Options } from './type';

export const setWorkspacePageQuery = (options: Options) => {
  server.use(workspacePageQuery(options));
};
