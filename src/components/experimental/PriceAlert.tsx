// EXPERIMENTAL: This component is hidden behind the 'showPriceAlerts' feature flag.
// It renders a price drop badge on ListingCard when enabled.
// To enable: set showPriceAlerts to true in src/lib/features.ts

interface PriceAlertProps {
  originalPrice: number;
  currentPrice: number;
}

export default function PriceAlert({ originalPrice, currentPrice }: PriceAlertProps) {
  const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);

  return (
    <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm z-10">
      Price dropped {discount}%
    </div>
  );
}
