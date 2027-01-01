# Modelo de ameaças: Pix na Loja Certa

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/stuff/about/terms/ycwxyy3369wq5rny2f3ydwp36/post.jsp (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).

## Catálogo de ameaças A57 a A64 e matriz de testes A65 (correção 2026-12-31)

Matriz viva deste produto (conferência de loja, domínio, preço, CNPJ e recebedor do Pix antes de pagar), revisada na correção da
auditoria de 2026-12-31. Ameaça central: loja falsa com domínio trocado e recebedor pessoa física desconhecida. Dados em jogo:
loja, marca, domínio, preço, referência, recebedor, tipo do recebedor, CNPJ, canal, desconto no Pix e urgência.

| Item | Leitura neste repo | Prevenção e detecção com evidência |
|---|---|---|
| A57 catálogo autoritativo | OWASP Top 10 e API Security lidos contra src/lib/nucleo.js | entrada validada no núcleo, teste em tests/nucleo.test.js, SAST e varredura de segredos no CI |
| A58 ASVS por risco | nível proporcional ao dado tratado, sem login nem pagamento | validação, CSP e cabeçalhos conferidos no gate; achado mapeado para CWE no registro |
| A59 LLM, agente e MCP | conteúdo externo é entrada não confiável neste produto | nenhuma instrução vinda de dado colado é executada; recusa registrada sem segredo |
| A60 KEV e inventário | dependências inventariadas em lockfile e SBOM | Dependabot, auditoria de dependências e SBOM no CI; match exige correção na mesma passada |
| A61 SLSA e proveniência | release com atestação quando houver corte público | workflow de release com SBOM; sem corte, fica registrado como não aplicável por ausência de release |
| A62 superfícies | superfície real declarada no desenho do produto | trilha própria só onde a superfície existe; ausência nomeada, nunca por improbabilidade |
| A63 humano | golpe social é parte da dor que o produto treina ou expõe | orientação de conferência por canal conhecido dentro da própria interface |
| A64 detecção e resposta | plano em INCIDENT-RESPONSE.md e drill de rollback | exercício datado no repositório, log sem dado pessoal, MTTR registrado quando houver incidente |

Matriz de testes A65: unidade e componente em tests/nucleo.test.js, integração
ponta a ponta do fluxo principal, contrato de entrada e saída do núcleo,
E2E e UI nos três tamanhos, acessibilidade com axe, regressão visual com
baseline, performance com orçamento medido, SAST, DAST, SCA, segredos,
fuzz e mutação dirigida. Camada sem superfície neste produto entra como
não aplicável nomeada na matriz, com o motivo escrito, e camada com
superfície sem teste reprova na auditoria recorrente.
