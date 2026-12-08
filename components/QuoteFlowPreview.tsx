import Image from 'next/image'

const previews = {
  card: { file: 'card', alt: 'Quote Details step inside the MyCarrier app, ready for an origin, a destination, and the freight to ship' },
  quoteDetails: { file: 'quote-details', alt: 'Quote Details step with origin, destination, and a handling unit table' },
  compareRates: { file: 'compare-rates', alt: 'Compare Rates step with one rate opened to show its price breakdown' },
  confirm: { file: 'confirm', alt: 'Confirm and Schedule Pickup step with the shipment form on the left and a pinned summary on the right' },
  confirmation: { file: 'confirmation', alt: 'Shipment Scheduled confirmation with the bill of lading and next actions' },
}

export default function QuoteFlowPreview({ sizes = '(max-width: 639px) calc(100vw - 48px), 540px', priority = false, variant = 'card' }: { sizes?: string; priority?: boolean; variant?: keyof typeof previews }) {
  const preview = previews[variant]
  return <div className="quote-preview">
    {(['light', 'dark'] as const).map(theme => <Image key={theme} className={`quote-${theme}`} src={`/work/quote-flow/${preview.file}-${theme}.png`} width={2400} height={1680} alt={preview.alt} sizes={sizes} unoptimized priority={priority} />)}
  </div>
}
