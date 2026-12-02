import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | URL; prefetch?: boolean | null; replace?: boolean; scroll?: boolean }

// ponytail: o pacote escreve as rotas no formato próprio (/produto/…, /categoria/…); aqui viram as da loja (`/slug/p`,
// `/slug/l`), até ele usar as rotas do núcleo.
export const storePath = (href: string) =>
  href
    .replace(/^\/produto\/([^/?#]+)/, '/$1/p')
    .replace(/^\/colecao\/([^/?#]+)/, '/$1/l')
    .replace(/^\/promocao\//, '/promocoes/')
    .replace(/^\/categoria\//, '/')

export default function Link({ href, prefetch, replace, scroll, ...rest }: Props) {
  return <a href={storePath(String(href))} {...rest} />
}
