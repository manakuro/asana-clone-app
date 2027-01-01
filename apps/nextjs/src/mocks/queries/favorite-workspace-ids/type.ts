import type deepmerge from 'deepmerge';
import type { DeepPartial } from 'utility-types';
import type { FavoriteWorkspaceIdsQuery as Query } from '@/graphql/types/index.mock';

export type Response = DeepPartial<Query>;
export type { FavoriteWorkspaceIdsQuery as Query } from '@/graphql/types/index.mock';

export type Options = {
  res?: Response;
  networkError?: boolean;
  deepMergeOptions?: deepmerge.Options;
};
