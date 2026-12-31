# Arquitetura: Pix na Loja Certa

Núcleo puro em src/lib/nucleo.js com regras testáveis, interface em src/main.js sem monolito de regra, CLI em bin/pix-na-loja-certa.mjs com o mesmo núcleo. Zero dependência de runtime, CSP rígida, service worker só da casca.
