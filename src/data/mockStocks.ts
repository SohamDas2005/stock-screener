import { Stock } from '@/types/stock'

const sectors = [
  'Technology',
  'Banking',
  'Healthcare',
  'Energy',
  'Retail',
]

export const generateStocks = (): Stock[] => {
  const stocks: Stock[] = []

  for (let i = 1; i <= 5000; i++) {
    stocks.push({
      symbol: `STK${i}`,
      company: `Company ${i}`,
      sector: sectors[i % sectors.length],
      price: Number((Math.random() * 1000).toFixed(2)),
      change: Number((Math.random() * 10 - 5).toFixed(2)),
      volume: Math.floor(Math.random() * 1000000),
      pe: Number((Math.random() * 50).toFixed(2)),
      marketCap: Math.floor(Math.random() * 1000000000),
    })
  }

  return stocks
}