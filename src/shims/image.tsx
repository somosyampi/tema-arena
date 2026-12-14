import { IMAGE_HOSTS } from '@useyampi/storefront-core/theme'
import type { ImgHTMLAttributes } from 'react'
import { preload } from 'react-dom'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src: string; fill?: boolean; priority?: boolean; quality?: number; unoptimized?: boolean; placeholder?: string }

const WIDTHS = [96, 256, 384, 640, 828, 1200, 1920]
const FILL = { position: 'absolute', height: '100%', width: '100%', inset: 0, color: 'transparent' } as const
// O redimensionador da plataforma só aceita as fotos da Yampi: as outras, como a capa do YouTube, vão como estão.
const fromYampi = (src: string) => IMAGE_HOSTS.some((host) => src.startsWith(`https://${host}/`))

const resized = (src: string, width: number) => `/_yampi/img?url=${encodeURIComponent(src)}&w=${width}`

// Sem `sizes`, o navegador lê os descritores `w` do srcset como se a imagem ocupasse a tela inteira.
const sizesOf = (sizes: string | undefined, width: Props['width'], fill?: boolean) => sizes ?? (!fill && Number(width) > 0 ? `${Number(width)}px` : undefined)

function sources(src: string, sizes?: string) {
  if (!fromYampi(src)) return { srcSet: undefined, src, sizes: undefined }
  const fractions = [...(sizes ?? '').matchAll(/(\d+)vw/g)].map((match) => Number(match[1]) / 100)
  const widths = fractions.length ? WIDTHS.filter((width) => width >= 640 * Math.min(...fractions)) : WIDTHS
  return { srcSet: widths.map((width) => `${resized(src, width)} ${width}w`).join(', '), src: resized(src, widths[widths.length - 1]), sizes }
}

export function getImageProps({ src, sizes, fill, priority, quality, unoptimized, placeholder, ...rest }: Props) {
  return { props: { decoding: 'async' as const, ...sources(src, sizesOf(sizes, rest.width, fill)), ...rest } }
}

// Como no next/image, a foto sem prioridade espera chegar perto da tela.
export default function Image({ src, sizes, fill, priority, quality, unoptimized, placeholder, style, loading = priority ? 'eager' : 'lazy', fetchPriority, ...rest }: Props) {
  const image = sources(src, sizesOf(sizes, rest.width, fill))
  if (loading === 'eager' && image.srcSet) preload(image.src, { as: 'image', imageSrcSet: image.srcSet, imageSizes: image.sizes, fetchPriority })

  return <img decoding="async" loading={loading} fetchPriority={fetchPriority} sizes={image.sizes} srcSet={image.srcSet} src={image.src} style={fill ? { ...FILL, ...style } : style} {...rest} />
}
