import { redirect } from "@tanstack/react-router";
import { useState, type ChangeEvent } from "react";
import { setToken } from "../lib/authToken";
import { trpc } from "../trpc";
export const Signup: React.FC = () => {

  const [user, setUser] = useState<{ email: string, password: string }>({ email: "", password: "" });
  const {
    mutate,
    isPending,
  } = trpc.user.signup.useMutation()

  return (
    <div className="flex justify-center items-center w-full h-screen">
      <div className="flex w-full max-w-sm mx-auto flex-col items-center bg-neutral-200 gap-2 p-6 rounded-md">
        <h1 className="text-2xl">Signup</h1>
        <label id="email">Email</label>
        <input
          id="email"
          type="text"
          required
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setUser((prev) => ({ ...prev, email: e.target.value }))
          }} />
        <label id="password" >Password</label>
        <input
          id="password"
          type="text"
          required
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setUser((prev) => ({ ...prev, password: e.target.value }))
          }} />
        <button className="px-4 py-2 bg-neutral-400 rounded-md" disabled={isPending} onClick={() => {
          mutate(user, {
            onSuccess: (data) => {
              alert("Signup successfull.")
              setToken(data.token);
              return redirect({ to: "/dashboard" })
            },
            onError: (error) => {
              console.error(error);
              alert(error.message);
            }
          });
        }}>{isPending ? "Processing" : "Signup"}</button>
      </div>
    </div>
  )
}
