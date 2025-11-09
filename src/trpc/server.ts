import "server-only";

import { createHydrationHelpers } from "@trpc/react-query/rsc";
import { headers } from "next/headers";
import { cache } from "react";

import { createCaller, type AppRouter } from "~/server/api/root";
import { createTRPCContext } from "~/server/api/trpc";
import { createQueryClient } from "./query-client";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a tRPC call from a React Server Component.
 */
const createContext = cache(async () => {
  const heads = new Headers(await headers());
  heads.set("x-trpc-source", "rsc");

  return createTRPCContext({
    headers: heads,
  });
});

const getQueryClient = cache(createQueryClient);
const caller = createCaller(createContext);

// caller allows you to call any procedure in your appRouter directly without HTTP
// this is becayse it has access to the context which already contains the header information, session and database access
// get Query client returns a query client (server side query cache for hydration)
// the queryClient is temproary and will be turned into json and hydrated into the query client on the client side

// returns two things
// api -> contains all the routes from AppRouter and generates helper methods like preFetch since it takes caller as well you can call these methods without http request
// and HydrateClient uses the getQueryClient and copies the queryclient as JSON and hydrates the frontend queryclient

export const { trpc: api, HydrateClient } = createHydrationHelpers<AppRouter>(
  caller,
  getQueryClient,
);
