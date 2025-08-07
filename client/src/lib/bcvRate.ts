// BCV Rate utility for Venezuelan currency conversion
const BCV_RATE = 128; // 1 USD = 128 VES (approximate rate from search)

export function useBCVRate() {
  const formatPrice = (usdAmount: number) => {
    const vesAmount = usdAmount * BCV_RATE;
    return {
      usd: usdAmount,
      ves: vesAmount,
      formatted: `${vesAmount.toLocaleString('es-VE')} VES`,
      formattedWithUsd: `${vesAmount.toLocaleString('es-VE')} VES ($${usdAmount} USD)`
    };
  };

  return { formatPrice, BCV_RATE };
}