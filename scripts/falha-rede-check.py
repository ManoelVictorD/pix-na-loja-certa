"""Injeção de falha de rede repetível (baseline A132) para pix-na-loja-certa.

Cenário deste produto: a pagina conferida nao pode depender de rede para dar o veredito antes do Pix. Sobe um servidor HTTP local
descartável e simula latência, corte de conexão e timeout, provando
que a degradação é visível e nomeada, nunca sucesso silencioso.
Equivalente gratuito e sem dependência externa ao toxiproxy.

Uso: python3 scripts/falha-rede-check.py
"""

from __future__ import annotations

import http.server
import socket
import sys
import threading
import time
import urllib.error
import urllib.request

TENTATIVAS_MAX = 3


class FalhaDeRedeVisivel(RuntimeError):
    """A falha chega a quem chamou, nomeada, depois do retry limitado."""


class Manipulador(http.server.BaseHTTPRequestHandler):
    cortes_restantes = 2

    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.path == "/latencia":
            time.sleep(0.4)
            corpo = b'{"ok": true, "via": "latencia"}'
        elif self.path == "/corte":
            if Manipulador.cortes_restantes > 0:
                Manipulador.cortes_restantes -= 1
                self.connection.shutdown(socket.SHUT_RDWR)
                self.connection.close()
                return
            corpo = b'{"ok": true, "via": "apos_corte_pix"}'
        elif self.path == "/lento":
            time.sleep(3)
            corpo = b'{"ok": true, "via": "tarde_demais"}'
        else:
            self.send_response(404)
            self.end_headers()
            return
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)


def buscar_com_retry(url: str, timeout: float) -> bytes:
    # Allowlist: este verificador só fala com o servidor local que ele
    # mesmo subiu em 127.0.0.1, nunca com a rede externa.
    if not url.startswith("http://127.0.0.1:"):
        raise FalhaDeRedeVisivel(f"URL fora da allowlist local: {url}")
    ultimo_erro = None
    for tentativa in range(1, TENTATIVAS_MAX + 1):
        # Abridor restrito a HTTP: outro esquema é impossível por
        # construção, além da allowlist conferida acima.
        abridor = urllib.request.OpenerDirector()
        abridor.add_handler(urllib.request.HTTPHandler())
        abridor.add_handler(urllib.request.HTTPDefaultErrorHandler())
        abridor.add_handler(urllib.request.HTTPErrorProcessor())
        try:
            with abridor.open(url, timeout=timeout) as resp:
                return resp.read()
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as erro:
            ultimo_erro = erro
            if tentativa < TENTATIVAS_MAX:
                time.sleep(0.1 * tentativa)
    raise FalhaDeRedeVisivel(f"sem resposta após {TENTATIVAS_MAX} tentativas: {ultimo_erro}")


def main() -> int:
    servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Manipulador)
    porta = servidor.server_address[1]
    threading.Thread(target=servidor.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{porta}"
    falhas = []
    try:
        if b"latencia" not in buscar_com_retry(base + "/latencia", timeout=2):
            falhas.append("latência dentro do limite não entregou")
        if b"apos_corte_pix" not in buscar_com_retry(base + "/corte", timeout=2):
            falhas.append("corte de conexão não foi superado pelo retry")
        inicio = time.monotonic()
        try:
            buscar_com_retry(base + "/lento", timeout=0.5)
            falhas.append("timeout não estourou")
        except FalhaDeRedeVisivel:
            if time.monotonic() - inicio > 5:
                falhas.append("timeout demorou demais para falhar visível")
    finally:
        servidor.shutdown()
        servidor.server_close()
    if falhas:
        for falha in falhas:
            print("ERRO: " + falha)
        return 1
    print("APROVADO: simula latência, corte e timeout com retry limitado e degradação visível.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
