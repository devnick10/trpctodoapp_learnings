import { redirect } from "@tanstack/react-router";
import { useState, type ChangeEvent } from "react";
import { setToken } from "../lib/authToken";
import { trpc } from "../trpc";

export const Signin: React.FC = () => {
  const { mutate, isPending } = trpc.user.signin.useMutation()
  const [user, setUser] = useState<{ email: string, password: string }>({ email: "", password: "" })

  function signinHandler() {
    mutate(user, {
      onSuccess: (data) => {
        setToken(data.token)
        alert("Signin successfull")
        return redirect({ to: "/dashboard" })
      },
      onError: (err) => {
        console.error(err.message);
        alert("Signin Failed");
      }
    })
  }

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className={"flex w-full max-w-sm mx-auto flex-col items-center bg-neutral-200 gap-2 p-6 rounded-md "}>
        <h1 className="text-2xl">Signin</h1>
        <label>Email</label>
        <input
          placeholder="Email"
          type="text"
          required
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setUser((prev) => ({ ...prev, email: e.target.value }))
          }}
        />
        <label>Password</label>
        <input
          placeholder="Password"
          type="text"
          required
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setUser((prev) => ({ ...prev, password: e.target.value }))
          }}
        />
        <button className="px-4 py-2 bg-neutral-400 rounded-md" disabled={isPending} onClick={signinHandler}>
          {isPending ? "Processing" : "Signin"}
        </button>
      </div>

    </div>)
}
