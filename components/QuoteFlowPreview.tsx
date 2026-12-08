import Image from 'next/image'

type Preview = { file: string; alt: string; phone?: boolean }

const previews = {
  card: { file: 'card', alt: 'Quote Details step inside the MyCarrier app, ready for an origin, a destination, and the freight to ship' },
  quoteDetails: { file: 'quote-details', alt: 'Quote Details step with origin, destination, and a handling unit table' },
  compareRates: { file: 'compare-rates', alt: 'Compare Rates step with one rate opened to show its price breakdown' },
  confirm: { file: 'confirm', alt: 'Confirm and Schedule Pickup step with the shipment form on the left and a pinned summary on the right' },
  confirmation: { file: 'confirmation', alt: 'Shipment Scheduled confirmation with the bill of lading and next actions' },
  mobileRates: { file: 'mobile-rates', alt: 'Compare Rates on a phone: delivery dates scroll sideways above a list of carrier rates grouped by service level', phone: true },
  mobileSummary: { file: 'mobile-summary', alt: 'Quote Details on a phone: route, dates, freight facts, insurance, and the price breakdown on their own screen', phone: true },
  mobileConfirm: { file: 'mobile-confirm', alt: 'Confirm step on a phone: reference fields and shipper details stacked, with the total and Schedule Pickup fixed at the bottom', phone: true },
  duplicate: { file: 'duplicate', alt: 'Quote Details with two handling units, and the labelled Duplicate button showing its tooltip, Duplicate Handling Unit' },
  rateSelected: { file: 'rate-selected', alt: 'Compare Rates with one rate selected in the grid and the summary on the right filled in with the route, dates, and total' },
  rateList: { file: 'rate-list', alt: 'Compare Rates in list view, with rates as rows grouped by delivery date beside the same summary' },
  bookedDocuments: { file: 'booked-documents', alt: 'Shipment Scheduled page scrolled to the document buttons, the bill of lading preview, the insurance offer, and the fulfillment guide' },
} satisfies Record<string, Preview>

export default function QuoteFlowPreview({ sizes = '(max-width: 639px) calc(100vw - 48px), 540px', priority = false, variant = 'card', theme }: { sizes?: string; priority?: boolean; variant?: keyof typeof previews; theme?: 'light' | 'dark' }) {
  const preview: Preview = previews[variant]
  const [width, height] = preview.phone ? [1170, 2532] : [2400, 1680]
  return <div className="quote-preview" data-phone={preview.phone || undefined} data-force={theme}>
    {(theme ? [theme] : (['light', 'dark'] as const)).map(theme => <Image key={theme} className={`quote-${theme}`} src={`/work/quote-flow/${preview.file}-${theme}.png`} width={width} height={height} alt={preview.alt} sizes={sizes} unoptimized priority={priority} />)}
  </div>
}
