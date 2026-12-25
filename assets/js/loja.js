const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BRL=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const ANIME=['Attack on Titan','Berserk','Bleach','Boku no Hero','Haikyuu','HxH','Jujutsu Kaisen','Kimetsu no Yaiba','Solo Leveling','Tokyo Ghoul'];
const MENU=['Mais vendidos','Mochilas','Calças','Camisetas','Moletons','Ofertas da Semana','Acessórios'];
let PRODS=[];
async function carregar(){if(!PRODS.length)PRODS=await(await fetch('data/produtos.json')).json();return PRODS}
const slugCat=c=>encodeURIComponent(c);
function carrinho(){try{return JSON.parse(localStorage.getItem('chiquezada_cart')||'[]')}catch{return[]}}
function salvarCart(c){localStorage.setItem('chiquezada_cart',JSON.stringify(c));badge()}
function badge(){const n=carrinho().reduce((s,i)=>s+i.qtd,0);document.querySelectorAll('.badge').forEach(b=>b.textContent=n)}
function desconto(p){return p.preco>p.promo?Math.round((1-p.promo/p.preco)*100):0}
function parcela(p){const n=Math.min(18,Math.max(1,Math.floor(p.promo/9.9)));return `${n}x de ${BRL(p.promo/n)}`}
function card(p){const d=desconto(p);return `<a class="card" href="produto.html?p=${encodeURIComponent(p.slug)}">
 ${d?`<span class="selo">-${d}%</span>`:''}<img loading="lazy" src="${esc(p.imgs[0])}" alt="${esc(p.nome)}">
 <div class="info"><h3>${esc(p.nome)}</h3>${p.preco>p.promo?`<div class="antigo">${BRL(p.preco)}</div>`:''}
 <div class="preco">${BRL(p.promo)}</div><div class="parc">${parcela(p)} sem juros</div>
 <div class="parc">${BRL(p.promo*0.95)} no Pix (5% off)</div></div></a>`}
function layout(titulo){
 document.title=titulo+' - Chiquezada';
 document.body.insertAdjacentHTML('afterbegin',`
 <div class="topbar">FRETE GRÁTIS A PARTIR DE R$250 PARA TODO O BRASIL</div>
 <header><div class="hwrap"><a class="logo" href="index.html"><img src="assets/img/logo.png" alt="Chiquezada"></a>
 <form class="busca" action="categoria.html"><input name="q" placeholder="Buscar produto"><button>🔍</button></form>
 <div class="icones"><a href="#" title="Minha conta">👤</a><a href="carrinho.html" title="Carrinho">🛒<span class="badge">0</span></a></div></div>
 <nav><div class="drop"><a href="#">Categorias ▾</a><div class="menu">
 ${[...MENU,...ANIME].sort().map(c=>`<a href="categoria.html?c=${slugCat(c)}">${c}</a>`).join('')}</div></div>
 ${MENU.map(c=>`<a href="categoria.html?c=${slugCat(c)}">${c}</a>`).join('')}</nav></header>`);
 document.body.insertAdjacentHTML('beforeend',`
 <footer><div class="fwrap"><div><img src="assets/img/logo.png" height="40" alt="Chiquezada">
 <p style="color:#aaa;margin-top:10px">Produtos de anime com qualidade garantida.</p></div>
 <div><h4>Categorias</h4>${MENU.map(c=>`<a href="categoria.html?c=${slugCat(c)}">${c}</a>`).join('')}</div>
 <div><h4>Atendimento</h4><a href="https://wa.me/5586999846614">WhatsApp: 86 99984-6614</a>
 <a href="mailto:contato.chiquezada@gmail.com">contato.chiquezada@gmail.com</a>
 <a href="https://www.instagram.com/lojachiquezada/">Instagram @lojachiquezada</a>
 <div class="pags"><span>Pix</span><span>Boleto</span><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Elo</span><span>Hiper</span><span>Diners</span></div></div></div>
 <p style="text-align:center;color:#666;margin-top:30px;font-size:13px">© Chiquezada</p></footer>
 <a class="whats" href="https://wa.me/5586999846614" title="WhatsApp">💬</a>
 <div class="modal" id="modal"><div class="box"><h3>Produto adicionado ao carrinho! 🎉</h3>
 <a href="carrinho.html">Finalizar compra</a><button onclick="document.getElementById('modal').style.display='none'">Continuar comprando</button></div></div>`);
 badge();
}
