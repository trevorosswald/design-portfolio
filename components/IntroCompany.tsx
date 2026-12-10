import MyCarrierLogo from './icons/MyCarrierLogo'

const companies = {
  MyCarrier: { href: 'https://go.mycarrier.io/' },
  Experian: { href: 'https://www.experian.com/healthcare/index' },
  Bushel: { href: 'https://bushelpowered.com/' },
}

export default function IntroCompany({ name }: { name: keyof typeof companies }) {
  const { href } = companies[name]
  if (name !== 'MyCarrier') {
    return <a href={href} target="_blank" rel="noopener noreferrer">{name}</a>
  }
  return (
    <a className="intro-company" href={href} target="_blank" rel="noopener noreferrer">
      <span className="intro-company-icon" data-company={name} aria-hidden="true"><MyCarrierLogo size={14} /></span>
      <span className="intro-company-name">{name}</span>
    </a>
  )
}
