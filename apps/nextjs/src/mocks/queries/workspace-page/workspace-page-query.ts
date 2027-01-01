import { HttpResponse } from 'msw/http';
import { createGraphQLLink } from '@/mocks/graphql';
import { data } from './data';
import type { Options, Query } from './type';

export const workspacePageQuery = (options?: Options) => {
  return createGraphQLLink().query<Query>('WorkspacePage', () => {
    if (options?.networkError) {
      return HttpResponse.json({
        errors: [
          {
            message: 'Network request failed',
          },
        ],
      });
    }

    return HttpResponse.json({
      data: data(options?.res, options?.deepMergeOptions),
    });
  });
};
