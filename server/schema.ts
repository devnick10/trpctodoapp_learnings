import z from "zod";

const signupSchema = z.object({
    email:z.string().min(2).max(24),
    password:z.string().min(4).max(30)
})

const signinSchema = z.object({
    email:z.string().min(2).max(24),
    password:z.string().min(4).max(30)
})

const createTodoSchema = z.object({
    title:z.string().min(4).max(30)
})

const deleteTodoSchema = z.object({
    id:z.string()
})

export {
    signinSchema,
    signupSchema,
    createTodoSchema,
    deleteTodoSchema,
}