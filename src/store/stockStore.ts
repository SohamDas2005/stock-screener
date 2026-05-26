'use client'

import { create } from 'zustand'
import { Stock } from '@/types/stock'
import { generateStocks } from '@/data/mockStocks'

interface StockStore {
  stocks: Stock[]
  filteredStocks: Stock[]
  search: string

  setSearch: (value: string) => void
  updatePrices: () => void
}

const initialStocks = generateStocks()

export const useStockStore = create<StockStore>((set) => ({
  stocks: initialStocks,
  filteredStocks: initialStocks,
  search: '',

  setSearch: (value) =>
    set((state) => ({
      search: value,
      filteredStocks: state.stocks.filter((stock) =>
        stock.company.toLowerCase().includes(value.toLowerCase())
      ),
    })),

  updatePrices: () =>
    set((state) => ({
      stocks: state.stocks.map((stock) => ({
        ...stock,
        price: Number(
          (stock.price + (Math.random() * 10 - 5)).toFixed(2)
        ),
      })),
    })),
}))