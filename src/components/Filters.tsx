'use client'

import { useStockStore } from '@/store/stockStore'

export default function Filters() {
  const search = useStockStore(
    (state) => state.search
  )

  const setSearch = useStockStore(
    (state) => state.setSearch
  )

  return (
    <div className="p-4 bg-zinc-900 border-b border-zinc-800">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search company..."
        className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
      />
    </div>
  )
}