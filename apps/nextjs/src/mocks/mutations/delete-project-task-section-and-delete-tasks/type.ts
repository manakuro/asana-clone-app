import type deepmerge from 'deepmerge';
import type { DeepPartial } from 'utility-types';
import type { DeleteProjectTaskSectionAndDeleteTasksMutation as Mutation } from '@/graphql/types/index.mock';

export type Response = DeepPartial<Mutation>;
export type { DeleteProjectTaskSectionAndDeleteTasksMutation as Mutation } from '@/graphql/types/index.mock';

export type Options = {
  res?: Response;
  networkError?: boolean;
  deepMergeOptions?: deepmerge.Options;
};
