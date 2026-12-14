import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Flags } from '@useyampi/store-components/flags'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Settings } from './shared'
import Image from './shims/image'

export const CARD_SIZES = '(min-width: 1200px) 300px, (min-width: 700px) 30vw, 46vw'
const LABELS = { add: 'Adicionar {name} à sacola' }

type CardProps = { product: CardProduct; settings: Settings; sizes?: string; eager?: boolean }

export function Card({ product, settings, sizes = CARD_SIZES, eager = false }: CardProps) {
  const prices = product.prices.data
  const [image, alternate] = product.images.data
  const quick = settings.quick_buy !== false ? quickBuySku(product) : null
  const installments = settings.card_installments !== false ? prices.installments?.data?.text : null
  const loading = eager ? 'eager' : 'lazy'

  return (
    <li className="card">
      <span className="card-media">
        {image && <Image src={image.url} alt="" fill sizes={sizes} loading={loading} />}
        {settings.card_hover !== false && alternate && <Image className="card-alt" src={alternate.url} alt="" fill sizes={sizes} />}
        {prices.has_promotion && prices.percent_discount >= 1 && <span className="card-tag">−{Math.round(prices.percent_discount)}%</span>}
        <Flags flags={product.flags?.data} />
      </span>
      <div className="card-info">
        <a href={`/${product.slug}/p`} className="card-name">
          {product.name}
        </a>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
        <Price prices={prices} />
        {installments && <p className="card-installments">{installments}</p>}
      </div>
      {quick && <QuickBuy skuId={quick} name={product.name} labels={LABELS} />}
    </li>
  )
}

type ListProps = { products: CardProduct[]; settings: Settings; sizes?: string; eager?: number; rail?: boolean }

export function Cards({ products, settings, sizes, eager = 0, rail = false }: ListProps) {
  return (
    <ul className={rail ? 'cards rail-track' : 'cards'} data-card={settings.card_style || 'plain'} data-track={rail || undefined}>
      {products.map((product, index) => (
        <Card key={product.id} product={product} settings={settings} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )
}
