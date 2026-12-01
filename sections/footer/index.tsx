import { Payments } from '@yampi/store-components/payments'
import { whatsappUrl } from '@yampi/store-components/topbar'
import { Title, type Props } from '../../src/shared'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', tiktok: 'TikTok', pinterest: 'Pinterest', twitter: 'X' }

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store }: Props) {
  const { company } = store
  const about = settings.text || store.description
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`] as string }] : []))
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email && company.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean).join(' · ')

  return (
    <footer className="ftr">
      <div className="ftr-inner">
        <div className="ftr-top">
          <Title text={settings.tagline} outline={settings.outline} as="h2" className="ftr-tagline" />
          {profiles.length > 0 && (
            <ul className="ftr-social" aria-label="Redes sociais">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.url} target="_blank" rel="noopener">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="ftr-grid">
          <div className="ftr-about">
            <p className="ftr-name">{store.name}</p>
            {about && about !== store.name && <p>{about}</p>}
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

          {(whatsapp || phone || email) && (
            <div>
              <h2 className="ftr-heading">Fale com a loja</h2>
              <ul>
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
            </div>
          )}
        </div>

        <div className="ftr-bottom">
          {settings.payments !== false && store.payments.length > 0 && <Payments payments={store.payments} />}
          <p className="ftr-legal">
            © {store.name}
            {legal && ` · ${legal}`}
          </p>
        </div>
      </div>
    </footer>
  )
}
