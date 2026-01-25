import { QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { createRoot } from 'react-dom/client';
import './index.css';
import { getQueryClient } from './lib/queryConfig';
import { routeTree } from './routes/root-route';
import { trpc, trpcClient } from './trpc';

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const queryClient = getQueryClient();
const router = createRouter({
  routeTree,
  context: {
    queryClient,
    trpcClient
  }
});

createRoot(document.getElementById('root')!).render(
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </trpc.Provider>
)
