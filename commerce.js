const salesHours = new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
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
