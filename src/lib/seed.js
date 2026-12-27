export const CATEGORIES=['All','Electronics','Fashion','Grocery','Home & Living','Beauty','Sports'];
const img=id=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=800&q=80';
const P=(id,name,category,price,old,stock,rating,sold,flash,im,desc)=>({id,name,category,price,old,stock,rating,sold,flash,img:img(im),desc});
export const PRODUCTS=[
P('p1','Wireless Noise-Cancel Headphones','Electronics',3499,4999,42,4.8,1204,true,'photo-1505740420928-5e560c06d30e','Bluetooth 5.3, 40-hour battery, deep bass and clear calls.'),
P('p2','Smart Watch Series 9 AMOLED','Electronics',5299,7999,35,4.7,986,true,'photo-1546868871-7041f2a55e12','AMOLED display, heart-rate and SpO2 tracking, Bluetooth calling, IP68.'),
P('p3','Premium Cotton Panjabi','Fashion',1899,2799,80,4.9,764,false,'photo-1521572163474-6864f9cf17ab','Breathable premium cotton, elegant festive fit, sizes M-XXL.'),
P('p4','Women Floral Summer Dress','Fashion',1599,2399,64,4.6,531,true,'photo-1595777457583-95e059d581b8','Lightweight floral dress for everyday and festive wear.'),
P('p5','Organic Honey 500g','Grocery',650,850,120,4.9,2100,false,'photo-1587049352846-4a222e784d38','Pure organic honey, lab tested, no added sugar.'),
P('p6','Premium Basmati Rice 5kg','Grocery',1150,1350,90,4.7,1430,false,'photo-1586201375761-83865001e31c','Long-grain aromatic basmati for biryani and pulao.'),
P('p7','Modern Table Lamp','Home & Living',1299,1999,48,4.5,322,true,'photo-1507473885765-e6ed057f782c','Warm LED table lamp with touch dimmer.'),
P('p8','Non-Stick Cookware Set 8 Pcs','Home & Living',3899,5499,27,4.8,445,false,'photo-1584990347449-a2d4c2c6d9e8','Induction-friendly non-stick set, easy to clean.'),
P('p9','Vitamin C Brightening Serum','Beauty',899,1299,110,4.6,1875,true,'photo-1620916566398-39f1143ab7be','15% vitamin C serum for glow and even tone, 30ml.'),
P('p10','Matte Lipstick Set','Beauty',749,1099,95,4.4,690,false,'photo-1586495777744-4413f21062fa','Long-lasting matte shades, enriched with vitamin E.'),
P('p11','Running Shoes Air Flex','Sports',2799,3999,53,4.7,812,true,'photo-1542291026-7eec264c27ff','Breathable mesh running shoes with cushioned sole.'),
P('p12','Yoga Mat Pro 6mm','Sports',999,1499,70,4.6,410,false,'photo-1601925260368-ae2f83cf8b7f','Anti-slip 6mm yoga mat with carry strap.')];
export const COUPONS=[{code:'NT37',off:10,min:1000},{code:'WELCOME',off:15,min:2000},{code:'FLASH50',off:5,min:500}];
export const REVIEWS=[{id:'r1',pid:'p1',name:'Arif, Dhaka',stars:5,text:'Sound quality excellent, delivered in 2 days.'},{id:'r2',pid:'p1',name:'Nusrat, Chattogram',stars:5,text:'Battery backup is amazing for the price.'},{id:'r3',pid:'p3',name:'Tanvir, Sylhet',stars:5,text:'Fabric quality premium, perfect fit.'}];
export const BANNERS=[['Mega Sale up to 50% OFF','Electronics, fashion, grocery and more - coupon NT37 for extra 10% off'],['Cash on Delivery Nationwide','bKash, Nagad, card (demo) and COD across Bangladesh'],['Flash Sale Every Day','New deals daily, fast delivery in Dhaka and nationwide']];
