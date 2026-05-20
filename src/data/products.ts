import { Banner, Coupon, Product } from '../types';

export const categories = ['E-Bike','Mobile & Tablet','Laptop','PC & Components','Audio','Smart Home','Accessories'] as const;
export const brands = ['VoltRide','Samsung','Apple','Lenovo','ASUS','Dell','HP','Sony','PowerCore','SmartNest','SoundMax'];

const img = {
  ebike:'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80',
  phone:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
  tablet:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80',
  laptop:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
  laptop2:'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=80',
  pc:'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=1200&q=80',
  audio:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
  accessory:'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1200&q=80',
  smart:'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80'
};

export const products: Product[] = [
  { id:'p1', slug:'voltride-x1-electric-e-bike', name:'VoltRide X1 Electric E-Bike', brand:'VoltRide', model:'X1', category:'E-Bike', price:1299, discountPrice:1199, stock:12, rating:4.9, reviewCount:128, images:[img.ebike,img.accessory], isFeatured:true, isBestSeller:true, deal:true, warranty:'2 Years motor warranty', shortDescription:'Long-range electric bike for daily commuting.', description:'A premium electric e-bike with strong battery life, stable frame, hydraulic disc brakes, and smart LCD display.', specs:[{label:'Motor',value:'500W'},{label:'Battery',value:'48V 15Ah'},{label:'Range',value:'60 km'},{label:'Max Speed',value:'35 km/h'}], tags:['commute','battery','mobility'], datasheetUrl:'#' },
  { id:'p2', slug:'galaxy-pro-max-smartphone', name:'Galaxy Pro Max Smartphone', brand:'Samsung', model:'Pro Max', category:'Mobile & Tablet', price:899, discountPrice:849, stock:25, rating:4.8, reviewCount:210, images:[img.phone,img.tablet], isFeatured:true, isNew:true, warranty:'1 Year official warranty', shortDescription:'Flagship smartphone with AMOLED display.', description:'A powerful smartphone with high-refresh display, professional camera system, large battery, and premium design.', specs:[{label:'Display',value:'6.7 inch AMOLED'},{label:'RAM',value:'12GB'},{label:'Storage',value:'256GB'},{label:'Camera',value:'108MP'}], tags:['phone','camera','amoled'] },
  { id:'p3', slug:'itab-air-11-tablet', name:'iTab Air 11 Tablet', brand:'Apple', model:'Air 11', category:'Mobile & Tablet', price:699, stock:18, rating:4.7, reviewCount:90, images:[img.tablet,img.phone], isNew:true, warranty:'1 Year warranty', shortDescription:'Slim tablet for productivity and entertainment.', description:'Lightweight tablet with high-resolution display, strong processor, long battery life, and stylus support.', specs:[{label:'Display',value:'11 inch Retina'},{label:'Storage',value:'128GB'},{label:'Battery',value:'10 hours'}], tags:['tablet','retina','stylus'] },
  { id:'p4', slug:'thinkbook-ultra-14-laptop', name:'ThinkBook Ultra 14 Laptop', brand:'Lenovo', model:'Ultra 14', category:'Laptop', price:1099, discountPrice:999, stock:10, rating:4.8, reviewCount:78, images:[img.laptop,img.laptop2], isFeatured:true, warranty:'2 Years service warranty', shortDescription:'Professional laptop for work and study.', description:'Reliable business laptop with fast processor, portable build, backlit keyboard, and durable battery life.', specs:[{label:'CPU',value:'Intel Core i7'},{label:'RAM',value:'16GB'},{label:'Storage',value:'512GB SSD'},{label:'Display',value:'14 inch FHD'}], tags:['laptop','business','ssd'] },
  { id:'p5', slug:'rog-blaze-gaming-laptop', name:'ROG Blaze Gaming Laptop', brand:'ASUS', model:'Blaze', category:'Laptop', price:1599, stock:8, rating:4.9, reviewCount:65, images:[img.laptop2,img.pc], isFeatured:true, isBestSeller:true, warranty:'2 Years international warranty', shortDescription:'High-performance gaming laptop.', description:'Gaming laptop with dedicated GPU, fast refresh display, RGB keyboard, and thermal cooling system.', specs:[{label:'CPU',value:'Ryzen 7'},{label:'GPU',value:'RTX 4060'},{label:'RAM',value:'16GB'},{label:'Storage',value:'1TB SSD'}], tags:['gaming','gpu','rgb'] },
  { id:'p6', slug:'creator-desktop-pc', name:'Creator Desktop PC', brand:'Dell', model:'Creator 700', category:'PC & Components', price:1399, stock:7, rating:4.6, reviewCount:45, images:[img.pc,img.laptop2], isFeatured:true, warranty:'3 Years component warranty', shortDescription:'Powerful desktop PC for creators.', description:'Desktop system built for editing, streaming, gaming, and professional work with upgrade-ready components.', specs:[{label:'CPU',value:'Intel Core i7'},{label:'GPU',value:'RTX 4070'},{label:'RAM',value:'32GB'},{label:'Storage',value:'1TB NVMe'}], tags:['desktop','creator','editing'] },
  { id:'p7', slug:'studio-wireless-headphones', name:'Studio Wireless Headphones', brand:'Sony', model:'Studio Pro', category:'Audio', price:199, discountPrice:159, stock:40, rating:4.7, reviewCount:170, images:[img.audio,img.accessory], deal:true, warranty:'1 Year warranty', shortDescription:'Noise-cancelling wireless headphones.', description:'Premium wireless headphones with active noise cancellation, deep bass, and comfortable ear cushions.', specs:[{label:'Battery',value:'40 hours'},{label:'Connectivity',value:'Bluetooth 5.3'},{label:'ANC',value:'Yes'}], tags:['audio','anc','bluetooth'] },
  { id:'p8', slug:'65w-gan-fast-charger', name:'65W GaN Fast Charger', brand:'PowerCore', model:'GaN 65', category:'Accessories', price:49, stock:80, rating:4.5, reviewCount:230, images:[img.accessory,img.phone], isBestSeller:true, warranty:'6 Months warranty', shortDescription:'Compact fast charger for laptop and mobile.', description:'Universal fast charger with USB-C power delivery, compact design, and smart protection.', specs:[{label:'Power',value:'65W'},{label:'Ports',value:'2 USB-C + 1 USB-A'},{label:'Protection',value:'Overheat and surge protection'}], tags:['charger','usb-c','gan'] },
  { id:'p9', slug:'smartnest-home-hub', name:'SmartNest Home Hub', brand:'SmartNest', model:'Hub 2', category:'Smart Home', price:149, discountPrice:129, stock:32, rating:4.4, reviewCount:51, images:[img.smart,img.accessory], isNew:true, warranty:'1 Year warranty', shortDescription:'Smart home controller for connected devices.', description:'Control lighting, climate, security, and voice-enabled smart devices from one simple hub.', specs:[{label:'Connectivity',value:'WiFi + Zigbee'},{label:'Voice Assistant',value:'Supported'},{label:'Power',value:'USB-C'}], tags:['smart home','wifi','automation'] },
  { id:'p10', slug:'hp-prodesk-mini-pc', name:'HP ProDesk Mini PC', brand:'HP', model:'ProDesk Mini', category:'PC & Components', price:799, stock:14, rating:4.5, reviewCount:34, images:[img.pc,img.laptop], warranty:'2 Years warranty', shortDescription:'Compact desktop for office productivity.', description:'Space-saving mini PC for office, business, and home productivity with efficient performance.', specs:[{label:'CPU',value:'Intel Core i5'},{label:'RAM',value:'16GB'},{label:'Storage',value:'512GB SSD'}], tags:['mini pc','office','compact'] }
];

export const banners: Banner[] = [
  { id:'b1', title:'Upgrade Your Digital Lifestyle', subtitle:'Shop e-bikes, smartphones, tablets, laptops, PCs, audio devices and smart accessories with trusted warranty support.', image:'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1600&q=80', buttonText:'Shop Now', link:'/shop', active:true }
];

export const coupons: Coupon[] = [
  { code:'WELCOME10', type:'percentage', value:10, minOrder:200, active:true },
  { code:'FAST50', type:'fixed', value:50, minOrder:500, active:true }
];

export const reviews = [
  { name:'Ayesha Rahman', role:'Verified Customer', text:'The laptop arrived fast and the checkout experience was very smooth.', rating:5 },
  { name:'Tanvir Hasan', role:'E-bike Buyer', text:'Warranty information and product specifications were clear and helpful.', rating:5 },
  { name:'Nusrat Jahan', role:'Tech Enthusiast', text:'The comparison feature made it easy to choose the right device.', rating:4 }
];
