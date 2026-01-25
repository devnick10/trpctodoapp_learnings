import { useState, type ChangeEvent } from "react"
import { dashboard } from "../routes/dashboard-route"
import { trpc } from "../trpc"
import { getQueryKey } from "@trpc/react-query"
export const Dashboard: React.FC = () => {
  const { user ,queryClient} = dashboard.useRouteContext()
  const { mutate, isPending } = trpc.todo.createTodo.useMutation()
  const [todo, setTodo] = useState<{ title: string }>({ title: "" })
  const response = trpc.todo.getTodos.useQuery()
  return (
    <div className="w-full h-screen">
      <h1 className="text-center text-2xl">Welcome to dashboard {user.email}</h1>
      <div className="flex items-center justify-center w-full max-w-xl mx-auto gap-4 bg-neutral-200 ">
        <label id="title">Title</label>
        <input
          className={"bg-neutral-300 text-neutral-800"}
          placeholder="title"
          type="text"
          required
          id="title"
          value={todo.title}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setTodo({ title: e.target.value })
          }}
        />
        <button className="px-4 py-2 bg-neutral-400 rounded-md" disabled={isPending} onClick={function submit() {
          if (!todo.title) return alert("Title Required")
          mutate(todo, {
            onSuccess: (data) => {
              alert(data.message)
              queryClient.invalidateQueries({queryKey:getQueryKey(trpc.todo.getTodos)})
            },
            onError: (err) => {
              alert(err.message);
            }
          })
        }
        }>
          {isPending ? "Processing" : "Create"}
        </button>
      </div>
      {/* TODOS */}
      <h1 className="text-center mt-5 font-bold">Todos</h1>
      <div className="bg-neutral-200 w-full max-w-xl mx-auto mt-1">
        {response.isPending && (<div>
            Loading... 
        </div>)}
        {/* TODO: if 0 todos show empty state  */}
         <div>
          {response.data?.todos && response.data.todos.map((todo) => (
            <div key={todo.id}>{todo.title}</div>
          ))}
         </div>
         
      </div>
    </div>
  )
}
