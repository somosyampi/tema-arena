# Arena

Tema de esporte da vitrine nova da Yampi, para lojas de corrida, treino, outdoor e moda esportiva: fundo preto
com acento lima, títulos condensados em itálico e cortes diagonais.

## O que o tema traz

- Três presets, cada um com outra combinação de estilos: **Lima** (preto e lima), **Laranja** (grafite e laranja,
  títulos em Saira) e **Gelo** (claro, azul cobalto, botões em pílula e sem diagonais).
- Estilos para escolher no editor: cabeçalho em linha, em duas linhas ou mínimo, fixo ao rolar e transparente
  sobre o banner; menu do celular em gaveta ou em tela cheia; sacola lateral, em janela ou compacta; rodapé em
  colunas, centralizado ou com a marca; card clássico, em bloco ou sobre a foto; galeria ao lado, embaixo ou em
  grade, com as informações em acordeão ou em abas; filtros em gaveta, na lateral ou no topo.
- Configurações de cores, tipografia, botões e layout, e cores, alinhamento e espaçamento em cada seção.
- Seções da página inicial: banner principal, carrossel de imagens, banners e faixa promocionais, vitrine de
  produtos, produtos em destaque, lista de categorias, imagem com texto, texto, chamada com botão, depoimentos,
  perguntas frequentes, benefícios, vídeo e letreiro.
- Seções de esporte: compre por esporte, tecnologia e performance, atletas e desafio com vídeo. Na página de
  produto, o guia de tamanhos abre as tabelas de medidas num `<dialog>`.

## Usar numa loja

Instale o Arena pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código do
painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o que o catálogo de temas mostra.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

[Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [Barlow](https://fonts.google.com/specimen/Barlow)
e [Saira](https://fonts.google.com/specimen/Saira), do Google Fonts, sob a SIL Open Font License 1.1. O tema serve os
arquivos de `public/fonts/`, em woff2 e só com os conjuntos latin e latin-ext; a Saira é variável.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).
