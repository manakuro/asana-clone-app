import { server } from '../../server';
import { updateWorkspaceMutation } from '../update-workspace';
import type { Options } from './type';

export const setUpdateWorkspaceMutation = (options: Options) => {
  server.use(updateWorkspaceMutation(options));
};
