import type deepmerge from 'deepmerge';
import type { DeepPartial } from 'utility-types';
import type { FavoriteProjectIdsQuery as Query } from '@/graphql/types/index.mock';

export type Response = DeepPartial<Query>;
export type { FavoriteProjectIdsQuery as Query } from '@/graphql/types/index.mock';

export type Options = {
  res?: Response;
  networkError?: boolean;
  deepMergeOptions?: deepmerge.Options;
};
