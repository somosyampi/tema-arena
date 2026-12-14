import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Cta, Frame, Title, type Props, type Settings } from '../../src/shared'
import { VideoFrame } from '../../src/video'

const oneLine = (text: string | null) => (text ?? '').replace(/\s*\n\s*/g, ' ').trim()

export default function Challenge({ settings, store }: Props) {
  const cover = (settings.banners as Banner[])[0] ?? null
  const stats = (settings.stats as Settings[]).filter((stat) => stat.value)
  const video = <VideoFrame url={settings.url} title={oneLine(settings.title)} cover={cover} sizes="(min-width: 900px) 50vw, 100vw" />

  return (
    <Frame className="challenge" settings={settings}>
      <div className="wrap challenge-grid" data-flip={settings.flip || undefined}>
        <div className="challenge-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} outline={settings.outline} className="challenge-title" />
          {settings.text && <p className="lead">{settings.text}</p>}
          {stats.length > 0 && (
            <dl className="stats">
              {stats.map((stat, index) => (
                <div key={index}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <Cta label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
        </div>
        <div className="challenge-media">
          {settings.url ? video : cover ? <Art banner={cover} storeUrl={store.base_url} sizes="(min-width: 900px) 50vw, 100vw" linked={false} alt="" /> : <span className="challenge-graphic" aria-hidden="true" />}
        </div>
      </div>
    </Frame>
  )
}

