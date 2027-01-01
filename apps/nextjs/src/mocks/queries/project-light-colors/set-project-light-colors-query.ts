import { server } from '../../server';
import { projectLightColorsQuery } from '../project-light-colors';
import type { Options } from './type';

export const setProjectLightColorsQuery = (options: Options) => {
  server.use(projectLightColorsQuery(options));
};
