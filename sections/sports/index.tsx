import type { ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Arrow, Frame, Head, Icon, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export default function Sports({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.name)
  if (!items.length) return null
  const photos = settings.layout === 'photos'

  return (
    <Frame className="sports" settings={settings}>
      <div className="wrap">
        <Head eyebrow={settings.eyebrow} title={settings.title} />
        <ul className="sport-list" data-layout={photos ? 'photos' : 'icons'} style={{ '--count': items.length } as CSSProperties}>
          {items.map((item, index) => {
            const image = item.image as ImageValue | null
            return (
              <li key={index} className="sport">
                <a href={route(item.link, store.base_url)}>
                  {photos && image && <Image className="sport-photo" src={image.url} alt="" fill sizes="(min-width: 900px) 16vw, 45vw" />}
                  <Icon name={item.icon} className="sport-icon" />
                  <span className="sport-name">{item.name}</span>
                  <Arrow />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Frame>
  )
}
