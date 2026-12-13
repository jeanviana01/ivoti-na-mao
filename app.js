const sections = [
  {name:'Mercados', theme:'market', icon:'🛒', title:'Abasteça a despensa', description:'Tudo para as compras da semana.'},
  {name:'Padarias', theme:'bakery', icon:'🥖', title:'Fresquinho do forno', description:'Pães, cucas e quitutes das padarias da região.'},
  {name:'Fruteiras', theme:'produce', icon:'🍊', title:'Frescor da feira', description:'Frutas, verduras e legumes para o dia a dia.'},
  {name:'Farmácias', theme:'pharmacy', icon:'✚', title:'Cuidado diário', description:'Higiene pessoal e itens de cuidado da região.'},
  {name:'Agropecuárias', theme:'agro', icon:'🌱', title:'Do jardim ao campo', description:'Produtos para pets, plantas e horta.'},
  {name:'Lojas de roupas', theme:'fashion', icon:'👕', title:'Moda perto de casa', description:'Encontre roupas e acessórios do comércio local.'},
  {name:'Mecânicas', theme:'garage', icon:'⚙', title:'Cuide do seu carro', description:'Peças e acessórios das lojas e oficinas da região.'},
  {name:'Pet shops', theme:'pet', icon:'🐾', title:'Tudo para o seu pet', description:'Alimentação, higiene e acessórios para cães e gatos.'}
];
const stores = [
  {id:'campo', name:'Mercado Campo Verde', category:'Mercados', icon:'🛒', district:'Centro', fee:690, photo:'1542838132-92c53300491e', cities:['Ivoti','Estância Velha','Novo Hamburgo','Lindolfo Collor','Portão'], drivers:['Rafael','Marina']},
  {id:'forno', name:'Forno da Colônia', category:'Padarias', icon:'🥖', district:'Bom Jardim', fee:490, photo:'1509440159596-0249088772ff', cities:['Ivoti'], drivers:['André','Luiza']},
  {id:'horta', name:'Horta do Vale', category:'Fruteiras', icon:'🥬', district:'Cidade Nova', fee:590, photo:'1543168256-418811576931', cities:['Ivoti','Dois Irmãos','Presidente Lucena','São José do Hortêncio','Morro Reuter'], drivers:['Ana','Lucas']},
  {id:'saude', name:'Farmácia Bem-Estar', category:'Farmácias', icon:'✚', district:'Centro', fee:790, photo:'1547887538-e3a2f32cb1cc', cities:["Ivoti","Novo Hamburgo","Estância Velha"], drivers:['Clara','Gabriel']},
  {id:'terra', name:'Agropecuária Raiz', category:'Agropecuárias', icon:'🌱', district:'Centro', fee:790, photo:'1416879595882-3373a0480b5b', cities:["Ivoti","Lindolfo Collor","Presidente Lucena","São José do Hortêncio"], drivers:['Clara','Gabriel']},
  {id:'trama', name:'Trama Urbana', category:'Lojas de roupas', icon:'👕', district:'Centro', fee:790, photo:'1441986300917-64674bd600d8', cities:["Ivoti","Novo Hamburgo","Dois Irmãos"], drivers:['Clara','Gabriel']},
  {id:'garagem', name:'Oficina Linha Norte', category:'Mecânicas', icon:'⚙', district:'Centro', fee:790, photo:'1486262715619-67b85e0b08d3', cities:["Ivoti","Estância Velha","Portão"], drivers:['Clara','Gabriel']},
  {id:'bicho', name:'Bicho do Vale', category:'Pet shops', icon:'🐾', district:'Centro', fee:790, photo:'1548199973-03cce0bbc87b', cities:["Ivoti","Lindolfo Collor","Morro Reuter"], drivers:['Clara','Gabriel']}
];
const cities = ['Ivoti'];
// A sede define a vitrine. A área de entrega é configurada separadamente.
stores.forEach(store=>{store.city='Ivoti';});
stores.push(
  {id:'nh-mercado',name:'Mercado Pôr do Sol',city:'Novo Hamburgo',category:'Mercados',icon:'🛒',district:'Centro',fee:690,photo:'1542838132-92c53300491e',cities:['Novo Hamburgo'],drivers:['Bruno','Júlia']},
  {id:'nh-roupas',name:'Veste Hamburgo',city:'Novo Hamburgo',category:'Lojas de roupas',icon:'👕',district:'Centro',fee:790,photo:'1441986300917-64674bd600d8',cities:['Novo Hamburgo'],drivers:['Bruno','Júlia']},
  {id:'lc-padaria',name:'Padaria Pão da Encosta',city:'Lindolfo Collor',category:'Padarias',icon:'🥖',district:'Centro',fee:490,photo:'1509440159596-0249088772ff',cities:['Lindolfo Collor','Ivoti'],drivers:['Aline','Mateus']},
  {id:'di-fruteira',name:'Fruteira Dois Vales',city:'Dois Irmãos',category:'Fruteiras',icon:'🍊',district:'Centro',fee:590,photo:'1543168256-418811576931',cities:['Dois Irmãos'],drivers:['Camila','Pedro']}
);
const ivotiShops = [
  ['campo','mercado-vizinhanca','Mercado da Vizinhança','Vista Alegre',-15],
  ['campo','mercado-primavera','Mercado Primavera','Bom Jardim',21],
  ['forno','padaria-moinho','Padaria do Moinho','Centro',-12],
  ['forno','padaria-janela','Pães da Janela','Cidade Nova',24],
  ['horta','fruteira-flores','Fruteira das Flores','Centro',-11],
  ['horta','fruteira-pomar','Fruteira Sabor do Pomar','Harmonia',16],
  ['saude','farmacia-acolher','Farmácia Acolher','Cidade Nova',-14],
  ['saude','farmacia-horizonte','Farmácia Horizonte','Bom Jardim',18],
  ['terra','agro-semente','Agropecuária Semente Boa','Vista Alegre',-17],
  ['terra','agro-vale','Agropecuária Campo do Vale','Harmonia',23],
  ['trama','moda-aurora','Moda Aurora','Centro',-19],
  ['trama','moda-estacao','Estação de Linho','Bom Jardim',27],
  ['garagem','oficina-rota','Oficina Rota Sul','Cidade Nova',-13],
  ['garagem','oficina-patio','Oficina Pátio 42','Vista Alegre',25],
  ['bicho','pet-patinhas','Pet Patinhas & Cia','Bom Jardim',-16],
  ['bicho','pet-quintal','Quintal dos Bichos','Harmonia',20]
];
ivotiShops.forEach(([source,id,name,district],index)=>{
  const store=stores.find(item=>item.id===source);
  const tile=Math.floor(index/2);
  const cover={sheet:index%2+1,x:(tile%4)*100/3,y:Math.floor(tile/4)*100};
  stores.push({...store,id,name,district,template:source,cover});
});
const activeStores = stores.filter(store=>cities.includes(store.city));
const salesHours = new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const seed = [
  ['campo','Arroz branco','Sabor do Sul','Pacote de 5 kg',2490,18,'🍚'],
  ['campo','Leite integral','Vale Leite','Caixa de 1 L',549,42,'🥛'],
  ['campo','Água mineral sem gás','Fonte Clara','Fardo com 12 × 500 ml',1990,12,'💧'],
  ['campo','Café torrado e moído','Grão do Vale','Pacote de 500 g',2990,25,'☕'],
  ['forno','Pão colonial','Forno da Colônia','Unidade de 500 g',1490,14,'🍞'],
  ['forno','Cuca de banana','Forno da Colônia','Unidade de 600 g',2890,9,'🍰'],
  ['forno','Pão de queijo','Forno da Colônia','Pacote com 6 unidades',1690,12,'🥐'],
  ['horta','Banana prata','Horta do Vale','Bandeja de 1 kg',799,22,'🍌'],
  ['horta','Tomate italiano','Horta do Vale','Bandeja de 500 g',649,15,'🍅'],
  ['horta','Alface crespa','Horta do Vale','Unidade',399,18,'🥬'],
  ['saude','Sabonete neutro','Brisa','Barra de 90 g',499,18,'🧼'],
  ['saude','Escova dental macia','Sorriso Leve','Unidade',1090,14,'🪥'],
  ['terra','Substrato para plantas','Terra Boa','Saco de 5 L',1790,16,'🪴'],
  ['terra','Sementes de alface','Raiz','Sachê',599,20,'🌱'],
  ['trama','Camiseta básica','Trama','Preta · tamanho M',5990,12,'👕'],
  ['trama','Boné ajustável','Trama','Bege · tamanho único',4990,8,'🧢'],
  ['garagem','Limpador de para-brisa','Linha Norte','Frasco de 500 ml',2190,16,'🧴'],
  ['garagem','Pano de microfibra','Linha Norte','Pacote com 3 unidades',2490,13,'🧽'],
  ['bicho','Ração para cães adultos','Patas do Vale','Pacote de 1 kg',2190,19,'🐶'],
  ['bicho','Brinquedo mordedor','Patas do Vale','Unidade',1690,11,'🦴'],
  ['nh-mercado','Feijão preto','Grãos da Serra','Pacote de 1 kg',899,20,'🫘'],
  ['nh-roupas','Camiseta de algodão','Veste Hamburgo','Branca · tamanho M',6490,10,'👕'],
  ['lc-padaria','Pão caseiro','Pão da Encosta','Unidade de 450 g',1290,15,'🍞'],
  ['di-fruteira','Laranja de umbigo','Dois Vales','Saco de 1 kg',799,20,'🍊'],
  ['campo','Arroz branco','Grãos da Colônia','Pacote de 5 kg',2690,10,'🍚'],
  ['campo','Leite integral','Campo Alto','Caixa de 1 L',599,20,'🥛'],
  ['garagem','Limpador de para-brisa','Estrada Limpa','Frasco de 500 ml',2390,10,'🧴']
].map(([store,name,brand,pack,price,stock,icon],i)=>({id:'P'+(101+i),store,name,brand,pack,price,stock,icon}));
const newShopProducts = ivotiShops.flatMap(([source,store,,,cents])=>seed.filter(product=>product.store===source)
  .map(product=>({...product,id:store+'-'+product.id,store,price:product.price+cents,photoSource:product.id})));
const catalogSeed=[...seed,...newShopProducts];
const storageKey = 'perto-shopping-v1';
const initial = {products:[], carts:{}, orders:[], profile:{name:'',phone:'',addresses:[],active:''}};
let state;
try { state = JSON.parse(localStorage.getItem(storageKey)) || initial; } catch { state = initial; }
function fillCatalog(current) {
  const knownProducts=new Set(current.products.map(product=>product.id));
  current.products.push(...catalogSeed.filter(product=>!knownProducts.has(product.id)).map(product=>({...product})));
}
fillCatalog(state);
const save = () => localStorage.setItem(storageKey, JSON.stringify(state));
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
const search = document.querySelector('#search');
const deliveryAddress = document.querySelector('#delivery-address');
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl = cents => (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const storeFor = id => stores.find(store=>store.id===id);
const productFor = id => state.products.find(product=>product.id===id);
const selectedAddress = () => state.profile.addresses.find(address=>address.id===state.profile.active);
const normalized = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const deliveryCity = () => cities[0];

const serves = (store,address) => store.cities.some(city=>normalized(city)===normalized(address.city));
// Simulação de tarifa por bairro. Os valores são em centavos.
const nearbyDistricts = new Set(['centro','bom jardim','cidade nova','harmonia','vista alegre']);
function deliveryFee(store,address) {
  if (!address || normalized(address.city)!==normalized(deliveryCity()) || !serves(store,address) || !address.district?.trim()) return null;
  const district=normalized(address.district);
  if (district===normalized(store.district)) return store.fee;
  return store.fee+(nearbyDistricts.has(district)?200:350);
}
const addressText = address => [address.street+', '+address.number,address.extra,address.district,address.city].filter(Boolean).join(' · ');
const entries = id => Object.entries(state.carts[id] || {}).filter(([key,count])=>count>0 && productFor(key));
const total = id => entries(id).reduce((sum,[key,count])=>sum+productFor(key).price*count,0);
const steps = ['Recebido','Confirmado','Em separação','Saiu para entrega','Entregue'];
const pickupSteps = [...steps.slice(0,3),'Pronto para retirada','Retirado'];
const orderSteps = order => order.fulfillment==='pickup'?pickupSteps:steps;
const schedules = {
  campo:{opens:'08:00',closes:'20:00'},
  forno:{opens:'07:00',closes:'19:00'},
  horta:{opens:'08:00',closes:'18:00'},
  saude:{opens:'08:00',closes:'21:00'},
  terra:{opens:'08:00',closes:'18:00'},
  trama:{opens:'09:00',closes:'19:00'},
  garagem:{opens:'08:00',closes:'18:00'},
  bicho:{opens:'09:00',closes:'19:00'}
};
function isOpen(store,time=salesHours.format(new Date())) {
  const {opens,closes}=schedules[store.template||store.id];
  return time>=opens && time<closes;
}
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
const loadingLayer = document.createElement('div');
loadingLayer.className='loading-layer';
loadingLayer.innerHTML='<div class="loading-card" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Carregando…</span></div>';
const releasedButtons = new WeakSet();
const instantActions = new Set(['close','category','add','plus','minus','adjust-stock','favorite-store','favorite-product','details','favorites']);
let buttonWaiting = false;
document.addEventListener('click',event=>{
  const pressed=event.target.closest('button');
  if (!pressed || releasedButtons.has(pressed) || pressed.classList.contains('back') || instantActions.has(pressed.dataset.action)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (buttonWaiting || pressed.disabled) return;
  buttonWaiting=true;
  pressed.setAttribute('aria-busy','true');
  (dialog.open ? dialog : document.body).append(loadingLayer);
  setTimeout(()=>{
    buttonWaiting=false;
    pressed.removeAttribute('aria-busy');
    loadingLayer.remove();
    if (!pressed.isConnected) return;
    releasedButtons.add(pressed);
    try { pressed.click(); } finally { releasedButtons.delete(pressed); }
  },500);
},true);
document.addEventListener('click',event=>{
  const control=event.target.closest('[data-action]');
  if (!control) return;
  const {action,id}=control.dataset;
  switch(action) {
    case 'home': page='home'; category=''; term=''; search.value=''; break;
    case 'category':
      page='home';
      category=category===id && !control.classList.contains('back')?'':id;
      render();
      document.querySelector('#city-results')?.scrollIntoView({block:'nearest'});
      return;
    case 'store': page='store'; shop=id; break;
    case 'panel': page='panel'; break;
    case 'orders': page='orders'; break;
    case 'favorites': page='favorites'; break;
    case 'favorite-store': return toggleFavorite('stores',id);
    case 'favorite-product': return toggleFavorite('products',id);
    case 'details': return productDetails(id);
    case 'profile': return profile();
    case 'pickup-contact': return pickupContact();
    case 'cart-address': addressFromCart=true; return profile();
    case 'edit-address': return profile(id);
    case 'choose-address':
      state.profile.active=id;
      save();
      render();
      if (checkoutShop) return checkout(checkoutShop);
      if (addressFromCart) return cart();
      dialog.close();
      return;
    case 'cart': checkoutShop=''; return cart();
    case 'clear-items': return chooseCartRemovals(id);
    case 'add':
    case 'plus': return changeQuantity(id,1);
    case 'minus': return changeQuantity(id,-1);
    case 'adjust-stock': return adjustStock(id);
    case 'close': return closeDialog();
    case 'checkout': return checkout(id);
    case 'place': return place(id);
    case 'reorder': return reorder(state.orders.find(order=>order.number===Number(id)));
    case 'edit': return editProduct(id);
    case 'advance': {
      const order=state.orders.find(o=>o.number===Number(id));
      const phases=orderSteps(order);
      const next=phases[phases.indexOf(order.status)+1];
      if (next==='Saiu para entrega') return assign(order);
      if (next) { updateOrderStatus(order,next); save(); render(); }
      return;
    }
  }
  render();
  window.scrollTo(0,0);
});
function closeDialog() {
  if (dialog.dataset.view==='pickup-contact' && checkoutShop) return checkout(checkoutShop);
  if (dialog.dataset.view==='cart-removals' || (dialog.dataset.view==='address' && addressFromCart)) return cart();
  if (dialog.dataset.view==='address' && checkoutShop) {
    checkout(checkoutShop);
    dialog.querySelector('[data-action="profile"], [data-action="edit-address"]')?.focus();
    return;
  }
  dialog.close();
}
dialog.addEventListener('cancel',event=>{
  if (dialog.dataset.view==='pickup-contact' && checkoutShop) {
    event.preventDefault();
    return closeDialog();
  }
  if (dialog.dataset.view!=='cart-removals' && !(dialog.dataset.view==='address' && (checkoutShop || addressFromCart))) return;
  event.preventDefault();
  closeDialog();
});
dialog.addEventListener('close',()=>{checkoutShop='';addressFromCart=false;});
document.addEventListener('submit',event=>{
  const form=event.target;
  if (form.id==='clear-items-form') {
    event.preventDefault();
    const storeId=form.dataset.id;
    const selected=new Set(new FormData(form).getAll('product'));
    const basket=state.carts[storeId];
    const removals=entries(storeId).filter(([id])=>selected.has(id));
    if (!removals.length) return;
    for (const [id] of removals) delete basket[id];
    if (!entries(storeId).length) delete state.carts[storeId];
    save();
    render();
    cart();
    toast(removals.length===1?'Produto removido do carrinho.':'Produtos removidos do carrinho.');
    return;
  }
  if (!['profile-form','pickup-contact-form','product-form','delivery-form'].includes(form.id)) return;
  event.preventDefault();
  const data=Object.fromEntries(Array.from(new FormData(form),([k,v])=>[k,v.trim()]));
  const id=form.dataset.id;
  if (form.id==='pickup-contact-form') {
    if (!data.name || !/^(?:55)?\d{10,11}$/.test(data.phone.replace(/\D/g,''))) return toast('Informe seu nome e um WhatsApp válido com DDD.');
    state.profile.name=data.name;
    state.profile.phone=data.phone;
    save();
    return checkout(checkoutShop);
  }
  if (form.id==='profile-form') {
    const {name,phone,...address}=data;
    const digits=phone.replace(/\D/g,'');
    if (!name || !address.city || !address.street || !address.number || !address.district) return toast('Preencha os dados obrigatórios.');
    if (!/^(?:55)?\d{10,11}$/.test(digits)) return toast('Informe um WhatsApp válido com DDD.');
    const customer=state.profile;
    customer.name=name;
    customer.phone=phone;
    address.id=id||String(Date.now());
    customer.addresses=customer.addresses.filter(a=>a.id!==address.id).concat(address);
    customer.active=address.id;
    save();
    render();
    if (checkoutShop) return checkout(checkoutShop);
    if (addressFromCart) return cart();
  }
  if (form.id==='product-form') {
    if (!data.name || !data.brand || !data.pack) return toast('Preencha nome, marca e embalagem.');
    const values={...data,price:Math.round(Number(data.price)*100),stock:Number(data.stock)};
    if (id) Object.assign(productFor(id),values);
    else state.products.push({...values,id:'P'+Date.now(),store:panelShop,icon:'📦'});
  }
  if (form.id==='delivery-form') {
    const order=state.orders.find(o=>o.number===Number(id));
    Object.assign(order,data);
    updateOrderStatus(order,'Saiu para entrega');
  }
  save();
  dialog.close();
  render();
});
document.addEventListener('change',event=>{
  const form=event.target.form;
  if (form?.id==='clear-items-form') {
    const all=form.elements.namedItem('all');
    const items=[...form.querySelectorAll('[name="product"]')];
    if (event.target===all) items.forEach(item=>{item.checked=all.checked;});
    const count=items.filter(item=>item.checked).length;
    all.checked=count===items.length;
    all.indeterminate=count>0&&count<items.length;
    form.querySelector('button[type="submit"]').disabled=!count;
    return;
  }
  if (event.target.dataset.pickOrder) {
    const order=state.orders.find(item=>item.number===Number(event.target.dataset.pickOrder));
    const id=event.target.value;
    if (order?.status==='Em separação' && order.items.some(item=>item.id===id)) {
      const picked=new Set(order.picked);
      if (event.target.checked) picked.add(id);
      else picked.delete(id);
      order.picked=[...picked];
      save();
    }
  }
  if (event.target.hasAttribute('data-fulfillment')) {
    deliveryMode=event.target.value==='pickup'?'pickup':'delivery';
    render();
    if (dialog.dataset.view==='cart' && dialog.open) cart();
    else if (checkoutShop && dialog.open) checkout(checkoutShop);
    (dialog.open?dialog:main).querySelector('[data-fulfillment]')?.focus({preventScroll:true});
  }
  if (event.target.id==='only-open') {
    onlyOpen=event.target.checked;
    render();
    document.getElementById('only-open')?.focus({preventScroll:true});
  }
  if (event.target.id==='panel-shop') {panelShop=event.target.value;render();}
});
window.addEventListener('storage',event=>{
  if (event.key!==storageKey || !event.newValue) return;
  let updated;
  try { updated=JSON.parse(event.newValue); } catch { return; }
  if (!Array.isArray(updated?.products) || !updated.carts || !updated.profile || !Array.isArray(updated.orders)) return;
  fillCatalog(updated);
  state=updated;
  render();
  if (!dialog.open) return;
  if (dialog.dataset.view==='product') productDetails(dialog.dataset.product);
  else if (dialog.dataset.view==='cart') cart();
  else if (checkoutShop && !['address','pickup-contact'].includes(dialog.dataset.view)) checkout(checkoutShop);
});
search.addEventListener('input',()=>{
  term=search.value;
  page='home';
  category='';
  render();
});
render();


const motionPreference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
main.addEventListener('pointermove',event=>{
  const hero=event.target.closest('[data-motion]');
  if (!hero || !motionPreference.matches) return;
  const bounds=hero.getBoundingClientRect();
  const x=(event.clientX-bounds.left)/bounds.width-.5;
  const y=(event.clientY-bounds.top)/bounds.height-.5;
  hero.style.setProperty('--tilt-x',(-y*12).toFixed(2)+'deg');
  hero.style.setProperty('--tilt-y',(x*15).toFixed(2)+'deg');
  hero.style.setProperty('--spot-x',((x+.5)*100).toFixed(1)+'%');
  hero.style.setProperty('--spot-y',((y+.5)*100).toFixed(1)+'%');
});
main.addEventListener('pointerout',event=>{
  const hero=event.target.closest('[data-motion]');
  if (!hero || hero.contains(event.relatedTarget)) return;
  hero.style.removeProperty('--tilt-x');
  hero.style.removeProperty('--tilt-y');
  hero.style.removeProperty('--spot-x');
  hero.style.removeProperty('--spot-y');
});
