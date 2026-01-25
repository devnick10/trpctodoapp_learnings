import { Link, Outlet } from "@tanstack/react-router";
import type React from "react";

export const RootLayout: React.FC = () => {
   
  return <div>
    <div className="w-full max-w-7xl bg-neutral-300 mx-auto p-2 flex justify-between gap-2 px-6">
      <div>
        TODO APP TRPC
      </div>
      <div className="flex gap-4 ">
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>{' '}
        <Link to="/signup" className="[&.active]:font-bold">
          Signup
        </Link>
        <Link to="/signin" className="[&.active]:font-bold">
          Signin
        </Link>
      </div>
    </div>
    <hr />
    <Outlet />
  </div>
}