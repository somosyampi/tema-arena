import { Crumbs } from '@useyampi/store-components/crumbs'
import { FILTERS_ID, Filters } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { plural } from '@useyampi/store-components/lib/labels'
import { SORTS, listingHref, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { Cards } from './card'
import { Arrow, type Settings } from './shared'

const ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LIST_SIZES = '(min-width: 1200px) 320px, (min-width: 700px) 30vw, 46vw'

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((other) => `${category.slug}/${other.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function pageNumbers(current: number, pages: number) {
  const shown = [...new Set([1, current - 1, current, current + 1, pages])].filter((page) => page >= 1 && page <= pages).sort((a, b) => a - b)
  return shown.flatMap((page, index) => (index > 0 && page - shown[index - 1] > 1 ? ['…', page] : [page]))
}

type Props = { store: Store; listing: ListingPage; settings: Settings; global: Settings; empty?: string; after?: ReactNode }

export function ListingView({ store, listing, settings, global, empty, after }: Props) {
  const { state, base, extra, facets, products, total, pages } = listing
  const href = (next: ListingState) => listingHref(base, next, extra)
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories !== false ? (parent?.children?.data ?? []) : []
  const filters = global.listing_filters ?? 'drawer'
  const shownFacets =
    filters === 'hidden' ? [] : facets.filter(({ param }) => (global.filter_brands !== false || !param.startsWith('brand')) && (global.filter_categories !== false || !param.startsWith('categor')))
  const open = global.filters_open && global.filters_open !== 'all' ? Number(global.filters_open) : undefined
  const filtering = Object.values(state.filters ?? {}).flat().length
  const sorts = ORDER.filter((sort) => settings[`sort_${sort}`] !== false)
  const current = state.sort_by ? SORTS[state.sort_by] : 'Destaques'
  const trail = found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []

  return (
    <div data-yampi-listing=""
      className="listing"
      data-filters={filters}
      data-align={settings.title_align ?? 'left'}
      style={{ '--columns': settings.columns ?? 4, '--columns-mobile': settings.columns_mobile ?? 2 } as CSSProperties}
    >
      <header className="listing-head">
        <div className="listing-title">
          {settings.show_breadcrumbs !== false && <Crumbs trail={trail} current={listing.title} siteUrl={listing.siteUrl} />}
          <h1>{listing.title}</h1>
          {settings.show_count !== false && <p className="listing-count">{plural('{count} produto', '{count} produtos', total)}</p>}
        </div>
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </a>
            {siblings.map((child) => (
              <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </a>
            ))}
          </nav>
        )}
      </header>

      <div className="listing-bar">
        {shownFacets.length > 0 && (
          <button className="filters-open" popoverTarget={FILTERS_ID}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            Filtrar
            {filtering > 0 && <span className="badge">{filtering}</span>}
          </button>
        )}
        {sorts.length > 0 && (
          <details className="sort">
            <summary>
              <span className="sort-label">Ordenar:</span> {current}
            </summary>
            <ul>
              {[undefined, ...sorts].map((sort) => (
                <li key={sort ?? 'featured'}>
                  <a href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined} rel="nofollow">
                    {sort ? SORTS[sort] : 'Destaques'}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>

      <div className="listing-body">
        <Filters
          facets={shownFacets}
          state={state}
          base={base}
          extra={extra}
          total={total}
          open={open}
          exclusive={global.filters_exclusive === true}
          labels={{ results_one: 'Ver {count} produto', results_other: 'Ver {count} produtos' }}
        />

        <div className="listing-results">
          {products.length > 0 ? <Cards products={products} settings={global} sizes={LIST_SIZES} eager={4} /> : <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>}

          {pages > 1 && (
            <nav aria-label="Paginação" className="pagination">
              {state.page > 1 ? (
                <a href={href({ ...state, page: state.page - 1 })} rel="prev" className="page-step" aria-label="Página anterior">
                  <Arrow />
                </a>
              ) : (
                <span />
              )}
              <ol>
                {pageNumbers(state.page, pages).map((page, index) => (
                  <li key={index}>
                    {page === '…' ? (
                      <span aria-hidden="true">…</span>
                    ) : (
                      <a href={href({ ...state, page: page as number })} aria-current={page === state.page ? 'page' : undefined} aria-label={`Página ${page}`}>
                        {page}
                      </a>
                    )}
                  </li>
                ))}
              </ol>
              {state.page < pages ? (
                <a href={href({ ...state, page: state.page + 1 })} rel="next" className="page-step" aria-label="Próxima página">
                  <Arrow />
                </a>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      </div>

      {settings.show_description !== false && listing.description && state.page === 1 && (
        <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />
      )}
      {after}
    </div>
  )
}
