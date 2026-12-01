# Banners de demonstração

Campanhas da loja de demonstração do Arena, com o texto já na imagem, nas fontes do tema e nas cores do preset
Lima.

| Arquivo | Tamanho | Campanha |
| --- | --- | --- |
| `principal-1-computador.webp`, `principal-1-celular.webp` | 2400×1000, 1080×1440 | Lançamento de corrida |
| `principal-2-computador.webp`, `principal-2-celular.webp` | 2400×1000, 1080×1440 | Coleção trilha |
| `principal-3-computador.webp`, `principal-3-celular.webp` | 2400×1000, 1080×1440 | Semana do treino, até 40% off |
| `principal-4-computador.webp`, `principal-4-celular.webp` | 2400×1000, 1080×1440 | Guia de presentes |
| `principal-5-computador.webp`, `principal-5-celular.webp` | 2400×1000, 1080×1440 | Institucional, com frete, troca e parcelas |
| `secundario-1.webp` a `secundario-4.webp` | 1200×900 | Corrida, basquete, treino em casa e ciclismo |

## Onde usar

- **Principais:** na seção Banner principal, no estilo "Só a imagem", que passa os banners em carrossel. Cada
  banner do painel leva a imagem de computador e a de celular, que vale até 699 px de largura.
- **Secundários:** na seção Banners promocionais, dois por linha.
- O canto de baixo, à direita, fica livre para as setas do carrossel, e o topo, para o cabeçalho transparente.

## Como refazer

Cada HTML desta pasta é a origem de um banner, e o `banners.css` traz as fontes de `public/fonts/` e as cores. As
fotos não vão no git: baixe as do [CREDITS.md](CREDITS.md) para `fotos/`, com o nome que o HTML usa. Abra cada
HTML no Chrome sem janela, no tamanho exato do arquivo (o celular é o mesmo HTML em 1080×1440), e converta a
captura com `cwebp -q 82`.
