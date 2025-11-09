import { api, HydrateClient } from "~/trpc/server";
import { Login } from "~/app/_components/login";
export default async function Home() {

  return (
    <HydrateClient>
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
        <div style={{display: "flex", flexDirection: "column", gap: "20px", alignItems: "center", justifyContent: "center"}}>
              <span style={{fontSize: "40px"}}>Table Air</span>
              <span style={{fontSize: "20px"}}>The best spreadsheet application!</span>
              <Login />
          </div>
      </main>
    </HydrateClient>
  );
}
