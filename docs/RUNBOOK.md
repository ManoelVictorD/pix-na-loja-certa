# Operação do Pix na Loja Certa

A ferramenta confere loja, domínio, preço, CNPJ e recebedor do Pix
antes do pagamento, com veredito local e sinais letra a letra. Quem
mantém cuida da página, das regras em `src/lib/nucleo.js` e da fonte
do caso da loja falsa que sustenta os exemplos.

## Publicar regra nova

Regra nova ou limiar ajustado só sobe com `npm test`, cobertura,
mutação e gate visual verdes, e o exemplo de risco continua
reprovando com os achados nomeados enquanto o exemplo seguro passa
sem achado alto. A página sai pelo Pages; captura da vitrine é
regenerada quando a ficha de conferência muda de desenho.

## Saúde da página e da fonte

Monitoramento horário confere página e security.txt. A fonte do
golpe tem validade declarada e o frescor reprova vencida, porque
percentual velho de loja falsa vira argumento errado na hora de
convencer alguém a não pagar. Veredito é local: nenhum dado da
compra sai do navegador, e saúde nunca depende de servidor.

## Loja falsa que passou

Diagnóstico pelos três nomes: loja anunciada, domínio e recebedor
precisam se parecer, CNPJ precisa passar no dígito verificador e
preço muito abaixo da referência é isca. Se uma loja falsa real
passou, o caso entra anonimizado como teste, com domínio trocado e
recebedor fictício, e a regra nova nasce provada pelo teste antes de
ir para a página. Recebedor pessoa física em loja que se diz empresa
continua sendo achado alto, sem exceção.

## Reverter sem liberar pagamento

Rollback republica o commit anterior da página. Se a versão no ar
está aprovando loja falsa, a reversão é imediata, mesmo que a
correção completa venha depois: página antiga que reprova é melhor
que página nova que libera. Nada de compra é guardado, então não há
dado para restaurar.

## Contato e registro

Relato de loja falsa vem com domínio e desenho do anúncio, sem dado
de pagamento de ninguém, por issue; com dado pessoal, pelo canal
privado. O mantenedor registra a regra criada, o teste que a prova e
a validade renovada da fonte, e orienta guardar prints para denúncia
e contestação junto ao banco.
