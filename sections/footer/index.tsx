import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import { Title, type Props } from '../../src/shared'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', tiktok: 'TikTok', pinterest: 'Pinterest', twitter: 'X' }

// ponytail: a largura média de uma maiúscula, em em, de cada fonte de título, para o nome caber numa linha; um nome cheio de M e W passa um pouco.
const charWidth = (font: string) => (font.startsWith('"Barlow Condensed"') ? 0.5 : font.startsWith('"Barlow"') ? 0.62 : 0.7)

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const style = model.settings.footer_style ?? 'columns'
  const about = settings.text || store.description
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`] as string }] : []))
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email && company.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean).join(' · ')

  const social = profiles.length > 0 && (
    <ul className="ftr-social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.label}>
          <a href={profile.url} target="_blank" rel="noopener">
            {profile.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const contact = (whatsapp || phone || email) && (
    <ul className="ftr-contact">
      {whatsapp && (
        <li>
          <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
            WhatsApp {whatsapp.formated_number}
          </a>
        </li>
      )}
      {phone && (
        <li>
          <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
        </li>
      )}
      {email && (
        <li>
          <a href={`mailto:${email}`}>{email}</a>
        </li>
      )}
    </ul>
  )
  const bottom = (
    <div className="ftr-bottom">
      {settings.payments !== false && store.payments.length > 0 && <Payments payments={store.payments} />}
      <p className="ftr-legal">
        © {store.name}
        {legal && ` · ${legal}`}
      </p>
    </div>
  )

  if (style === 'centered')
    return (
      <footer className="ftr" data-style="centered">
        <div className="ftr-inner">
          <p className="ftr-name">{store.name}</p>
          {about && about !== store.name && <p className="ftr-about">{about}</p>}
          <nav className="ftr-links" aria-label="Links do rodapé">
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <a href={`/${category.slug}`}>{category.name}</a>
                </li>
              ))}
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          </nav>
          {contact}
          {social}
          {bottom}
        </div>
      </footer>
    )

  return (
    <footer className="ftr" data-style={style}>
      <div className="ftr-inner">
        {style === 'columns' && (
          <div className="ftr-top">
            <Title text={settings.tagline} outline={settings.outline} as="h2" className="ftr-tagline" />
            {social}
          </div>
        )}

        <div className="ftr-grid">
          <div className="ftr-about">
            <p className="ftr-name">{store.name}</p>
            {about && about !== store.name && <p>{about}</p>}
            {style === 'brand' && social}
          </div>

          {store.categories.length > 0 && (
            <nav aria-label="Categorias no rodapé">
              <h2 className="ftr-heading">Categorias</h2>
              <ul>
                {store.categories.map((category) => (
                  <li key={category.id}>
                    <a href={`/${category.slug}`}>{category.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {store.pages.length > 0 && (
            <nav aria-label="Atendimento">
              <h2 className="ftr-heading">Atendimento</h2>
              <ul>
                {store.pages.map((page) => (
                  <li key={page.slug}>
                    <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {contact && (
            <div>
              <h2 className="ftr-heading">Fale com a loja</h2>
              {contact}
            </div>
          )}
        </div>

        {style === 'brand' && (
          <p className="ftr-brand" aria-hidden="true" style={{ '--chars': store.name.length, '--char-w': charWidth(String(model.settings.font_heading)) } as CSSProperties}>
            {store.name}
          </p>
        )}
        {bottom}
      </div>
    </footer>
  )
}
