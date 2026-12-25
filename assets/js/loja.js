
const _ic=(p,cls='ic')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={
 search:_ic('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>','ic ic-md'),
 menu:_ic('<path d="M4 6h16M4 12h16M4 18h16"/>','ic ic-lg'),
 user:_ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-3.8 4-5.5 8-5.5s7.2 1.7 8 5.5"/>','ic ic-lg'),
 cart:_ic('<path d="M3 3h2l2.3 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/><circle cx="10" cy="21" r="1.3"/><circle cx="19" cy="21" r="1.3"/>','ic ic-lg'),
 chevron:_ic('<path d="m6 9 6 6 6-6"/>','ic ic-sm'),
 arrow:_ic('<path d="M5 12h14m-6-6 6 6-6 6"/>','ic ic-sm'),
 whats:_ic('<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20l1.1-4.9A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M9.2 8.3c.3 2.9 3.6 6.2 6.5 6.5l.9-2-2.7-1.1-.9.8a8.2 8.2 0 0 1-2.3-2.3l.8-.9-1.1-2.7z"/>','ic ic-xl'),
 check:_ic('<circle cx="12" cy="12" r="9"/><path d="m8.3 12.4 2.5 2.5 5-5.4"/>','ic ic-md'),
 shield:_ic('<path d="M12 3l7 2.8V11c0 4.8-2.9 8-7 10-4.1-2-7-5.2-7-10V5.8Z"/><path d="m9 11.6 2.2 2.2 3.8-4"/>','ic ic-lg'),
 tag:_ic('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.4"/>','ic ic-lg'),
 truck:_ic('<path d="M2.5 6h11.5v10H2.5zM14 10h3.8l3.2 3.2V16h-7"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/><path d="M8.3 18h6.9M2.5 18h2.2M18.8 18H21"/>','ic ic-lg'),
 return:_ic('<path d="M3 12a9 9 0 1 0 2.8-6.5L3 8"/><path d="M3 3v5h5"/>','ic ic-lg'),
 star:_ic('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.9l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8Z"/>','ic ic-star'),
 flame:_ic('<path d="M12 22c4.1 0 7-2.8 7-7 0-3.1-1.9-5.4-3.5-7.1C14 6.4 13 4.4 13 2c-3 2-5 5-5 8-1-.7-1.7-1.7-2-3.1C5 8.3 4 10.2 4 12.5 4 18.4 7.6 22 12 22Z"/>','ic ic-md'),
 alert:_ic('<path d="M12 3.5 22 20.5H2Z"/><path d="M12 10v4.2"/><circle cx="12" cy="17.4" r=".6" fill="currentColor"/>','ic ic-md'),
 minus:_ic('<path d="M5 12h14"/>','ic ic-md'),
 cartPlus:_ic('<path d="M3 3h2l2.3 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/><circle cx="10" cy="21" r="1.3"/><circle cx="19" cy="21" r="1.3"/><path d="M12 8v6M9 11h6"/>','ic ic-sm'),
 plus:_ic('<path d="M12 5v14M5 12h14"/>','ic ic-md')
};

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
function addAoCarrinho(p,qtdAdd=1,varsSel={}){
 const c=carrinho();const chave=p.slug+JSON.stringify(varsSel);
 const ex=c.find(i=>i.chave===chave);
 if(ex)ex.qtd+=qtdAdd;else c.push({chave,slug:p.slug,nome:p.nome,img:p.imgs[0],preco:p.promo,vars:{...varsSel},qtd:qtdAdd});
 salvarCart(c);
}
function cardAdd(slug,btn){
 const p=PRODS.find(x=>x.slug===slug);if(!p)return;
 if(Object.keys(p.vars).length){location.href='produto.html?p='+encodeURIComponent(slug);return}
 addAoCarrinho(p);
 if(btn){const orig=btn.innerHTML;btn.classList.add('ok');btn.innerHTML=ICON.check+' Adicionado!';
  setTimeout(()=>{btn.classList.remove('ok');btn.innerHTML=orig},1800)}
}
function card(p){const d=desconto(p);const temVars=Object.keys(p.vars).length>0;return `<article class="card">
 ${d?`<span class="selo">-${d}%</span>`:''}<a class="foto" href="produto.html?p=${encodeURIComponent(p.slug)}"><img loading="lazy" src="${esc(p.imgs[0])}" alt="${esc(p.nome)}"></a>
 <div class="info"><a href="produto.html?p=${encodeURIComponent(p.slug)}"><h3>${esc(p.nome)}</h3></a>${p.preco>p.promo?`<div class="antigo">${BRL(p.preco)}</div>`:''}
 <div class="preco">${BRL(p.promo)}</div><div class="parc">${parcela(p)} sem juros</div>
 <div class="pix">${BRL(p.promo*0.95)} no Pix (5% off)</div>
 <div class="card-acoes"><button class="add-cart" data-slug="${esc(p.slug)}" onclick="cardAdd(this.dataset.slug,this)">${ICON.cartPlus} Adicionar ao carrinho</button>
 <a class="ver-prod" href="produto.html?p=${encodeURIComponent(p.slug)}">Ver produto ${ICON.arrow}</a></div></div></article>`}
function layout(titulo){
 document.title=titulo+' - Chiquezada';
 document.body.insertAdjacentHTML('afterbegin',`
 <div class="topbar">FRETE GRÁTIS A PARTIR DE R$250 PARA TODO O BRASIL</div>
 <header><div class="hwrap"><a class="logo" href="index.html"><img src="assets/img/logo.svg" alt="Chiquezada"></a>
 <form class="busca" action="categoria.html"><input name="q" placeholder="Buscar moletom, camiseta, anime…"><button aria-label="Buscar">${ICON.search}</button></form>
 <button class="burger" onclick="document.querySelector('nav').classList.toggle('aberto')" aria-label="Menu">${ICON.menu}</button><div class="icones"><a href="#" title="Minha conta">${ICON.user}</a><a href="carrinho.html" title="Carrinho">${ICON.cart}<span class="badge">0</span></a></div></div>
 <nav><div class="drop"><a href="#">Categorias ${ICON.chevron}</a><div class="menu">
 ${[...MENU,...ANIME].sort().map(c=>`<a href="categoria.html?c=${slugCat(c)}">${c}</a>`).join('')}</div></div>
 ${MENU.map(c=>`<a href="categoria.html?c=${slugCat(c)}">${c}</a>`).join('')}</nav></header>`);
 document.body.insertAdjacentHTML('beforeend',`
 <footer><div class="fwrap"><div><img class="logo-rodape" src="assets/img/logo.svg" alt="Chiquezada">
 <p style="color:#aaa;margin-top:10px">Produtos de anime com qualidade garantida.</p></div>
 <div><h4>Categorias</h4>${MENU.map(c=>`<a href="categoria.html?c=${slugCat(c)}">${c}</a>`).join('')}</div>
 <div><h4>Atendimento</h4><a href="https://wa.me/5586999846614">WhatsApp: 86 99984-6614</a>
 <a href="mailto:contato.chiquezada@gmail.com">contato.chiquezada@gmail.com</a>
 <a href="https://www.instagram.com/chiquezada/">Instagram @chiquezada</a>
 <div class="pags"><span>Pix</span><span>Boleto</span><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Elo</span><span>Hiper</span><span>Diners</span></div></div></div>
 <p class="copy">© Chiquezada · Feito para fãs de anime</p></footer>
 <a class="whats" href="https://wa.me/5586999846614" title="WhatsApp">${ICON.whats}</a>
 <div class="modal" id="modal"><div class="box"><h3>${ICON.check} Produto adicionado ao carrinho!</h3>
 <a href="carrinho.html">Finalizar compra</a><button onclick="document.getElementById('modal').style.display='none'">Continuar comprando</button></div></div>`);
 badge();
}
