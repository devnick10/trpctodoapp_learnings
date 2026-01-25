import { TRPCError } from "@trpc/server";
import { compare, hash } from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "..";
import { isLoggedIn } from "../middlewares/isLoggedIn";
import { signinSchema, signupSchema } from "../schema";
import { publicProcedure, router } from "../trpc";

export const userRouter = router({
    signup: publicProcedure
        .input(signupSchema)
        .mutation(async (opts) => {
            const { email, password } = opts.input;
            const { ctx } = opts;

            const isUserExist = await ctx.db.User.findOne({ email });
            if (isUserExist) {
                throw new TRPCError({ code: "BAD_REQUEST" });
            }

            const hashPassword = await hash(password, 10);
            const user = await ctx.db.User.create({
                email,
                password: hashPassword
            });

            const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "1hr" });

            return {
                token
            }
        }),
    signin: publicProcedure
        .input(signinSchema)
        .mutation(async (opts) => {
            const { email, password } = opts.input;
            const { ctx } = opts;

            const isUserExist = await ctx.db.User.findOne({ email });
            if (!isUserExist) {
                throw new TRPCError({ code: "UNAUTHORIZED" });
            }

            const isPasswordCorrect = await compare(password, isUserExist.password)
            if (!isPasswordCorrect) {
                throw new TRPCError({ code: "UNAUTHORIZED" });
            }

            const token = jwt.sign({ userId: isUserExist.id }, JWT_SECRET, { expiresIn: "1hr" });

            return {
                token
            }
        }),
    me: publicProcedure
        .use(isLoggedIn)
        .query(async (opts) => {
            if (!opts.ctx.user) {
                throw new TRPCError({ code: "UNAUTHORIZED" });
            }
            return {
                id: opts.ctx.user.id,
                email: opts.ctx.user.email,
            };
        })
});
