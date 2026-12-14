import type { Banner } from '@useyampi/store-components/lib/home'
import { EXAMPLE_IMAGE, Frame, Head, Hint, type Props } from '../../src/shared'
import { VideoFrame } from '../../src/video'

export default function VideoSection({ settings, preview }: Props) {
  const cover = (settings.banners as Banner[])[0] ?? null
  const split = settings.layout === 'split'
  const frame = settings.url ? (
    <VideoFrame url={settings.url} title={settings.title} cover={cover} sizes={split ? '(min-width: 900px) 60vw, 100vw' : '100vw'} />
  ) : (
    <div className="video-example">
      <img src={EXAMPLE_IMAGE} alt="" />
    </div>
  )
  if (!settings.url && !preview) return null

  return (
    <Frame className="video-section" settings={settings}>
      <div className="wrap" data-layout={split ? 'split' : 'wide'}>
        <Head eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
        {frame}
        {!settings.url && <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>}
      </div>
    </Frame>
  )
}
