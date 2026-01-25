import { TRPCError } from "@trpc/server";
import { isLoggedIn } from "../middlewares/isLoggedIn";
import { createTodoSchema, deleteTodoSchema } from "../schema";
import { publicProcedure, router } from "../trpc";
import { ITodo } from "../db/db";

export const todoRouter = router({
    createTodo: publicProcedure
        .use(isLoggedIn)
        .input(createTodoSchema)
        .mutation(async ({ ctx, input }) => {
            const { title } = input;

            const todo = await ctx.db.Todo.create({
                title,
                userId: ctx.userId
            });

            if (!todo) {
                throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" })
            }

            return { message: "Todo Created." };
        }),
    deleteTodo: publicProcedure
        .use(isLoggedIn)
        .input(deleteTodoSchema)
        .mutation(async ({ ctx, input }) => {
            const { id } = input;
            const deletedTodo = await ctx.db.Todo.findByIdAndDelete(id);
            if (!deletedTodo) {
                throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" })
            }

            return { message: "Todo deleted." };
        }),
    getTodos: publicProcedure
        .use(isLoggedIn)
        .query(async ({ ctx }) => {
            const todos = await ctx.db.Todo.find({ userId: ctx.userId })

            return {
                todos: todos || []
            }
        })
});
