import { z } from "zod";
import { boolean } from "zod/v4";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";


export const tableRouter = createTRPCRouter({
    addTable: protectedProcedure
        .input(z.object({authorId: z.string()}))
        .mutation(({ctx, input}) => {
            return ctx.db.table.create({
                data: {
                    rows: [
                        { "A Name": "Another Row", "Notes": "", "Assignee": "Someone", "Attachments": "", "Attachment Summary": "" },
                    ],
                    authorId: input.authorId,
                }
            })
        }
    ),
});