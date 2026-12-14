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
