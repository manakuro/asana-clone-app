import { HttpResponse } from 'msw/http';
import { createGraphQLLink } from '@/mocks/graphql';
import { data } from './data';
import type { Mutation, Options } from './type';

export const deleteProjectTaskSectionAndKeepTasksMutation = (
  options?: Options,
) => {
  return createGraphQLLink().mutation<Mutation>(
    'DeleteProjectTaskSectionAndKeepTasks',
    () => {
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
    },
  );
};
