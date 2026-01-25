import { createRoute } from "@tanstack/react-router"
import { Home } from "../pages/Home"
import { rootRoute } from "./root-route"

export const home = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: Home,
})
