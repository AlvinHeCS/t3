import { z } from "zod";
import { boolean } from "zod/v4";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";

export const userRouter = createTRPCRouter({
    getUsersTables: protectedProcedure
        .input(z.object({ userId: z.string()}))
        .query(({ctx, input}) => {
            return ctx.db.table.findMany({
                where: {authorId: input.userId},
            })
        })
})
