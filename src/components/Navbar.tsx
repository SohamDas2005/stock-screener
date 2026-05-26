export default function Navbar() {
  return (
    <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950 text-white">
      <h1 className="text-2xl font-bold">
        Real-Time Stock Screener
      </h1>

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 rounded-lg">
          Dashboard
        </button>

        <button className="px-4 py-2 bg-zinc-800 rounded-lg">
          Watchlist
        </button>
      </div>
    </div>
  )
}