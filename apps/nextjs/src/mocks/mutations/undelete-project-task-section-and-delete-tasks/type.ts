import type deepmerge from 'deepmerge';
import type { DeepPartial } from 'utility-types';
import type { UndeleteProjectTaskSectionAndDeleteTasksMutation as Mutation } from '@/graphql/types/index.mock';

export type Response = DeepPartial<Mutation>;
export type { UndeleteProjectTaskSectionAndDeleteTasksMutation as Mutation } from '@/graphql/types/index.mock';

export type Options = {
  res?: Response;
  networkError?: boolean;
  deepMergeOptions?: deepmerge.Options;
};
