export const calculateSMA = (
  prices: number[],
  period: number
) => {
  const result = []

  for (let i = period - 1; i < prices.length; i++) {
    const slice = prices.slice(
      i - period + 1,
      i + 1
    )

    const avg =
      slice.reduce((a, b) => a + b, 0) / period

    result.push(avg)
  }

  return result
}