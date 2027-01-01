import { server } from '../../server';
import { updateProjectTeammateOwnerMutation } from '../update-project-teammate-owner';
import type { Options } from './type';

export const setUpdateProjectTeammateOwnerMutation = (options: Options) => {
  server.use(updateProjectTeammateOwnerMutation(options));
};
