import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { PERKS, STROKES } from './icons'
import { getImageProps } from './shims/image'
import { storePath } from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// O link do lojista vem escrito como os da vitrine oficial; toRoute e storePath o levam às rotas desta loja.
export const route = (link: string | null | undefined, storeUrl: string) => storePath(toRoute(link || '/', storeUrl))

export const lines = (text: string | null | undefined) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

type FrameProps = { className: string; settings: Settings; style?: CSSProperties; label?: string; children: ReactNode }

export function Frame({ className, settings, style, label, children }: FrameProps) {
  return (
    <section className={className} data-scheme={settings.scheme && settings.scheme !== 'base' ? settings.scheme : undefined} data-space={settings.spacing ?? undefined} style={style} aria-label={label}>
      {children}
    </section>
  )
}

export function Title({ text, outline = false, as: Tag = 'h2', className = 'title' }: { text: string | null | undefined; outline?: boolean; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  const rows = lines(text)
  if (!rows.length) return null

  return (
    <Tag className={className}>
      {rows.map((row, index) => (
        <span key={index} className={outline && rows.length > 1 && index === rows.length - 1 ? 'outline' : undefined}>
          {row}
        </span>
      ))}
    </Tag>
  )
}

type HeadProps = { eyebrow?: string | null; title?: string | null; text?: string | null; link?: { label: string; href: string } | null; align?: string; outline?: boolean }

export function Head({ eyebrow, title, text, link, align = 'left', outline }: HeadProps) {
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="head" data-align={align}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Title text={title} outline={outline} />
        {text && <p className="lead">{text}</p>}
      </div>
      {link && (
        <a className="more" href={link.href}>
          {link.label}
          <Arrow />
        </a>
      )}
    </header>
  )
}

export function Cta({ label, link, storeUrl, ghost = false }: { label?: string | null; link?: string | null; storeUrl: string; ghost?: boolean }) {
  if (!label) return null
  return (
    <a href={route(link, storeUrl)} className={ghost ? 'button button-ghost' : 'button'}>
      {label}
    </a>
  )
}

export const Arrow = () => (
  <svg className="arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export function Icon({ name, className = 'glyph' }: { name: string | null | undefined; className?: string }) {
  const stroke = name ? STROKES[name] : undefined
  if (stroke)
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {stroke.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    )
  const shape = name ? PERKS[name] : undefined
  if (!shape) return null
  return (
    <svg className={className} viewBox={shape.viewBox} fill="currentColor" aria-hidden="true">
      {shape.paths.map(({ d, evenodd }) => (
        <path key={d} d={d} fillRule={evenodd ? 'evenodd' : undefined} clipRule={evenodd ? 'evenodd' : undefined} />
      ))}
    </svg>
  )
}

const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string; linked?: boolean; alt?: string }

export function Art({ banner, storeUrl, sizes, priority = false, className, linked = true, alt = banner.name }: ArtProps) {
  const common = { alt, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', { width: 800, height: 1000 }) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return linked && banner.link ? (
    <a href={route(banner.link, storeUrl)} className="art-link">
      {picture}
    </a>
  ) : (
    picture
  )
}
