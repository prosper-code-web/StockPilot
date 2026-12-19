/* StockPilot local data layer. All records remain in this browser until cloud sync is added. */
(function(){
  const KEY='stockpilot_data_v1';
  const today=new Date().toISOString().slice(0,10);
  const seed={
    settings:{businessName:'Northstar Stores',ownerName:'Store Admin',currency:'NGN',lowStockDefault:10,darkMode:false},
    products:[
      {id:'P-1001',name:'Wireless Headphones',sku:'AUD-001',category:'Electronics',cost:18500,price:28500,stock:24,minStock:8,unit:'pcs'},
      {id:'P-1002',name:'Cotton T-Shirt',sku:'APP-014',category:'Fashion',cost:4500,price:8500,stock:7,minStock:10,unit:'pcs'},
      {id:'P-1003',name:'Ceramic Coffee Mug',sku:'HOM-022',category:'Home & Living',cost:2200,price:4500,stock:42,minStock:12,unit:'pcs'},
      {id:'P-1004',name:'USB-C Charger',sku:'ELE-031',category:'Electronics',cost:6000,price:9500,stock:4,minStock:8,unit:'pcs'},
      {id:'P-1005',name:'Leather Wallet',sku:'ACC-009',category:'Accessories',cost:7000,price:12500,stock:18,minStock:6,unit:'pcs'},
      {id:'P-1006',name:'Desk Lamp',sku:'HOM-041',category:'Home & Living',cost:9500,price:15500,stock:0,minStock:5,unit:'pcs'}
    ],
    customers:[{id:'C-001',name:'Amara Okafor',phone:'0803 000 1122',email:'amara@example.com',notes:'Regular customer'},{id:'C-002',name:'Daniel James',phone:'0806 111 2233',email:'daniel@example.com',notes:''}],
    suppliers:[{id:'SUP-001',name:'Brightline Wholesale',contact:'Chidi',phone:'0802 555 0101',email:'orders@brightline.example',address:'Lagos'},{id:'SUP-002',name:'Urban Goods Ltd',contact:'Tola',phone:'0809 444 2020',email:'sales@urbangoods.example',address:'Ikeja'}],
    sales:[
      {id:'S-2041',date:today,customer:'Amara Okafor',items:[{productId:'P-1001',name:'Wireless Headphones',qty:2,price:28500,cost:18500}],total:57000,cost:37000,status:'Paid',payment:'Transfer'},
      {id:'S-2040',date:today,customer:'Walk-in customer',items:[{productId:'P-1003',name:'Ceramic Coffee Mug',qty:3,price:4500,cost:2200}],total:13500,cost:6600,status:'Paid',payment:'Cash'}
    ],
    purchases:[{id:'PO-1008',date:today,supplier:'Brightline Wholesale',items:[{productId:'P-1001',name:'Wireless Headphones',qty:10,cost:18500}],total:185000,status:'Received'}],
    expenses:[{id:'EX-001',date:today,category:'Utilities',description:'Monthly electricity',amount:25000},{id:'EX-002',date:today,category:'Transport',description:'Supplier collection',amount:8500}],
    movements:[]
  };
  function clone(x){return JSON.parse(JSON.stringify(x))}
  function load(){try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);return {...clone(seed),...parsed,settings:{...seed.settings,...(parsed.settings||{})}}}}catch(e){console.warn('Could not load StockPilot data',e)}return clone(seed)}
  let data=load();
  function save(){localStorage.setItem(KEY,JSON.stringify(data))}
  function get(){return data}
  function update(mutator){mutator(data);save();return data}
  function reset(){data=clone(seed);save();return data}
  window.StockPilotStore={get,update,save,reset};
  if(!localStorage.getItem(KEY))save();
})();