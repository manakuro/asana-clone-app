import type deepmerge from 'deepmerge';
import type { DeepPartial } from 'utility-types';
import type { UndeleteDeletedTaskMutation as Mutation } from '@/graphql/types/index.mock';

export type Response = DeepPartial<Mutation>;
export type { UndeleteDeletedTaskMutation as Mutation } from '@/graphql/types/index.mock';

export type Options = {
  res?: Response;
  networkError?: boolean;
  deepMergeOptions?: deepmerge.Options;
};
