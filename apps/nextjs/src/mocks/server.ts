import { HttpResponse, http } from 'msw/http';
import { setupServer } from 'msw/node';
import { config } from '@/config';
import { handlers as mutationHandlers } from './mutations/handlers';
import { handlers as queryHandlers } from './queries/handlers';

export const server = setupServer(
  ...[
    http.options(config.API_URL, ({ request }) => {
      return new HttpResponse(null, {
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers':
            request.headers.get('Access-Control-Request-Headers') ?? '*',
        },
      });
    }),
    ...queryHandlers,
    ...mutationHandlers,
  ],
);

export const removeAllListeners = () => {
  server.events.removeAllListeners();
};
