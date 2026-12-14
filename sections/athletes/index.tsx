import type { ImageValue } from '@useyampi/storefront-core/model'
import { RailControls } from '../../src/rail'
import { Frame, Head, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

export default function Athletes({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.name)
  if (!items.length) return null
  const rail = settings.layout === 'rail'

  return (
    <Frame className="athletes" settings={settings}>
      <div className="wrap" data-rail={rail || undefined}>
        <div className="head-row">
          <Head eyebrow={settings.eyebrow} title={settings.title} />
          {rail && <RailControls />}
        </div>
        <ul className={rail ? 'athlete-list rail-track' : 'athlete-list'} data-track={rail || undefined}>
          {items.map((item, index) => {
            const image = item.image as ImageValue | null
            const name = (
              <>
                <span className="athlete-role">{item.role}</span>
                <span className="athlete-name">{item.name}</span>
              </>
            )
            return (
              <li key={index} className="athlete">
                <figure>
                  <div className="athlete-media">
                    {image ? (
                      <Image src={image.url} alt={image.alt || item.name} fill sizes="(min-width: 900px) 30vw, 80vw" />
                    ) : (
                      <span className="athlete-initials" aria-hidden="true">
                        {initials(item.name)}
                      </span>
                    )}
                  </div>
                  <figcaption>
                    {item.link ? <a href={route(item.link, store.base_url)}>{name}</a> : name}
                  </figcaption>
                  {item.quote && <blockquote>{item.quote}</blockquote>}
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </Frame>
  )
}
