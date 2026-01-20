import { createHTTPServer } from '@trpc/server/adapters/standalone';
import cors from "cors";
import jwt from "jsonwebtoken";
import { connectDb, Todo, User } from "./db/db";
import { todoRouter } from './router/todo';
import { userRouter } from './router/user';
import { router } from './trpc';

export const JWT_SECRET = "ksjfdkj";

const appRouter = router({
    todo: todoRouter,
    user: userRouter
})

const server = createHTTPServer({
    router: appRouter,
    middleware: cors(),
    createContext({ req }) {
        const authHeader = req.headers["authorization"];
        const token = authHeader?.split(" ")[1] || "";

        if (authHeader) {
            return new Promise<{ db: { Todo: typeof Todo, User: typeof User }, userId?: string }>((resolve) => {
                jwt.verify(token, JWT_SECRET, (err, user) => {
                    if (user) {
                        // @ts-ignore
                        resolve({ userId: user.userId as String, db: { Todo, User } })
                    } else {
                        resolve({ db: { Todo, User } })
                    }
                })
            })
        }

        return {
            db: { User, Todo }
        }
    }
})

connectDb().then(() => {
    server.listen(3000, () => {
        console.log("TRPC SERVER IN RUNNING");
    });
})

export type AppRouter = typeof appRouter;