import { server } from '../../server';
import { createTaskCollaboratorMutation } from '../create-task-collaborator';
import type { Options } from './type';

export const setCreateTaskCollaboratorMutation = (options: Options) => {
  server.use(createTaskCollaboratorMutation(options));
};
