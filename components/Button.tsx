import type { AnchorHTMLAttributes, ReactNode } from 'react'

const baseStyles = 'flex items-center justify-center gap-[6px] px-[12px] py-[6px] rounded-[8px] font-medium text-sm leading-5 tracking-[-0.084px] transition-colors duration-150'
const focusStyles = 'focus:outline-none focus-visible:border focus-visible:border-purple-7 focus-visible:shadow-[0px_0px_0px_3px_rgba(190,147,228,0.24)]'

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
}

/** A link styled as the portfolio's primary button. */
export function LinkButton({ children, className = '', ...props }: LinkButtonProps) {
  return <a className={`${baseStyles} booking-button ${focusStyles} ${className}`} {...props}>{children}</a>
}
