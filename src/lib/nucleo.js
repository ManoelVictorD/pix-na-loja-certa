
export const FONTE_CASO = {"fonte": "BioCatch via Novo Dia Notícias, dezembro/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "O golpe da loja falsa respondeu por 37,8% dos golpes reportados pelas instituições financeiras clientes da BioCatch no Brasil, à frente da falsa central, com 22,5%, e do falso advogado, com 11,2% (relatório BioCatch via Novo Dia Notícias, dezembro/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Pix na Loja Certa","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export function cnpjValido(valor){const d=String(valor||"").replace(/\D/g,"");if(d.length!==14||/^(\d)\1+$/.test(d))return false;const dig=(base,pesos)=>{const r=base.reduce((s,n,i)=>s+n*pesos[i],0)%11;return r<2?0:11-r;};const n=[...d].map(Number);return dig(n.slice(0,12),[5,4,3,2,9,8,7,6,5,4,3,2])===n[12]&&dig(n.slice(0,13),[6,5,4,3,2,9,8,7,6,5,4,3,2])===n[13];}
export function normalizar(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");}
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 const loja=texto(e.loja),marca=texto(e.marca),dominio=texto(e.dominio).toLowerCase(),recebedor=texto(e.recebedor);
 const preco=numero(e.preco),referencia=numero(e.referencia),desconto=numero(e.descontoPix);
 itens.push({nome:"Loja anunciada",tipo:loja||"não informada"},{nome:"Domínio",tipo:dominio||"não informado"},{nome:"Recebedor do Pix",tipo:recebedor||"não informado"},{nome:"CNPJ",tipo:texto(e.cnpj)||"não informado"});
 if(!loja||!dominio||!recebedor)achados.push(achado("P01","alta","Conferência incompleta","Sem loja, domínio e recebedor não há como comparar os três nomes antes do Pix.","entrada"));
 const raiz=dominio.replace(/^https?:\/\//,"").split("/")[0].replace(/^www\./,"");
 if(marca&&raiz&&!normalizar(raiz).includes(normalizar(marca).slice(0,8)))achados.push(achado("P02","alta","Domínio não carrega a marca","O domínio informado não contém o nome da marca imitada. Loja falsa costuma trocar letra, acrescentar sufixo de promoção ou usar domínio recém-criado.",raiz));
 if(/promo|oferta|desconto|outlet|liquidacao|black/.test(raiz))achados.push(achado("P03","media","Domínio com isca de promoção","Sufixo de oferta no domínio é sinal clássico de vitrine montada para a temporada.",raiz));
 if(texto(e.tipoRecebedor)==="pessoa fisica")achados.push(achado("P04","alta","Pix para pessoa física","Loja que se apresenta como empresa e recebe em nome de pessoa física desconhecida é o desenho do golpe da loja falsa.",recebedor));
 if(texto(e.tipoRecebedor)==="desconhecido")achados.push(achado("P05","media","Tipo do recebedor desconhecido","Confira na tela do banco se o recebedor é empresa e se o nome bate com a loja.",recebedor));
 if(loja&&recebedor&&!normalizar(recebedor).includes(normalizar(loja).slice(0,6))&&!normalizar(loja).includes(normalizar(recebedor).slice(0,6)))achados.push(achado("P06","alta","Recebedor diferente da loja","O nome que receberia o Pix não se parece com o nome da loja anunciada. Não pague até explicar a diferença.",recebedor));
 if(!texto(e.cnpj))achados.push(achado("P07","media","CNPJ não exibido","Loja sem CNPJ visível no rodapé e na página de contato não permite conferência cadastral.","cnpj"));
 else if(!cnpjValido(e.cnpj))achados.push(achado("P08","alta","CNPJ com dígito verificador inválido","O CNPJ informado não passa na conferência matemática dos dígitos verificadores.",texto(e.cnpj)));
 if(preco>0&&referencia>0&&preco<referencia*0.6)achados.push(achado("P09","alta","Preço bom demais","O preço anunciado está abaixo de 60% do preço de referência informado. Isca de preço é o motor da loja falsa.",String(preco)));
 else if(preco>0&&referencia>0&&preco<referencia*0.8)achados.push(achado("P10","baixa","Preço bem abaixo da referência","Desconto forte pede conferência extra de domínio, CNPJ e recebedor antes do Pix.",String(preco)));
 if(desconto>15)achados.push(achado("P11","media","Desconto só no Pix acima do comum","Desconto extra grande só para Pix empurra o pagamento sem estorno simples.",String(desconto)));
 if(texto(e.canal)==="anuncio em rede social"||texto(e.canal)==="mensagem recebida")achados.push(achado("P12","media","Chegou por anúncio ou mensagem","Anúncio e mensagem são a porta de entrada mais usada pela vitrine falsa. Abra a loja pelo endereço oficial digitado por você.",texto(e.canal)));
 if(texto(e.urgencia)==="sim")achados.push(achado("P13","media","Pressão para pagar agora","Contador regressivo e estoque acabando servem para impedir a conferência.",loja));
 return resultado(achados,itens,["Não pague ainda: abra a loja pelo endereço oficial que você já conhece, sem usar o link do anúncio.","Confira CNPJ, razão social e endereço no rodapé e compare com o recebedor na tela do banco, letra a letra.","Se qualquer nome divergir, compre por cartão ou marketplace com proteção, ou desista da oferta.","Guarde prints do anúncio, do domínio e da tela do Pix para denunciar e contestar."]);}


export const EXEMPLOS={"risco": {"loja": "Loja Exemplo Oficial", "marca": "Loja Exemplo", "dominio": "lojaexemplo-promo.shop", "preco": 149, "referencia": 599, "recebedor": "Carlos S Silva", "tipoRecebedor": "pessoa fisica", "cnpj": "", "canal": "anuncio em rede social", "descontoPix": 25, "urgencia": "sim"}, "seguro": {"loja": "Loja Exemplo", "marca": "Loja Exemplo", "dominio": "lojaexemplo.com.br", "preco": 549, "referencia": 599, "recebedor": "Loja Exemplo Comercio LTDA", "tipoRecebedor": "empresa", "cnpj": "04.252.011/0001-10", "canal": "site oficial", "descontoPix": 5, "urgencia": "nao"}};
