import { createTRPCClient, createTRPCReact, httpBatchLink } from '@trpc/react-query';
import type { AppRouter } from '../../../server/index';
import { getToken } from '../lib/authToken';

export const trpc = createTRPCReact<AppRouter>()

export const trpcClient = createTRPCClient<AppRouter>({
    links: [
        httpBatchLink({
            url: 'http://localhost:3000',
            headers(opts) {
                return {
                    Authorization: getToken()
                }
            },
        }),
    ],
})
