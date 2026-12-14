import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { RailControls } from '../../src/rail'
import { Arrow, Frame, Head, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

const EXAMPLES = ['Corrida', 'Treino', 'Acessórios', 'Outlet'].map((name, index) => ({ id: -index - 1, name, href: '/', cover: null }))

function tiles(store: Store, items: { category: CategoryValue | null; image: { url: string } | null }[]) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  return items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ id: category.id, name: category.name, href: `/${category.slug}`, cover: cover ? https(cover) : null }]
  })
}

export default function Categories({ settings, store, preview }: Props) {
  const found = tiles(store, settings.items)
  const categories = found.length || !preview ? found : EXAMPLES
  if (!categories.length) return null
  const rail = settings.layout === 'rail'
  const columns = settings.columns ?? 4
  const style = { '--columns': columns, '--shape': settings.shape ?? '3 / 4' } as CSSProperties

  return (
    <Frame className="categories" settings={settings} style={style}>
      <div className="wrap" data-rail={rail || undefined}>
        <div className="head-row">
          <Head eyebrow={settings.eyebrow} title={settings.title} />
          {rail && <RailControls />}
        </div>
        <ul className={rail ? 'tiles rail-track' : 'tiles'} data-track={rail || undefined} data-style={settings.style ?? 'tiles'}>
          {categories.map((category, index) => (
            <li key={category.id} className="tile">
              <a href={category.href}>
                <span className="tile-media">{category.cover && <Image src={category.cover} alt="" fill sizes={`(min-width: 900px) ${Math.round(100 / columns)}vw, 50vw`} />}</span>
                <span className="tile-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="tile-name">
                  {category.name}
                  <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}
