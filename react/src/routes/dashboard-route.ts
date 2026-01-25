import { createRoute, redirect } from "@tanstack/react-router"
import { getToken } from "../lib/authToken"
import { Dashboard } from "../pages/Dashboard"
import { rootRoute } from "./root-route"
import { trpc } from "../trpc"
import { getQueryKey } from "@trpc/react-query"

interface DashboardContext {
    user: { email: string; id: string; }
}

export const dashboard = createRoute({
    getParentRoute: () => rootRoute,
    path: '/dashboard',
    component: Dashboard,
    context: (): DashboardContext => ({} as DashboardContext),
    beforeLoad: async ({ context }) => {
        const token = getToken();
        const isAuthenticated = token.split(" ")[1];
        if (!isAuthenticated) {
            return redirect({ to: "/signin" })
        }

        try {
            const user = await context.queryClient.ensureQueryData({
                queryKey: getQueryKey(trpc.user.me, undefined, "query"),
                queryFn: () => context.trpcClient.user.me.query()
            });
            // we can access it on dashboard component using useRouteContext hook
            if (!user.email || !user.id) return redirect({ to: "/signin" });
            return { user };
        } catch (error) {
               return redirect({to:"/signin"})
        }
        
    }
})
