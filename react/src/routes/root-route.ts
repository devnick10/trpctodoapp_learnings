import { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext } from "@tanstack/react-router";
import { RootLayout } from "../RootLayout";
import { dashboard } from "./dashboard-route";
import { home } from "./home-route";
import { signin } from "./signin-route";
import { signup } from "./signup-route";
import type { trpcClient } from '../trpc';

// Augment the context type here
interface RouterContext {
  queryClient: QueryClient;
  trpcClient: typeof trpcClient;
  // other context properties like auth state can be added here
}


export const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: RootLayout
})

// register routes here
export const routeTree = rootRoute.addChildren([
  home,
  signin,
  signup,
  dashboard
])
