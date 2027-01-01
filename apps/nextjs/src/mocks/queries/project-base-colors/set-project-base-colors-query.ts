import { server } from '../../server';
import { projectBaseColorsQuery } from '../project-base-colors';
import type { Options } from './type';

export const setProjectBaseColorsQuery = (options: Options) => {
  server.use(projectBaseColorsQuery(options));
};
