import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import type { ReactNode } from 'react'
import { Icon, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import { SizeGuide } from '../../src/size-guide'
import { VideoFrame } from '../../src/video'

export const PHOTO_SIZES = '(min-width: 900px) 46vw, 92vw'
export const THUMB = { width: 72, height: 72 }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

function Panels({ panels, tabs, open }: { panels: { id: string; title: string; body: ReactNode }[]; tabs: boolean; open: boolean }) {
  if (!tabs || panels.length < 2)
    return panels.map((panel, index) => (
      <Accordion key={panel.id} title={panel.title} open={open && index === 0}>
        {panel.body}
      </Accordion>
    ))

  // Abas de rádio: trocam o painel só com CSS, e as setas do teclado passam de uma para a outra.
  return (
    <div className="pdp-tabs">
      {panels.map((panel, index) => [
        <input key={`campo-${panel.id}`} type="radio" name="pdp-info" id={`aba-${panel.id}`} defaultChecked={index === 0} />,
        <label key={`nome-${panel.id}`} htmlFor={`aba-${panel.id}`}>
          {panel.title}
        </label>,
      ])}
      {panels.map((panel) => (
        <section key={panel.id} className="pdp-panel" aria-label={panel.title}>
          {panel.body}
        </section>
      ))}
    </div>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const gallery = model.settings.product_gallery ?? 'side'
  const highlights = (settings.highlights as Settings[]).filter((item) => item.text)
  const aside = settings.info_layout === 'aside'
  const panels = [
    product.description && { id: 'descricao', title: 'Descrição', body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Detalhes técnicos', body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: 'Entrega e trocas',
      body: (
        <div className="prose">
          <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
          <ul>
            {store.pages.map((page) => (
              <li key={page.slug}>
                <a href={`/atendimento/${page.slug}`}>{page.name}</a>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ].filter((panel): panel is { id: string; title: string; body: ReactNode } => !!panel)

  return (
    <div className="pdp" data-gallery={gallery} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{
          add: settings.add_label || 'Adicionar à sacola',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        <SizeGuide settings={settings} variations={product.variations} />
        {highlights.length > 0 && (
          <ul className="pdp-perks">
            {highlights.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} className="perk-icon" />
                {item.text}
              </li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && (
          <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />
        )}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={{ add: 'Adicionar kit à sacola', ...(settings.kits_title && { eyebrow: settings.kits_title }) }} />)}
        {settings.show_video && product.video && <VideoFrame url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {aside && <Panels panels={panels} tabs={model.settings.product_info === 'tabs'} open={settings.description_open !== false} />}
      </ProductView>

      {!aside && panels.length > 0 && (
        <section className="pdp-info" aria-label="Sobre o produto">
          <Panels panels={panels} tabs open />
        </section>
      )}

      {/* ponytail: a grade mostra as fotos do produto; a do SKU escolhido troca só a foto grande, que é da ProductView. */}
      {gallery === 'grid' && product.images.length > 1 && (
        <ul className="pdp-grid">
          {product.images.slice(1).map((image) => (
            <li key={image.url}>
              <Image src={image.url} alt="" fill sizes="(min-width: 900px) 24vw, 46vw" />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
