"use client";

import { api } from "~/trpc/react";
import { useEffect, useState } from "react";
import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import type { ColumnDef, CellContext } from "@tanstack/react-table";
import { flexRender } from "@tanstack/react-table";


interface PageProps {
  params: { userId: string };
}

export default function DashboardUserPage({ params }: PageProps) {
  const { userId } = params;
  const [arr, setArr] = useState([]);
  const { data, isLoading, isError: isUserError } = api.user.getUsersTables.useQuery({ userId });
  const { mutateAsync } = api.table.addTable.useMutation();

  useEffect(() => {
    async function addTable() {
      await mutateAsync({ authorId: userId });
    }

    if (!isLoading && !isUserError && data?.length === 0) {
      addTable();
    }
  }, [data, isLoading, isUserError, userId, mutateAsync]);

  type RowType = {
    [key: string]: string
  };

  const columns: ColumnDef<RowType>[] = [
    {
      accessorKey: "name",
      header: "A Name",
      cell: (props: CellContext<RowType, string>) => <p>{props.getValue()}</p>,
    },
    {
      accessorKey: "notes",
      header: "Notes",
      cell: (props: CellContext<RowType, string>) => <p>{props.getValue()}</p>,
    },
    {
      accessorKey: "assignee",
      header: "Assignee",
      cell: (props: CellContext<RowType, string>) => <p>{props.getValue()}</p>,
    },
    {
      accessorKey: "attachments",
      header: "Attachments",
      cell: (props: CellContext<RowType, string>) => <p>{props.getValue()}</p>,
    },
    {
      accessorKey: "attachmentSummary",
      header: "Attachment Summary",
      cell: (props: CellContext<RowType, string>) => <p>{props.getValue()}</p>,
    },
  ];

  const rows = (data?.[0]?.rows as unknown as RowType[]) || [];
  
  const table = useReactTable({
    data: rows, 
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  if (isLoading) return <div>loading tables...</div>;
  if (isUserError) return <div>Failed to load tables</div>;

  return (
    <div>
      <span>User ID: {userId}</span>

      {/* Render the table */}
      <table className="border-collapse border border-gray-300 mt-4">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="border border-gray-300 px-2 py-1"
                >
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border border-gray-300 px-2 py-1">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
