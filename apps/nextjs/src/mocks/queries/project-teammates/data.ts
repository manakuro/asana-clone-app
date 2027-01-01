import deepmerge from 'deepmerge';
import type { Query, Response } from './type';

export const data = (
  options?: Response,
  deepMergeOptions?: deepmerge.Options,
): Query =>
  deepmerge<Query>({}, (options || {}) as Query, {
    arrayMerge(target: any[], source: any[]): any[] {
      if (!source.length) return source;

      return [...target, ...source];
    },
    ...deepMergeOptions,
  });
