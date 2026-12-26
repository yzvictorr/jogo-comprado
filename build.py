"""Gera o jogo a partir de src/:
  docs/index.html   -> site (Vercel)
  server/worker.js  -> servidor das salas (Cloudflare Workers + Durable Objects)
Uso: python build.py
"""
import os, shutil
D = os.path.dirname(os.path.abspath(__file__))
src = lambda f: open(os.path.join(D, 'src', f), encoding='utf-8').read().replace('if (typeof module !== "undefined")', 'if (false)')
def grava(p, s):
    os.makedirs(os.path.dirname(os.path.join(D, p)), exist_ok=True)
    open(os.path.join(D, p), 'w', encoding='utf-8', newline='\n').write(s)
NOME, PASSO = 'Traíra FC', 250
DADOS = ['clubes.js', 'casos.js', 'comprado-dados.js']
REGRAS = ['comprado.js', 'rebaixados.js', 'engine.js', 'server.js']
TELAS = ['sede.js', 'itens.js', 'app.js', 'comprado-telas.js', 'replay.js', 'inicio.js']
marcas = 'const LOGO = `' + src('logo.svg').strip() + '`, MARCA = `' + src('marca.svg').strip() + '`;\n'
js = '\n'.join([marcas] + [src(f) for f in ['jogo.js'] + DADOS + ['base.js'] + TELAS + ['volta.js']]) + '\nliga();'
grava('docs/index.html', src('head.html') + '<style>' + src('estilo.css') + '</style></head><body>\n<div id="app"></div><div id="cena"></div><div id="toast" role="status"></div>\n<script src="config.js"></script>\n<script>\n' + js + '\n</script></body></html>\n')
grava('server/worker.js', '// GERADO pelo build.py a partir de src/. Não edite aqui.\nconst NOME = "%s", PASSO = %d;\n' % (NOME, PASSO) + '\n'.join(src(f) for f in DADOS + REGRAS))
for f in os.listdir(os.path.join(D, 'src', 'icons')):
    shutil.copy(os.path.join(D, 'src', 'icons', f), os.path.join(D, 'docs', f))
shutil.copy(os.path.join(D, 'src', 'logo.svg'), os.path.join(D, 'docs', 'icon.svg'))
print('ok: docs/index.html, server/worker.js')
