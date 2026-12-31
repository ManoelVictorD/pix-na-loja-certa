# Pix na Loja Certa

Confira loja, domínio, preço, CNPJ e recebedor do Pix antes de pagar: veredito local com sinais letra a letra e caminho seguro de compra.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

O golpe da loja falsa respondeu por 37,8% dos golpes reportados pelas instituições financeiras clientes da BioCatch no Brasil, à frente da falsa central, com 22,5%, e do falso advogado, com 11,2% (relatório BioCatch via Novo Dia Notícias, dezembro/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/pix-na-loja-certa/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/pix-na-loja-certa.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: BioCatch via Novo Dia Notícias, dezembro/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/stuff/about/terms/ycwxyy3369wq5rny2f3ydwp36/post.jsp (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
