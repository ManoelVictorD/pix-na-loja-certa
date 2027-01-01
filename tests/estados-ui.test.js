import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// Estados da interface do Pix na Loja Certa: carregando, vazio e erro precisam
// existir de verdade na tela, nao so no documento.
const html = readFileSync("index.html", "utf8");
const main = readFileSync("src/main.js", "utf8");
test("estado carregando aparece antes da analise", () => {
  assert.match(main, /carregando a análise local/);
  assert.match(main, /requestAnimationFrame/);
});
test("estado vazio inicial convida a analisar", () => {
  assert.match(html, /Nenhuma análise ainda|vazio/);
});
test("estado de erro e nomeado sem quebrar a tela", () => {
  assert.match(main, /erro ao analisar/);
});
