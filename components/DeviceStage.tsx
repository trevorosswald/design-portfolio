import type { ReactNode } from 'react'

/** A slim screen bezel around a product image. */
export function Device({ phone = false, children }: { phone?: boolean; children: ReactNode }) {
  return <div className={phone ? 'device device-phone' : 'device'}>{children}</div>
}

/** A product screen presented on a soft backdrop. */
export default function DeviceStage({ children }: { children: ReactNode }) {
  return <figure className="case-wide-preview device-stage"><Device>{children}</Device></figure>
}
