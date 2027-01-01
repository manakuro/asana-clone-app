import { graphql } from 'msw/graphql';
import { config } from '@/config';

export const createGraphQLLink = () => {
  return graphql.link(config.API_URL);
};
