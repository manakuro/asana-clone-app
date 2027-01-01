import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/nextjs-vite';
import mockdate from 'mockdate';
import { setupWorker } from 'msw/browser';
import { HttpNetworkFrame } from 'msw/experimental';
import addonMsw from 'msw-storybook-addon';
import { createElement } from 'react';
import { handlers as mutationHandlers } from '../src/mocks/mutations/handlers';
import { handlers as queryHandlers } from '../src/mocks/queries/handlers';
import { Provider } from '../src/storybook/provider';

const originalWarn = console.warn;
console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('WebSocketLink')) {
    return;
  }
  originalWarn(...args);
};

// TODO: Handle unhandled rejections in CI
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    console.error('[Unhandled Rejection]', {
      message: event.reason?.message,
      name: event.reason?.name,
      stack: event.reason?.stack,
      reason: event.reason,
      reasonType: typeof event.reason,
      reasonString: String(event.reason),
      isTrusted: event.isTrusted,
      promise: event.promise,
    });
  });
}

export default definePreview({
  addons: [
    addonDocs(),
    addonA11y(),
    addonMsw(async () => {
      const worker = setupWorker(...queryHandlers, ...mutationHandlers);
      await worker.start({
        quiet: true,
        onUnhandledFrame: (frame) => {
          if (frame instanceof HttpNetworkFrame) {
            const url = frame.data.request.url;
            const method = frame.data.request.method;
            const parsedUrl = new URL(url);
            if (
              parsedUrl.pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp)$/)
            ) {
              return;
            }
            if (
              parsedUrl.hostname === 'fonts.googleapis.com' ||
              parsedUrl.hostname === 'fonts.gstatic.com'
            ) {
              return;
            }
            if (parsedUrl.pathname.includes('virtual:next-image')) {
              return;
            }
            if (parsedUrl.pathname.startsWith('/src/')) {
              return;
            }
            console.warn(`[MSW] Unhandled ${method} request to ${url}`);
          }
        },
      });
      return worker;
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    nextjs: {
      appDirectory: true,
    },
    a11y: {
      test: 'todo',
    },
  },

  decorators: [
    (Story: any, { parameters }: any) => {
      const date = parameters.mockDate ?? '2022-11-29T09:16:39+09:00';

      mockdate.set(date);

      return createElement(Story);
    },
    (Story: any) => createElement(Provider, null, createElement(Story)),
  ],
});
