import { server } from '../../server';
import { deleteTaskCollaboratorMutation } from '../delete-task-collaborator';
import type { Options } from './type';

export const setDeleteTaskCollaboratorMutation = (options: Options) => {
  server.use(deleteTaskCollaboratorMutation(options));
};
