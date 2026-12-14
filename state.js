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
