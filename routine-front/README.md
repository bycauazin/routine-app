# Interface do nuCorre

Aplicação React e Vite. Comece pelo [mapa do código](src/README.md). O [guia de desenvolvimento](../docs/DESENVOLVIMENTO.md) explica como rodar a API e a interface.

Rode `npm test`, `npm run lint` e `npm run build` nesta pasta.

No Windows, se o Vitest 5.1.0 falhar com `Cannot read properties of undefined (reading 'config')`, abra `routine-front` pelo caminho com a letra da unidade em maiúscula (`C:\`) e rode `npm test` novamente. O problema ocorre quando o Vitest carrega o runner por caminhos com grafias diferentes. Veja o [relato no Vitest](https://github.com/vitest-dev/vitest/issues/10692).

Metas, relatórios e revisão de dias pendentes estão no [menu Relatórios](src/features/reports/README.md).

A [página inicial](src/pages/README.md) oferece **Entrar** e **Ver demonstração**.

## Marca, abertura e carregamento

- Marca escolhida em 2026-12-03, a mesma da [imagem de prévia](#imagem-de-prévia-ogimage): **logo** = adesivo oficial do bycauazin (gerado por `../../landing-page/brand/make-logo.mjs`: contorno `#faf3e8`, fita `#253b57`, interior `#f4a6c1`) numa bola rosa-clara `#f8d8da`, em qualquer tema; **nome** = riscos de velocidade rosa + "nuCorre" em Inter 800 itálico e inclinado, com "nu" no rosa de destaque.
- Arquivos: `public/logo-sticker.svg` (a logo), `public/logo.svg` (ícone: bola com a logo em fundo creme, fonte de todos os ícones do PWA) e `public/favicon.svg` (só a bola). `logo-sticker-light.svg` ficou sem uso. Ao trocar os SVGs, suba o `?v=` deles.
- Componentes em [src/components/layout/Brand.jsx](src/components/layout/Brand.jsx): `BrandMark` (logo na bola, classes `.brand-mark`), `BrandWord` (nome, `.brand-word` em [src/index.css](src/index.css)) e `BrandSignature` (`<bycauazin/>` em Major Mono Display). A abertura repete o estilo do nome em `site-intro.css`.
- Abertura: [SiteIntro.jsx](src/components/layout/SiteIntro.jsx), igual à do portfólio e do Cacau. Toca em todo carregamento de `/` e uma vez por sessão nas outras páginas. Nunca toca com movimento reduzido. `?intro` força.
- Tela de carregamento: os quadrados da transição "Grade da semana" já cobrindo a tela (`#boot` em [index.html](index.html), fora do `#root`). `finishBoot()` em [src/lib/grid-transition.js](src/lib/grid-transition.js) os desfaz na diagonal quando a primeira tela está pronta, no mínimo 0,5 s depois da abertura da página. Com a abertura animada tocando ou movimento reduzido, só some.
- Transição "Grade da semana": da página pública para login/cadastro/app (`GridLink`) e entre as seções do menu do app (Hoje, Água, Relatórios, Configurações). Abas dentro da mesma seção (Dia/Semana/Simular, páginas de Configurações) trocam sem transição.
- Cursor "Encaixe" ([snap-cursor.jsx](src/pages/landing/snap-cursor.jsx) + `snap-cursor.css`): nas páginas públicas e dentro do app (inclusive na demonstração). Só com mouse. Fica por cima das janelas, assim como os avisos (toasts), via [TopLayer.jsx](src/components/ui/TopLayer.jsx).

## Imagem de prévia (og:image)

- `public/og-image.png` (1200x630) é a prévia que aparece ao colar o link em WhatsApp, LinkedIn etc. Os metadados `og:*` e `twitter:*` ficam no [index.html](index.html), com URL absoluta `https://nucorre.bycauazin.com.br/og-image.png`.
- Se a composição da prévia mudar, atualize `og:image:alt` e `twitter:image:alt` para descrever o conteúdo do novo PNG.
- Gerada por código em [scripts/make-og-image.mjs](scripts/make-og-image.mjs): monta um HTML com a logo `public/logo-sticker.svg` e as fontes do `node_modules` e tira o print com o Chrome (ou Edge) instalado, em modo headless. Rode `npm run og:image` nesta pasta; outro navegador com `CHROME_PATH`.
- Versões anteriores ficam em [og-versions/](og-versions/README.md).
- O service worker não guarda a imagem e não a troca pelo app (`globIgnores` e `navigateFallbackDenylist` em [vite.config.js](vite.config.js)).
- Ao trocar a imagem, os sites guardam a antiga por um tempo; o depurador do Facebook/LinkedIn força a releitura.

## PWA (app instalável)

- A configuração fica em [vite.config.js](vite.config.js) (`VitePWA`). Todos os ícones (pwa-64/192/512, maskable, `favicon.ico` e `apple-touch-icon-180x180.png`) saem de [public/logo.svg](public/logo.svg) com `npm run pwa:icons` ([pwa-assets.config.js](pwa-assets.config.js)).
- O cache guarda só os arquivos do build. **Nada de `/api`** entra no cache (NetworkOnly e `navigateFallbackDenylist`), porque são dados privados que dependem do cookie. Sem internet, o app abre e mostra "Sem conexão".
- O app se atualiza sozinho (`autoUpdate`). No `npm run dev` o service worker fica desligado.
- Para testar: `npm run build && npm run preview` e abrir o Chrome DevTools → Application (Manifest e Service workers). A instalação de verdade precisa de https, ou seja, só em produção.
