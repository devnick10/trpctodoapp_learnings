import { createRoute } from "@tanstack/react-router"
import { Signup } from "../pages/Signup"
import { rootRoute } from "./root-route"

export const signup = createRoute({
    getParentRoute: () => rootRoute,
    path: '/signup',
    component: Signup,
})
