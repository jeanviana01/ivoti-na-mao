const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
const search = document.querySelector('#search');
const deliveryAddress = document.querySelector('#delivery-address');
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl = cents => (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const clockSegments = ['abcedf','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abfgcd'];
function digitalHours(opens,closes) {
  const digits=Array.from(opens+'–'+closes,char=>{
    const lit=clockSegments[char];
    if (!lit) return `<span class="clock-${char===':'?'colon':'dash'}"></span>`;
    return `<span class="clock-digit">${Array.from(lit,segment=>`<i class="clock-segment segment-${segment}"></i>`).join('')}</span>`;
  }).join('');
  return `<span class="digital-hours" role="img" aria-label="Das ${opens} às ${closes}"><span class="clock-display" aria-hidden="true">${digits}</span></span>`;
}
function storeAvailability(store) {
  const {opens,closes}=schedules[store.template||store.id];
  const open=isOpen(store);
  return `<span class="store-hours"><strong class="availability ${open?'is-open':'is-closed'}">${open?'Aberta agora':'Fechada agora'}</strong>${digitalHours(opens,closes)}</span>`;
}
let page='home', category='', shop='campo', panelShop='campo', term='', checkoutShop='', addressFromCart=false, timer, onlyOpen=false, deliveryMode='delivery';
const substitutionLabels={none:'Não substituir',ask:'Me consulte antes de trocar'};
const button = (action,label,id='',variant='secondary',disabled=false,accessibleLabel='') => `<button type="button" class="${variant}" data-action="${action}" data-id="${escape(id)}" ${disabled?'disabled':''} ${accessibleLabel?`aria-label="${escape(accessibleLabel)}"`:''}>${label}</button>`;
const field = (label,name,value='',options='') => `<label class="field">${label}<input name="${name}" value="${escape(value)}" ${options}></label>`;
function toast(message) {
  document.querySelector('#toast').textContent=message;
  clearTimeout(timer);
  timer=setTimeout(()=>document.querySelector('#toast').textContent='',3200);
}
function modal(title, body) {
  delete dialog.dataset.view;
  document.querySelector('#dialog-content').innerHTML=`<div class="row"><h2 id="dialog-title">${title}</h2><button type="button" class="close" data-action="close" aria-label="Fechar">×</button></div>${body}`;
  if (!dialog.open) dialog.showModal();
}
function storeCard(store) {
  const cover=store.cover;
  const coverStyle=cover
    ? `--cover-photo:url('assets/lojas-ivoti-${cover.sheet}.png');--cover-x:${cover.x}%;--cover-y:${cover.y}%`
    : `background-image:url('https://images.unsplash.com/photo-${store.photo}?auto=format&fit=crop&w=640&q=80')`;
  return `<article class="store-tile"><button class="store" data-action="store" data-id="${store.id}">
    <span class="cover${cover?' cover-catalog':''}" style="${coverStyle}"><b>${store.icon} ${store.category}</b></span>
    <span class="store-body"><h3>${store.name}</h3><small>${store.district} · ${store.city}</small>${storeAvailability(store)}<span class="store-meta">Ver produtos <span class="store-arrow" aria-hidden="true">↗</span></span></span>
  </button>${favoriteButton('stores',store.id,store.name)}</article>`;
}
const catalogPhotos = new Map(seed.slice(0,20).map((product,index)=>{
  const firstSheet=index<12;
  const tile=firstSheet?index:index-12;
  return [product.id,{
    sheet:firstSheet?'mercearia':'variedades',
    x:(tile%4)*100/3,
    y:Math.floor(tile/4)*100/(firstSheet?2:1),
    height:firstSheet?300:200
  }];
}));
for (const [variant,original] of [['P125','P101'],['P126','P102'],['P127','P117']]) {
  catalogPhotos.set(variant,catalogPhotos.get(original));
}
function quantityControl(product,count) {
  return `<span class="quantity">${button('minus','−',product.id,'secondary',false,'Diminuir quantidade de '+product.name)}<span aria-label="Quantidade">${count}</span>${button('plus','+',product.id,'secondary',count>=product.stock,'Aumentar quantidade de '+product.name)}</span>`;
}
function favoriteButton(group,id,name) {
  const saved=state.favorites?.[group]?.includes(id);
  return button(group==='stores'?'favorite-store':'favorite-product',saved?'♥':'♡',id,
    'favorite-button'+(saved?' is-favorite':''),false,(saved?'Remover dos favoritos: ':'Salvar nos favoritos: ')+name);
}
function productPhoto(p) {
  const photo=catalogPhotos.get(p.photoSource||p.id);
  return photo
    ? `<span class="product-photo" role="img" aria-label="Foto ilustrativa de ${escape(p.name)}" style="--photo:url('assets/produtos-${photo.sheet}.png');--photo-x:${photo.x}%;--photo-y:${photo.y}%;--photo-height:${photo.height}%"></span>`
    : `<span class="emoji" aria-hidden="true">${escape(p.icon)}</span>`;
}
function unitPrice(product) {
  const pack=normalized(product.pack).replace(',','.').replace(/×| x /g,' x ');
  const measure=pack.match(/(\d+(?:\.\d+)?)\s*(kg|ml|g|l)\b/);
  const units=pack.match(/(?:com\s+)?(\d+)\s*(?:unidades?|x)\b/);
  const count=units?Number(units[1]):1;
  if (measure) {
    const [,value,unit]=measure;
    const amount=Number(value)*count/(unit==='g'||unit==='ml'?1000:1);
    return amount>0?brl(product.price/amount)+' / '+(unit==='kg'||unit==='g'?'kg':'L'):'';
  }
  if (count>0 && (units || /^unidade\b/.test(pack))) return brl(product.price/count)+' / un.';
  return '';
}
function productDetails(id) {
  const product=productFor(id);
  if (!product) return;
  const comparison=unitPrice(product);
  const count=state.carts[product.store]?.[id]||0;
  modal(escape(product.name),`<div class="detail-product">${productPhoto(product)}<dl>
    <div><dt>Marca</dt><dd>${escape(product.brand)}</dd></div><div><dt>Embalagem</dt><dd>${escape(product.pack)}</dd></div>
    <div><dt>Loja</dt><dd>${escape(storeFor(product.store).name)}</dd></div></dl>
    <div class="row"><div><strong>${brl(product.price)}</strong>${comparison?`<br><small>${comparison}</small>`:''}</div>
    ${count?quantityControl(product,count):button('add',product.stock?'Adicionar':'Sem estoque',id,'primary',!product.stock)}</div></div>`);
  dialog.dataset.view='product';
  dialog.dataset.product=id;
}
function productCard(p, showStore=false) {
  const count=state.carts[p.store]?.[p.id]||0;
  const remaining=Math.max(0,p.stock-count);
  const soldOut=remaining===0;
  const stockMessage=p.stock<=0?'Sem estoque':soldOut?'Limite do estoque':'';
  const stockNote=soldOut&&p.stock>0
    ? count>p.stock?'O estoque mudou. Ajuste a quantidade no carrinho.':'Todas as unidades já estão no seu carrinho.'
    : remaining>0&&remaining<=3?'Resta'+(remaining===1?' 1 unidade':'m '+remaining+' unidades')+(count?' fora do carrinho.':'.'):'';
  const visual=button('details',productPhoto(p),p.id,'product-preview',false,'Ver detalhes de '+p.name);
  return `<article class="product${soldOut?' sold-out':''}"><div class="product-media">${visual}${favoriteButton('products',p.id,p.name)}${stockMessage?`<span class="stock-ribbon">${stockMessage}</span>`:''}</div><h3>${escape(p.name)}</h3><small>${escape(p.brand)} · ${escape(p.pack)}</small>${showStore?`<small class="product-store">${escape(storeFor(p.store).name)}</small>`:''}
    ${stockNote?`<p class="stock-note${soldOut?' stock-note-limit':''}">${stockNote}</p>`:''}<div class="row product-buy"><strong>${brl(p.price)}</strong>${count?quantityControl(p,count):soldOut?'':button('add','Adicionar',p.id,'primary',false,'Adicionar '+p.name)}</div></article>`;
}

function searchWords(value) {
  return normalized(value).split(/[^a-z0-9]+/).filter(Boolean);
}
function similarWord(a,b) {
  if (a===b) return true;
  if (Math.min(a.length,b.length)<3 || Math.abs(a.length-b.length)>1) return false;
  const [shorter,longer]=a.length<=b.length?[a,b]:[b,a];
  let index=0;
  while (index<shorter.length && shorter[index]===longer[index]) index++;
  if (shorter.length!==longer.length) return shorter.slice(index)===longer.slice(index+1);
  return shorter.slice(index+1)===longer.slice(index+1)
    || (shorter[index]===longer[index+1] && shorter[index+1]===longer[index] && shorter.slice(index+2)===longer.slice(index+2));
}
function renderHome() {
  const city=deliveryCity();
  const cityStores=activeStores.filter(store=>store.city===city);
  const citySections=sections.filter(item=>cityStores.some(store=>store.category===item.name));
  const section=citySections.find(item=>item.name===category);
  const query=normalized(term);
  const time=salesHours.format(new Date());
  const available=cityStores.filter(store=>(!section || store.category===section.name) && (!onlyOpen || isOpen(store,time)));
  const filtered=available.filter(store=>!query || normalized(store.name+' '+store.category).includes(query));
  const words=searchWords(query);
  const catalog=words.length?available.flatMap(store=>state.products.filter(p=>p.store===store.id)):[];
  const products=catalog.filter(p=>{
    const text=normalized(p.name+' '+p.brand+' '+p.pack);
    return words.every(word=>text.includes(word));
  });
  const suggestions=query&&!filtered.length&&!products.length
    ? catalog.map(product=>({product,score:words.filter(word=>searchWords(product.name).some(candidate=>similarWord(word,candidate))).length}))
      .filter(match=>match.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(match=>match.product)
    : [];
  main.innerHTML=`${query||section?'':`<section class="hero" data-motion><div class="hero-orbit" aria-hidden="true"></div><div class="hero-grain" aria-hidden="true"></div><div class="hero-copy"><span class="eyebrow">COMÉRCIO LOCAL · IVOTI, RS</span><h1><span>Ivoti inteira</span><em>a um toque.</em></h1><p>Compre nas lojas de Ivoti e receba tudo no endereço que escolher.</p></div><div class="hero-scene" aria-hidden="true"><div class="scene-frame"></div><div class="market-photo"></div><div class="scene-coin">✿</div><div class="scene-label"><span>✿</span><div><strong>Ivoti, RS</strong><small>Cidade das Flores</small></div></div></div></section>`}
    <section class="section storefront ${section?'is-segment theme-'+section.theme:''}" id="city-results" aria-labelledby="catalog-heading">
    <h2 id="catalog-heading">${query?'Resultados da busca':'Lojas em Ivoti'}</h2>
    ${citySections.length?`<div class="chips category-tabs" role="group" aria-label="Categorias de lojas">${citySections.map(tab=>button('category',tab.icon+' '+tab.name,tab.name,'chip theme-'+tab.theme+(section?.name===tab.name?' active':''))).join('')}</div>`:''}
    <div class="catalog-filters"><label><input id="only-open" type="checkbox" ${onlyOpen?'checked':''}> Abertas agora</label>${fulfillmentControl()}</div>
    ${products.length?`<h3 class="results-label">Produtos</h3><div class="grid product-grid">${products.map(p=>productCard(p,true)).join('')}</div>`:''}
    ${filtered.length?`${query?'<h3 class="results-label">Lojas</h3>':''}<div class="grid segment-grid">${filtered.map(storeCard).join('')}</div>`:''}
    ${suggestions.length?`<h3 class="results-label">Produtos parecidos</h3><div class="grid product-grid">${suggestions.map(p=>productCard(p,true)).join('')}</div>`:''}
    ${(!cityStores.length||(!filtered.length&&!products.length&&!suggestions.length))?`<p class="notice">${cityStores.length?(onlyOpen?'Nenhuma loja aberta com esses filtros.':'Nenhum resultado. Tente buscar pelo nome do produto, da marca ou da loja.'):'Ainda não há lojas cadastradas nesta cidade.'}</p>`:''}
    </section>`;
}
function renderStore() {
  const store=storeFor(shop);
  const section=sections.find(item=>item.name===store.category);
  main.innerHTML=`<section class="screen store-screen theme-${section.theme}">${button('category','← '+section.name,section.name,'back')}<div class="segment-banner"><div><h1>${store.name}</h1><p>${store.category} · ${store.district}</p></div><span aria-hidden="true">${section.icon}</span></div><div class="store-detail-hours">${storeAvailability(store)}</div><div class="grid segment-grid">${state.products.filter(p=>p.store===shop).map(p=>productCard(p)).join('')}</div></section>`;
}
const orderTime = iso => new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'}).format(new Date(iso));
function updateOrderStatus(order,status) {
  order.status=status;
  (order.milestones ||= {})[status]=new Date().toISOString();
}
function orderCard(order, merchant=false) {
  const phases=orderSteps(order);
  const position=phases.indexOf(order.status);
  const next=phases[position+1];
  return `<article class="box"><div class="row"><h3>Pedido #${order.number} · ${storeFor(order.store).name}</h3><span class="status">${order.status}</span></div>
    <p class="muted">${escape(order.date)} · ${order.fulfillment==='pickup'?'Retirada na loja':escape(order.address.type)+' · '+escape(addressText(order.address))}</p>
    ${order.substitution?`<p><small>Substituições: ${substitutionLabels[order.substitution]}</small></p>`:''}
    ${merchant?`<p>${escape(order.customer.name)} · WhatsApp ${escape(order.customer.phone)}</p>${order.status==='Em separação'?'<p class="muted"><small>Se faltar algum item, combine com o cliente pelo WhatsApp antes de concluir a separação.</small></p>':''}`:`<ol class="order-timeline" aria-label="Andamento do pedido">${phases.map((step,i)=>`<li class="${i<=position?'reached':''}" ${i===position?'aria-current="step"':''}><span>${i<position?'✓':i+1}</span>${step}${order.milestones?.[step]?`<small>${orderTime(order.milestones[step])}</small>`:''}</li>`).join('')}</ol>`}
    ${order.items.map(item=>`<div class="line row"><span>${merchant&&order.status==='Em separação'?`<label class="pick-item"><input type="checkbox" data-pick-order="${order.number}" value="${escape(item.id)}" ${order.picked?.includes(item.id)?'checked':''}> Separado</label>`:''}<strong>${item.count} × ${escape(item.name)}</strong><br><small>${escape(item.brand)} · ${escape(item.pack)} · ${escape(item.id)}</small></span><span>${brl(item.count*item.price)}</span></div>`).join('')}
    <div class="line row"><strong>Total ${brl(order.total)}</strong><span>${order.fulfillment==='pickup'?'Retirada na loja':'Entrega '+brl(order.fee)}</span></div>
    ${order.driver?`<p>Entrega por ${escape(order.driver)} · ${escape(order.vehicle)}</p>`:''}
    ${merchant&&next?button('advance',next==='Saiu para entrega'?'Selecionar entrega':next,order.number,'primary'):''}
    ${!merchant&&activeStores.includes(storeFor(order.store))?button('reorder','Pedir novamente',order.number):''}</article>`;
}
function toggleFavorite(group,id) {
  const favorites=(state.favorites ||= {stores:[],products:[]});
  const items=favorites[group];
  if (items.includes(id)) favorites[group]=items.filter(item=>item!==id);
  else items.push(id);
  save();
  render();
}
function renderFavorites() {
  const savedStores=activeStores.filter(store=>state.favorites?.stores?.includes(store.id));
  const catalog=state.products.filter(product=>activeStores.includes(storeFor(product.store)));
  const savedProducts=catalog.filter(product=>state.favorites?.products?.includes(product.id));
  const bought=new Set([...state.orders].reverse().flatMap(order=>order.items.map(item=>item.id)));
  const recent=[...bought].map(productFor).filter(product=>catalog.includes(product));
  main.innerHTML=`<section class="screen"><h1>Favoritos</h1>
  <h2 class="results-label">Lojas salvas</h2>${savedStores.length?`<div class="grid">${savedStores.map(storeCard).join('')}</div>`:'<p class="muted">Toque no coração de uma loja para salvá-la.</p>'}
  <h2 class="results-label">Produtos salvos</h2>${savedProducts.length?`<div class="grid">${savedProducts.map(product=>productCard(product,true)).join('')}</div>`:'<p class="muted">Toque no coração de um produto para salvá-lo.</p>'}
  <h2 class="results-label">Compre de novo</h2>${recent.length?`<div class="grid">${recent.map(product=>productCard(product,true)).join('')}</div>`:'<p class="muted">Seus produtos comprados vão aparecer aqui.</p>'}</section>`;
}
function render() {
  const address=selectedAddress();
  deliveryAddress.textContent=address && normalized(address.city)===normalized(deliveryCity())
    ? address.type+' · '+address.district
    : 'Adicionar endereço';
  const count=activeStores.flatMap(store=>entries(store.id)).reduce((sum,[,qty])=>sum+qty,0);
  document.querySelector('#count').textContent=count;
  document.querySelector('#cart-dock').hidden=!count || page==='panel';
  document.querySelector('#cart-dock-summary').textContent=count+' '+(count===1?'item':'itens')+' · '+brl(activeStores.reduce((sum,store)=>sum+total(store.id),0));
  if (page==='home') return renderHome();
  if (page==='store') return renderStore();
  if (page==='favorites') return renderFavorites();
  if (page==='orders') {
    main.innerHTML=`<section class="screen">${button('home','← Continuar comprando','','back')}<h1>Meus pedidos</h1><div class="stack">${[...state.orders].reverse().map(o=>orderCard(o)).join('')||'<p class="notice">Você ainda não fez pedidos.</p>'}</div></section>`;
    return;
  }
  const orders=state.orders.filter(o=>o.store===panelShop).reverse();
  const products=state.products.filter(p=>p.store===panelShop);
  main.innerHTML=`<section class="screen">${button('home','← Voltar ao shopping','','back')}<h1>Área da loja</h1><p class="muted">Painel de demonstração</p>
    <label class="field" style="max-width:330px">Empresa<select id="panel-shop">${activeStores.map(s=>`<option value="${s.id}" ${s.id===panelShop?'selected':''}>${s.name} · ${s.city}</option>`).join('')}</select></label>
    <h2 style="margin:24px 0 10px">Pedidos</h2><div class="stack">${orders.map(o=>orderCard(o,true)).join('')||'<p class="notice">Ainda não há pedidos nesta loja.</p>'}</div>
    <div class="row" style="margin:24px 0 10px"><h2>Catálogo e estoque</h2>${button('edit','Novo produto','','primary')}</div>
    <div class="stack">${products.map(p=>`<div class="box row"><div><strong>${escape(p.name)}</strong><br><small>${escape(p.brand)} · ${escape(p.pack)} · ${brl(p.price)}</small></div><span>${p.stock} em estoque</span>${button('edit','Editar',p.id)}</div>`).join('')}</div></section>`;
}
function profile(editId='') {
  const customer=state.profile;
  const address=customer.addresses.find(a=>a.id===editId);
  modal('Cadastro e endereços',`<p class="muted">Use dados fictícios nesta demonstração.</p><div class="stack">${customer.addresses.map(a=>`<div class="box">
    <div class="row"><strong>${escape(a.type)} ${a.id===customer.active?'· Selecionado':''}</strong>${button('edit-address','Editar',a.id)}</div><p>${escape(addressText(a))}</p>${a.id===customer.active?'':button('choose-address','Usar este endereço',a.id)}</div>`).join('')}</div>
    <form class="form" id="profile-form" data-id="${escape(editId)}"><h3>${address?'Editar endereço':'Adicionar endereço'}</h3>
    ${field('Nome','name',customer.name,'required maxlength="100" autocomplete="name"')}
    ${field('WhatsApp com DDD','phone',customer.phone,'required type="tel" maxlength="22" autocomplete="tel"')}
    <div class="split"><label class="field">Tipo de endereço<select name="type">${['Casa','Empresa','Trabalho'].map(t=>`<option ${address?.type===t?'selected':''}>${t}</option>`).join('')}</select></label>
    ${field('Cidade','city',deliveryCity(),'readonly')}</div>
    <div class="split">${field('Rua','street',address?.street,'required maxlength="120"')}${field('Número','number',address?.number,'required maxlength="20"')}</div>
    <div class="split">${field('Bairro','district',address?.district,'required maxlength="80"')}${field('Complemento','extra',address?.extra,'maxlength="80"')}</div>
    <button class="primary">Salvar endereço</button></form>`);
  dialog.dataset.view='address';
}
function fulfillmentControl() {
  return `<label class="fulfillment-control">Tipo de entrega <select data-fulfillment>
    <option value="pickup" ${deliveryMode==='pickup'?'selected':''}>Vou buscar</option>
    <option value="delivery" ${deliveryMode==='delivery'?'selected':''}>Entregar</option>
  </select></label>`;
}
function pickupContact() {
  modal('Contato para retirada',`<form class="form" id="pickup-contact-form">
    ${field('Nome','name',state.profile.name,'required maxlength="100" autocomplete="name"')}
    ${field('WhatsApp com DDD','phone',state.profile.phone,'required type="tel" maxlength="22" autocomplete="tel"')}
    <button class="primary">Salvar contato</button>
  </form>`);
  dialog.dataset.view='pickup-contact';
}
function cart() {
  addressFromCart=false;
  const address=selectedAddress();
  const pickup=deliveryMode==='pickup';
  const shoppingStores=activeStores.filter(store=>entries(store.id).length);
  const orders=shoppingStores.map(s=>{
    const fee=pickup?0:deliveryFee(s,address);
    const subtotal=total(s.id);
    return `<section class="box cart-order"><div class="row"><h3>${s.name}</h3></div>
    ${entries(s.id).map(([key,count])=>{const p=productFor(key);return `<div class="row line"><div><strong>${escape(p.name)}</strong><br><small>${escape(p.brand)} · ${escape(p.pack)} · ${brl(p.price)}</small></div>
      ${quantityControl(p,count)}</div>`;}).join('')}
    <div class="line cart-order-cost"><div class="row"><span>Subtotal</span><span>${brl(subtotal)}</span></div>
    ${fee===null?'<p class="muted">Selecione um endereço para calcular o frete.</p>':`${pickup?'<div class="row"><span>Retirada na loja</span><span>Sem frete</span></div>':`<div class="row"><span>Frete desta loja</span><span>${brl(fee)}</span></div>`}
    <div class="row"><strong>Total do pedido</strong><strong>${brl(subtotal+fee)}</strong></div>`}</div>
    <div class="row cart-order-actions">${button('checkout','Revisar pedido',s.id,'primary')}${button('clear-items','Zerar itens',s.id,'secondary clear-items',false,'Zerar itens de '+s.name)}</div></section>`;
  }).join('');
  modal('Meu carrinho',orders
    ? `<section class="checkout-section cart-address">${fulfillmentControl()}${pickup?'<p>Você vai buscar os produtos em cada loja.</p>':`<div class="row"><div><h3>Entregar em</h3><small>${address?`${escape(address.type)} · ${escape(addressText(address))}`:'Escolha um endereço para calcular o frete.'}</small></div>
    ${button('cart-address',address?'Trocar endereço':'Selecionar endereço')}</div>`}</section>${shoppingStores.length>1?`<p class="notice">Você tem ${shoppingStores.length} pedidos. Cada loja prepara seu pedido separadamente.</p>`:''}<div class="stack">${orders}</div>`
    : '<p class="muted">Seu carrinho está vazio.</p>');
  dialog.dataset.view='cart';
}
function chooseCartRemovals(storeId) {
  const store=storeFor(storeId);
  const items=entries(storeId);
  if (!activeStores.includes(store) || !items.length) return cart();
  modal('Zerar itens',`<p class="muted">Marque os produtos que quer retirar da compra em <strong>${escape(store.name)}</strong>.</p>
    <form class="form" id="clear-items-form" data-id="${escape(storeId)}">
      <label class="clear-item clear-item-all"><input type="checkbox" name="all"><strong>Selecionar todos</strong></label>
      <fieldset class="clear-item-list"><legend>Produtos do carrinho</legend>
        ${items.map(([id,count])=>`<label class="clear-item line"><input type="checkbox" name="product" value="${escape(id)}"><span>${escape(productFor(id).name)}</span><small>${count} ${count===1?'unidade':'unidades'}</small></label>`).join('')}
      </fieldset>
      <div class="form-actions row">${button('cart','← Voltar ao carrinho','','back')}<button class="primary remove-selected" type="submit" disabled>Remover selecionados</button></div>
    </form>`);
  dialog.dataset.view='cart-removals';
}
function checkout(id) {
  checkoutShop=id;
  const address=selectedAddress();
  const store=storeFor(id);
  const pickup=deliveryMode==='pickup';
  const fee=pickup?0:deliveryFee(store,address);
  const validAddress=fee!==null;
  const hasContact=Boolean(state.profile.name && state.profile.phone);
  const subtotal=total(id);
  const items=entries(id);
  const needsAdjustment=items.some(([key,count])=>count>productFor(key).stock);
  modal('Finalizar pedido',`<p class="checkout-store">${store.name}</p>
    <section class="checkout-section">${fulfillmentControl()}</section>
    ${pickup?`<section class="checkout-section"><div class="row"><h3>Retirada na loja</h3>${button('pickup-contact',hasContact?'Editar contato':'Adicionar contato')}</div><p>${escape(store.name)} · ${escape(store.district)}, ${escape(store.city)}</p>
    ${hasContact?`<small>${escape(state.profile.name)} · WhatsApp ${escape(state.profile.phone)}</small>`:'<small>Informe seu nome e WhatsApp para a loja avisar quando o pedido estiver pronto.</small>'}</section>`:`<section class="checkout-section"><div class="row"><h3>Endereço de entrega</h3>${validAddress?button('edit-address','Editar endereço',address.id):button('profile','Adicionar endereço')}</div>
    ${validAddress?`<p>${escape(address.type)} · ${escape(addressText(address))}<br><small>WhatsApp ${escape(state.profile.phone)}</small></p>`:'<p>Escolha um endereço de entrega em Ivoti.</p>'}</section>`}
    <section class="checkout-section"><h3>Itens do pedido</h3>
    ${items.map(([key,count])=>{
      const p=productFor(key);
      const changed=count>p.stock;
      return `<div class="line checkout-item${changed?' checkout-item-warning':''}"><div class="row"><div><strong>${escape(p.name)}</strong><br><small>${escape(p.brand)} · ${escape(p.pack)}</small></div>
      ${quantityControl(p,count)}<strong>${brl(p.price*count)}</strong></div>
      ${changed?`<div class="row stock-adjustment"><span>${p.stock?'Disponível agora: '+p.stock+(p.stock===1?' unidade.':' unidades.'):'Este item ficou sem estoque.'}</span>${button('adjust-stock',p.stock?'Ajustar para '+p.stock:'Remover item',key)}</div>`:''}</div>`;
    }).join('')||'<p>Nenhum item no pedido.</p>'}
    </section><section class="checkout-section checkout-totals"><div class="row"><span>Subtotal</span><strong>${brl(subtotal)}</strong></div>
    ${validAddress?`<div class="row"><span>${pickup?'Retirada na loja':'Frete'}</span><strong>${pickup?'Sem frete':brl(fee)}</strong></div>
    <div class="line row"><strong>Total</strong><strong class="checkout-total">${brl(subtotal+fee)}</strong></div>`:'<p class="muted">Selecione um endereço para calcular o frete.</p>'}</section>
    <p class="muted"><small>Se faltar algum produto durante a separação, a loja vai falar com você pelo WhatsApp informado.</small></p>
    <div class="form-actions row">${button('cart','← Voltar ao carrinho','','back')}${button('place','Enviar pedido',id,'primary',!validAddress||(pickup&&!hasContact)||!items.length||needsAdjustment)}</div>`);
}
function reorder(order) {
  const store=storeFor(order?.store);
  if (!activeStores.includes(store)) return;
  const basket=state.carts[store.id] ||= {};
  let added=0;
  let requested=0;
  for (const item of order.items) {
    requested+=item.count;
    const current=productFor(item.id);
    if (current?.store!==store.id) continue;
    const quantity=basket[current.id]||0;
    const available=Math.min(item.count,Math.max(0,current.stock-quantity));
    if (!available) continue;
    basket[current.id]=quantity+available;
    added+=available;
  }
  if (!added) return toast('Não há unidades disponíveis para acrescentar ao carrinho.');
  save();
  render();
  checkout(store.id);
  if (added<requested) toast('Parte dos itens estava indisponível. Confira as quantidades antes de enviar.');
}
function editProduct(id) {
  const p=productFor(id);
  modal(p?'Editar produto':'Novo produto',`<form class="form" id="product-form" data-id="${escape(id)}">
    ${field('Nome do produto','name',p?.name,'required maxlength="100"')}
    ${field('Marca','brand',p?.brand,'required maxlength="80"')}
    ${field('Embalagem e unidade de venda','pack',p?.pack,'required maxlength="80"')}
    <div class="split">${field('Preço em reais','price',p?p.price/100:'','type="number" min="0.01" max="100000" step="0.01" required')}
    ${field('Quantidade em estoque','stock',p?.stock,'type="number" min="0" max="100000" step="1" required')}</div>
    <button class="primary">Salvar produto</button></form>`);
}
function assign(order) {
  modal('Selecionar entrega',`<form class="form" id="delivery-form" data-id="${order.number}">
    <label class="field">Entregador<select name="driver" required>${storeFor(order.store).drivers.map(d=>`<option>${d}</option>`).join('')}</select></label>
    <label class="field">Veículo<select name="vehicle" required><option>Moto</option><option>Carro</option></select></label>
    <button class="primary">Despachar pedido</button></form>`);
}
function changeQuantity(id, delta) {
  const product=productFor(id);
  const action=document.activeElement?.dataset.action;
  const wasFocused=document.activeElement?.dataset.id===id;
  const basket=state.carts[product.store] ||= {};
  const count=(basket[id]||0)+delta;
  if (delta>0 && count>product.stock) return toast('Quantidade acima do estoque disponível.');
  if (count<=0) delete basket[id];
  else basket[id]=count;
  save();
  render();
  if (dialog.open && dialog.dataset.view==='product') productDetails(id);
  else if (dialog.open && checkoutShop) checkout(checkoutShop);
  else if (dialog.open) cart();
  else if (delta>0) toast('Produto adicionado ao carrinho.');
  if (wasFocused) {
    const scope=dialog.open?dialog:main;
    const controls=[...scope.querySelectorAll('button[data-id]:enabled')].filter(control=>control.dataset.id===id);
    const preferred=action==='add'&&count>0?'plus':action;
    (controls.find(control=>control.dataset.action===preferred)||controls[0])?.focus({preventScroll:true});
  }
  if (delta>0 && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.querySelector('#count').animate([{transform:'scale(1)'},{transform:'scale(1.24)'},{transform:'scale(1)'}],{duration:260});
    document.querySelector('#cart-dock-summary').animate([{opacity:.55},{opacity:1}],{duration:260});
  }
}
function adjustStock(id) {
  const product=productFor(id);
  if (!product || product.store!==checkoutShop) return;
  const basket=state.carts[product.store];
  if (!basket || basket[id]<=product.stock || !basket[id]) return;
  if (product.stock>0) basket[id]=product.stock;
  else delete basket[id];
  save();
  render();
  checkout(product.store);
  toast(product.stock?'Quantidade ajustada ao estoque disponível.':'Item sem estoque removido.');
}
function place(id) {
  const address=selectedAddress();
  const store=storeFor(id);
  const items=entries(id).map(([key,count])=>({...productFor(key),count}));
  const pickup=deliveryMode==='pickup';
  const fee=activeStores.includes(store)?(pickup?0:deliveryFee(store,address)):null;
  if (fee===null || !items.length || (pickup && !(state.profile.name && state.profile.phone))) return toast('Revise os dados do pedido.');
  if (items.some(p=>p.count>p.stock)) {
    checkout(id);
    return toast('O estoque mudou. Confira os itens destacados.');
  }
  const number=(state.orders.at(-1)?.number||1000)+1;
  items.forEach(p=>productFor(p.id).stock-=p.count);
  state.orders.push({number,store:id,items,milestones:{[steps[0]]:new Date().toISOString()},fulfillment:deliveryMode,address:pickup?null:{...address},customer:{name:state.profile.name,phone:state.profile.phone},status:steps[0],date:new Date().toLocaleString('pt-BR'),fee,total:total(id)+fee});
  delete state.carts[id];
  save();
  checkoutShop='';
  dialog.close();
  page='orders';
  render();
  window.scrollTo(0,0);
  toast('Pedido enviado no ambiente de demonstração.');
}
