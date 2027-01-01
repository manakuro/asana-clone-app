import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineMain } from '@storybook/nextjs-vite/node';
import { msw } from 'msw/vite';

export default defineMain({
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  staticDirs: ['../public'],
  framework: '@storybook/nextjs-vite',
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
    'msw-storybook-addon',
  ],
  async viteFinal(viteConfig) {
    viteConfig.resolve = viteConfig.resolve ?? {};
    viteConfig.resolve.alias = {
      ...viteConfig.resolve.alias,
      'react-player': join(
        dirname(fileURLToPath(import.meta.url)),
        './mocks/react-player.tsx',
      ),
    };
    viteConfig.plugins?.push(msw({ mode: 'worker-only' }));
    return viteConfig;
  },
});
