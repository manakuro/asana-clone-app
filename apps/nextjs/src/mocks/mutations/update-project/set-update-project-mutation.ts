import { server } from '../../server';
import { updateProjectMutation } from '../update-project';
import type { Options } from './type';

export const setUpdateProjectMutation = (options: Options) => {
  server.use(updateProjectMutation(options));
};
