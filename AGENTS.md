# tema-arena

O Arena é um tema da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o núcleo
(`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este arquivo, como
trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o que mais de uma seção usa (`shared.tsx`, `card.tsx`, `listing.tsx`, `rail.tsx`,
  `size-guide.tsx`, `video.tsx`), os ícones (`icons.ts`) e os substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e as fontes (`fonts.css`).
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`. Os SVGs de `public/icons/` são os que o editor
  mostra nas opções de ícone; as mesmas formas estão em `src/icons.ts`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Uma ilha é um componente `'use client'`,
   exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. Menu, busca no celular, filtros e ordenação são
   popover e `<details>`; o guia de tamanhos abre pelo `command` do `<button>`.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.
8. **As cores de uma seção vêm do esquema dela.** O campo `scheme` troca as variáveis locais (`--bg`, `--fg`,
   `--fg2`, `--bd`, `--card-bg`, `--mark` e as dos botões); o CSS de uma seção usa essas, e não as globais
   `--c-*`, para funcionar em qualquer esquema e preset.
9. **Diagonal e movimento se desligam.** Forma inclinada nova usa `--cut` (0 ou 1) ou `--btn-skew`; animação nova
   respeita `prefers-reduced-motion` e, se for ao rolar, `--motion-timeline`.
10. **Fonte nova** entra em `styles/fonts.css`, no select das configurações e na lista de pré-carga do
    `src/index.tsx`, que só pede o arquivo latin das famílias que a loja escolheu.
11. **Os estilos do cabeçalho, da sacola, do rodapé, do card, da galeria e dos filtros são configurações
    globais**, porque o preset só troca as globais. Cada estilo vira um `data-*` no HTML, e o CSS dele vale em
    qualquer preset.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit à sacola" (`addKit`, o mesmo texto da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. A contagem regressiva
  é uma faixa no verde-limão de destaque; compre junto e avaliações usam o `Frame` com o espaçamento médio. O
  ícone `confirmado` das garantias está no `src/icons.ts`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `callout`,
  `carousel`, `faq`, `marquee`, `perks`, `story`, `tech`, `testimonials`, `text` e `video`. As outras
  (`athletes`, `categories`, `challenge`, `feature`, `hero`, `promo`, `shelf` e `sports`) ficaram de fora:
  listam outros produtos, levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o texto longo (`.prose`) fica em 72ch. O hero e
  as faixas já vão até a borda.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: painel com abas, o padrão, abaixo do produto num painel escuro (`.pdp-info`), com as abas só
  de rádio e CSS, e ao lado das fotos, que segue "Descrição, detalhes e entrega" das configurações gerais.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram cartões lado a lado, com o nome em cima e o valor embaixo, fáceis de comparar (`dl.specs`), e o resto
  fica como texto. O tema não inventa campos de produto: medidas e cuidados só aparecem quando o lojista os
  escreve nas especificações.

## Estilo do tema

- **Segmento:** esporte, fitness, corrida e outdoor, para quem compra equipamento pensando em desempenho.
- **Tom:** enérgico e motivacional, de treino e de pódio: fundo preto, acento lima e tudo inclinado para a
  frente. Os textos são curtos, no imperativo e cheios de verbo de ação ("Supere seus limites", "Feito pra quem
  não para", "Pronto para o próximo treino"); falam de modalidade, treino, desempenho e sacola.
- **Tipografia:** Barlow Condensed nos títulos, no peso 800, em itálico e maiúsculas, com a linha apertada (96%),
  que dá a velocidade do tema; Barlow no texto, a mesma família na largura normal. A Saira é a alternativa dos
  títulos, no Laranja. Rótulos e menu também saem na fonte dos títulos.
- **Cores:** `--c-bg` quase preto, `--c-surface` grafite, `--c-text` branco quente e `--c-accent` lima, que é o
  fundo do botão, com `--c-on-accent` escuro. `--c-sale` laranja e `--c-media`, um cinza claro atrás das fotos
  de produto, para que o recorte apareça mesmo no fundo escuro.
- **Formas e ritmo:** canto reto (`--r` 0) e diagonais: o botão inclinado em -12° (`--skew`) e cortes enviesados
  nas seções e no banner (`--cut`). Botão de 52px, página de até 1440px e seções de 56 a 112px vezes
  `density`; letreiro e faixa de aviso correndo dão o ritmo.
- **Variações:** cabeçalho em linha, empilhado ou mínimo; sacola lateral, em janela ou compacta; rodapé com frase
  de impacto, centralizado ou com a marca grande; card clássico, em bloco ou sobre a foto; galeria ao lado,
  embaixo ou em grade; filtros num painel, na lateral ou no topo; banner principal com texto e foto em diagonal,
  texto sobre a foto ou só a imagem; categorias em blocos ou círculos; esportes em ícones ou fotos.
- **Presets:** Lima (o padrão), Laranja (preto e laranja, Saira em itálico, amarelo na promoção, rodapé laranja,
  cabeçalho empilhado e transparente, card sobre a foto) e Gelo (o claro: cinza-gelo, branco e azul, títulos
  retos, sem diagonais, botão arredondado, cantos de 12px, card em bloco).
- **Fotos:** movimento de verdade em luz dura: corrida, treino, trilha, quadra, com borrão de velocidade e ângulo
  baixo; o atleta de costas ou recortado, sem rosto identificável. Tênis e roupa sem logo de marca nem camisa de
  clube; produto recortado sobre o cinza de `--c-media`.
- **Evite:** serifa, pastel, pílula e canto arredondado no Lima, foto parada e posada nos banners, texto longo ou
  passivo e um segundo acento competindo com o lima.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste: o
  `yampi theme push` devolve o link. Confira também no celular e com os três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
