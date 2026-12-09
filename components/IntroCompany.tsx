import BushelLogo from './icons/BushelLogo'
import ExperianLogo from './icons/ExperianLogo'
import MyCarrierLogo from './icons/MyCarrierLogo'

const companies = {
  MyCarrier: { href: 'https://mycarrier.com/', Logo: MyCarrierLogo },
  Experian: { href: 'https://experianhealth.com/', Logo: ExperianLogo },
  Bushel: { href: 'https://bushelpowered.com/', Logo: BushelLogo },
}

export default function IntroCompany({ name }: { name: keyof typeof companies }) {
  const { href, Logo } = companies[name]
  return (
    <a className="intro-company" href={href} target="_blank" rel="noopener noreferrer">
      <span className="intro-company-icon" data-company={name} aria-hidden="true"><Logo size={14} /></span>
      <span className="intro-company-name">{name}</span>
    </a>
  )
}
