# Chiquezada — réplica fora da Yampi (prévia)

Site estático fiel à loja original, gerado do export `../export/produtos-yampi.csv`.

## Abrir a prévia
```bash
cd ~/workspace/chiquezada/site && python3 -m http.server 8791
# http://localhost:8791
```
(Não abrir via file:// — o catálogo é carregado por fetch de `data/produtos.json`.)

## Estrutura
- `index.html` home · `categoria.html?c=Moletons` listagem/busca · `produto.html?p=<slug>` produto
- `carrinho.html` · `checkout.html` (placeholder — gateway a ligar)
- `assets/css/style.css` · `assets/js/loja.js` · `assets/img/` logo+banner locais
- `data/produtos.json` (401 produtos) · `data/gerar-produtos.py` regenera do CSV
- `preview/` screenshots desktop/mobile

Imagens de produto vêm das URLs do CSV (CDN Shopify). Categorias de anime derivadas do nome do produto (CSV só traz tipo + coleção Jujutsu).
