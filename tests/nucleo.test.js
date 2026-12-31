import { test } from "node:test";
import assert from "node:assert/strict";
import * as nucleo from "../src/lib/nucleo.js";
const { analisar, relatorioMarkdown, EXEMPLOS, FONTE_CASO } = nucleo;
test("exemplo de risco reprova com achados nomeados", () => {
  const r = analisar(EXEMPLOS.risco);
  assert.ok(r.nota < 60, "nota de risco " + r.nota);
  assert.ok(r.achados.length >= 2);
  for (const a of r.achados) { assert.match(a.codigo, /^[A-Z][0-9]{2}$/); assert.ok(a.titulo && a.detalhe); }
});
test("exemplo seguro passa sem achado alto", () => {
  const r = analisar(EXEMPLOS.seguro);
  assert.ok(r.nota >= 85, "nota segura " + r.nota);
  assert.equal(r.achados.filter((a) => a.severidade === "alta").length, 0);
});
test("entrada vazia e hostil nao quebra", () => {
  for (const entrada of [{}, "", "{json quebrado", null, undefined, 42, []]) {
    const r = analisar(entrada);
    assert.equal(typeof r.classificacao, "string");
    assert.ok(r.nota >= 0 && r.nota <= 100);
    assert.ok(Array.isArray(r.achados) && Array.isArray(r.itens) && Array.isArray(r.roteiro));
  }
});
test("relatorio markdown carrega nota, achados e fonte", () => {
  const md = relatorioMarkdown(analisar(EXEMPLOS.risco), "2026-12-31");
  assert.match(md, /Nota:/); assert.match(md, /Fonte do caso:/); assert.ok(!md.includes("\u2014"));
});
test("fonte com frescor declarado", () => {
  assert.ok(FONTE_CASO.fonte.length > 10); assert.equal(FONTE_CASO.verificadoEm, "2026-12-31");
  assert.ok(FONTE_CASO.validadeDias > 0);
});
test("determinismo: mesma entrada, mesmo veredito", () => {
  assert.deepEqual(analisar(EXEMPLOS.risco), analisar(EXEMPLOS.risco));
});
test("cnpj digito verificador",()=>{assert.equal(nucleo.cnpjValido("04.252.011/0001-10"),true);assert.equal(nucleo.cnpjValido("04.252.011/0001-11"),false);assert.equal(nucleo.cnpjValido("11111111111111"),false);});
