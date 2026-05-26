'use client'

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'

import { useVirtualizer } from '@tanstack/react-virtual'

import { useRef } from 'react'

import { Stock } from '@/types/stock'
import { useStockStore } from '@/store/stockStore'

const columns: ColumnDef<Stock>[] = [
  {
    accessorKey: 'symbol',
    header: 'Symbol',
  },
  {
    accessorKey: 'company',
    header: 'Company',
  },
  {
    accessorKey: 'sector',
    header: 'Sector',
  },
  {
    accessorKey: 'price',
    header: 'Price',
  },
  {
    accessorKey: 'change',
    header: 'Change',
    cell: ({ row }) => {
      const value = row.original.change

      return (
        <span
          className={
            value >= 0
              ? 'text-green-500'
              : 'text-red-500'
          }
        >
          {value}
        </span>
      )
    },
  },
  {
    accessorKey: 'volume',
    header: 'Volume',
  },
]

export default function StockTable() {
  const stocks = useStockStore(
    (state) => state.filteredStocks
  )

  const table = useReactTable({
    data: stocks,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const parentRef = useRef<HTMLDivElement>(null)

  const rows = table.getRowModel().rows

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 60,
    overscan: 10,
  })

  return (
    <div
      ref={parentRef}
      className="h-[700px] overflow-auto"
    >
      <table className="w-full border-collapse table-fixed">
        <thead className="sticky top-0 bg-zinc-900 z-20">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="p-4 text-left border-b border-zinc-800 text-white font-semibold"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {rowVirtualizer
            .getVirtualItems()
            .map((virtualRow) => {
              const row = rows[virtualRow.index]

              return (
                <tr
                  key={row.id}
                  className="border-b border-zinc-800 hover:bg-zinc-900 transition"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="p-4 text-white"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              )
            })}
        </tbody>
      </table>
    </div>
  )
}