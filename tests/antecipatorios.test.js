import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, EXEMPLOS } from "../src/lib/nucleo.js";
// Testes antecipatorios: metamorfico, diferencial e rollback de regra.
test("metamorfico: piorar o recebedor nunca melhora a nota", () => {
  const seguro = analisar(EXEMPLOS.seguro);
  const pior = analisar({ ...EXEMPLOS.seguro, recebedor: "Pessoa Desconhecida", tipoRecebedor: "pessoa fisica" });
  assert.ok(pior.nota < seguro.nota);
});
test("metamorfico: preco menor em relacao a referencia nunca melhora a nota", () => {
  const a = analisar({ ...EXEMPLOS.seguro, preco: 500 });
  const b = analisar({ ...EXEMPLOS.seguro, preco: 200 });
  assert.ok(b.nota <= a.nota);
});
test("diferencial: nota confere com desconto independente dos achados", () => {
  for (const exemplo of [EXEMPLOS.risco, EXEMPLOS.seguro]) {
    const r = analisar(exemplo);
    const desconto = r.achados.reduce((s, x) => s + (x.severidade === "alta" ? 25 : x.severidade === "media" ? 12 : 5), 0);
    assert.equal(r.nota, Math.max(0, 100 - desconto));
  }
});
test("rollback: voltar ao exemplo seguro restaura o veredito", () => {
  assert.ok(analisar(EXEMPLOS.risco).nota < analisar(EXEMPLOS.seguro).nota);
  assert.deepEqual(analisar(EXEMPLOS.seguro), analisar(EXEMPLOS.seguro));
});
