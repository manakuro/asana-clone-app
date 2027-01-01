import { server } from '../../server';
import { updateProjectTeammateMutation } from '../update-project-teammate';
import type { Options } from './type';

export const setUpdateProjectTeammateMutation = (options: Options) => {
  server.use(updateProjectTeammateMutation(options));
};
