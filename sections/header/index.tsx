import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon, SearchIcon } from '@useyampi/store-components/icons'
import { https } from '@useyampi/store-components/lib/home'
import { SearchBox } from '@useyampi/store-components/search'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Arrow, lines, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

const svg = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

const TruckIcon = () => (
  <svg className="icon" {...svg}>
    <path d="M2.5 6.5h11v9.5h-11zM13.5 10h4l3 3.2V16h-7" />
    <path d="M6.5 18.5a1.8 1.8 0 1 0 0-.01M17 18.5a1.8 1.8 0 1 0 0-.01" />
  </svg>
)

const ChatIcon = () => (
  <svg className="icon" {...svg}>
    <path d="M4.2 19.8l1.2-3.6a8 8 0 1 1 2.9 2.6z" />
    <path d="M9 9.5c.3 2.4 2.1 4.3 4.5 4.8l1.3-1.2 1.7.8" />
  </svg>
)

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const promotions = settings.promotions ? store.promotions : []
  const whatsapp = settings.whatsapp && store.company.whatsapp?.number ? store.company.whatsapp : null
  const tracking = settings.tracking ? route(settings.tracking, store.base_url) : null
  const highlight = settings.highlight_label ? { label: settings.highlight_label as string, href: route(settings.highlight_link, store.base_url) } : null
  const shortcuts = (
    <>
      {tracking && (
        <a className="icon-button hdr-link" href={tracking} rel="nofollow" aria-label="Rastrear pedido" title="Rastrear pedido">
          <TruckIcon />
        </a>
      )}
      {whatsapp && (
        <a className="icon-button hdr-link" href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow" aria-label="Falar pelo WhatsApp" title="WhatsApp">
          <ChatIcon />
        </a>
      )}
    </>
  )

  return (
    <header
      className="hdr"
      data-style={global.header_style ?? 'inline'}
      data-mobile-menu={global.menu_mobile ?? 'drawer'}
      data-sticky={global.header_sticky === false ? undefined : ''}
      data-transparent={global.header_transparent ? '' : undefined}
    >
      <div className="hdr-bar">
        <button className="hdr-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
          <span className="hdr-open-label" aria-hidden="true">
            Menu
          </span>
        </button>

        <a href="/" className="logo">
          {store.logo_url ? <Image src={https(store.logo_url)} alt={store.name} fill sizes="260px" loading="eager" /> : <span className="logo-text">{store.name}</span>}
        </a>

        <nav id="menu" popover="auto" className="menu" aria-label="Categorias">
          <div className="menu-head">
            <span className="menu-title">Menu</span>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <CloseIcon />
            </button>
          </div>
          <ul className="menu-list">
            {store.categories.map((category) => (
              <li key={category.id} className={category.children?.data.length ? 'menu-item has-mega' : 'menu-item'}>
                <a href={`/${category.slug}`}>{category.name}</a>
                {category.children?.data.length ? (
                  <div className="mega">
                    <div className="mega-inner">
                      <p className="mega-title" aria-hidden="true">
                        {category.name}
                      </p>
                      <ul>
                        {category.children.data.map((child) => (
                          <li key={child.id}>
                            <a href={`/${category.slug}/${child.slug}`}>{child.name}</a>
                          </li>
                        ))}
                      </ul>
                      <a className="mega-all" href={`/${category.slug}`}>
                        Ver tudo em {category.name}
                        <Arrow />
                      </a>
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug} className="menu-item">
                <a href={`/promocoes/${promotion.slug}`} className="menu-sale">
                  {promotion.name}
                </a>
              </li>
            ))}
            {highlight && (
              <li className="menu-item">
                <a href={highlight.href} className="menu-highlight">
                  {highlight.label}
                </a>
              </li>
            )}
          </ul>
          {(tracking || whatsapp) && <div className="menu-shortcuts">{shortcuts}</div>}
        </nav>

        <div id="busca" popover="auto" className="hdr-search">
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={lines(settings.search_terms)}
            panel="busca"
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
        </div>

        <div className="hdr-tools">
          <button className="icon-button hdr-search-open" popoverTarget="busca" aria-label="Buscar">
            <SearchIcon />
          </button>
          {shortcuts}
          <CartButton labels={CART_LABELS} />
        </div>
      </div>
    </header>
  )
}
