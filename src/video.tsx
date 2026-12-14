import type { Banner } from '@useyampi/store-components/lib/home'
import { youtubeId } from '@useyampi/store-components/lib/format'
import Image from './shims/image'

type Props = { url: string | null | undefined; title?: string | null; cover?: Banner | null; sizes: string }

export function VideoFrame({ url, title, cover, sizes }: Props) {
  const id = youtubeId(url ?? '')
  if (!id) return null

  return (
    // O player do YouTube, com os scripts dele, só é pedido quando o visitante abre o <details>.
    <details className="video">
      <summary aria-label={title ? `Assistir ao vídeo: ${title}` : 'Assistir ao vídeo'}>
        {cover ? (
          <Image className="video-poster" src={cover.image_url} alt="" fill sizes={sizes} />
        ) : (
          <img className="video-poster" src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" decoding="async" />
        )}
        <span className="video-play" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
        </span>
      </summary>
      <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title || 'Vídeo'} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
    </details>
  )
}
