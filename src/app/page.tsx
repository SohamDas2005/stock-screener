'use client'

import Navbar from '@/components/Navbar'
import Filters from '@/components/Filters'
import StockTable from '@/components/StockTable'
import Chart from '@/components/Chart'

import { useWebSocketSimulation } from '@/hooks/useWebSocket'

export default function HomePage() {
  useWebSocketSimulation()

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      <div className="grid grid-cols-12 gap-4 p-4">
        <div className="col-span-8 border border-zinc-800 rounded-xl overflow-hidden">
          <Filters />
          <StockTable />
        </div>

        <div className="col-span-4 border border-zinc-800 rounded-xl p-4">
          <h2 className="text-xl font-bold mb-4">
            Live Chart
          </h2>

          <Chart />
        </div>
      </div>
    </main>
  )
}