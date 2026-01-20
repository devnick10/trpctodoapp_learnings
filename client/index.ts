import { createTRPCProxyClient, httpBatchLink } from "@trpc/client"
import type { AppRouter } from "../server/index"

const trpc = createTRPCProxyClient<AppRouter>({
    links: [
        httpBatchLink({
            url: "http://localhost:3000",
            async headers(opts) {
                return {
                    Authorization: "Bearer <Token>"
                }
            },

        })
    ]
})

async function main(){
    const signup =  trpc.user.signup.mutate({email:"abcd@gmail.com",password:"123"});
    const todos =  trpc.todo.getTodos.query();
}

main();