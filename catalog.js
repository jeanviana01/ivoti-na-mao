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
