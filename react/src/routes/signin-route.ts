import { createRoute } from "@tanstack/react-router"
import { rootRoute } from "./root-route"
import { Signin } from "../pages/Signin"

export const signin = createRoute({
    getParentRoute: () => rootRoute,
    path: '/signin',
    component: Signin,
})
