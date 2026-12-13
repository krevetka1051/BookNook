import type { ComponentPropsWithoutRef } from 'react'
import { Link, useInRouterContext } from 'react-router'

export function DestinationLink({ href, ...props }: ComponentPropsWithoutRef<'a'> & { href: string }) {
  const inRouter = useInRouterContext()
  return inRouter && /^\/(?!\/)/.test(href)
    ? <Link to={href} {...props} />
    : <a href={href} {...props} />
}
