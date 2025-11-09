// "use client"
// import { api } from "~/trpc/react";
// import "./table.css";
// import { useRouter } from "next/navigation";


// export function AddTable() {
//     const router = useRouter();
//     const mutation = api.table.addTable.useMutation();
//     const createTable = async () => {
//         const table = await mutation.mutateAsync();
//         if (!table) {
//             throw new Error("error creating table");
//         }
//         // navigate to new page
//         router.push(`/dashboard/${table.id}`);
//     }

//     return (
//         <div style={{display: "flex", flexDirection: "column", gap: "20px", alignItems: "center", justifyContent: "center"}}>
//             <span style={{fontSize: "40px"}}>Table Air</span>
//             <span style={{fontSize: "20px"}}>The best spreadsheet application!</span>
//             <button onClick={createTable} className="beautiful-button">Get started</button>
//         </div>
//     )
// }

