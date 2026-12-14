import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Frame, Head, Icon, type Props, type Settings } from '../../src/shared'

function Spec({ item }: { item: Settings }) {
  return (
    <li className="spec">
      <Icon name={item.icon} className="spec-icon" />
      {item.value && <p className="spec-value">{item.value}</p>}
      <h3 className="spec-title">{item.title}</h3>
      {item.text && <p className="spec-text">{item.text}</p>}
    </li>
  )
}

export default function Tech({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title)
  const banner = (settings.banners as Banner[])[0]
  const media = settings.layout !== 'grid'
  const half = Math.ceil(items.length / 2)

  return (
    <Frame className="tech" settings={settings}>
      <div className="wrap">
        <Head eyebrow={settings.eyebrow} title={settings.title} text={settings.text} align="center" />
        {media ? (
          <div className="tech-grid">
            <ul className="specs">
              {items.slice(0, half).map((item, index) => (
                <Spec key={index} item={item} />
              ))}
            </ul>
            <div className="tech-media">
              {banner ? <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 36vw, 100vw" linked={false} alt="" /> : <span className="tech-graphic" aria-hidden="true" />}
            </div>
            <ul className="specs">
              {items.slice(half).map((item, index) => (
                <Spec key={index} item={item} />
              ))}
            </ul>
          </div>
        ) : (
          <ul className="specs specs-grid">
            {items.map((item, index) => (
              <Spec key={index} item={item} />
            ))}
          </ul>
        )}
      </div>
    </Frame>
  )
}
