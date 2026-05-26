'use client'

import { useEffect } from 'react'
import { useStockStore } from '@/store/stockStore'

export const useWebSocketSimulation = () => {
  const updatePrices = useStockStore(
    (state) => state.updatePrices
  )

  useEffect(() => {
    const interval = setInterval(() => {
      updatePrices()
    }, 1000)

    return () => clearInterval(interval)
  }, [updatePrices])
}