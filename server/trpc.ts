import { initTRPC } from '@trpc/server';
import type { ITodo, IUser } from "./db/db"
import type { Model } from 'mongoose';

type Contex = { db: { Todo: typeof Model<ITodo>, User: typeof Model<IUser> }, userId?: string }

const t = initTRPC.context<Contex>().create();

export const router = t.router;
export const publicProcedure = t.procedure;
export const middleware = t.middleware;