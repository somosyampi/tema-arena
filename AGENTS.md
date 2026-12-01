# tema-arena

O Arena é um tema da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o núcleo
(`@yampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este arquivo, como
trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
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
2. **O HTML de cada seção mora na pasta dela.** Do `@yampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@yampi/store-components` e `@yampi/storefront-core`, além dos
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

- Toda mudança entra por branch e pull request, com a label `headless-store`. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
