'use client'

import {
  createChart,
  CandlestickSeries,
} from 'lightweight-charts'

import { useEffect, useRef } from 'react'

export default function Chart() {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current) return

    const chart = createChart(chartRef.current, {
      width: 500,
      height: 400,
      layout: {
        background: {
          color: '#09090b',
        },
        textColor: '#ffffff',
      },
    })

    const candleSeries = chart.addSeries(
      CandlestickSeries
    )

    candleSeries.setData([
      {
        time: '2025-01-01',
        open: 100,
        high: 120,
        low: 90,
        close: 110,
      },
      {
        time: '2025-01-02',
        open: 110,
        high: 130,
        low: 100,
        close: 125,
      },
      {
        time: '2025-01-03',
        open: 125,
        high: 140,
        low: 115,
        close: 130,
      },
    ])

    return () => chart.remove()
  }, [])

  return <div ref={chartRef} />
}