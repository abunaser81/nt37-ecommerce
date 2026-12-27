import {PRODUCTS} from '../../lib/seed';
export const ProductModel={collection:'products',async list(db){const rows=await db.collection('products').find({}).toArray();if(!rows.length)await db.collection('products').insertMany(PRODUCTS);return rows.length?rows:PRODUCTS;},async upsert(db,product){return db.collection('products').updateOne({id:product.id},{$set:product},{upsert:true});}};
export const OrderModel={collection:'orders',async create(db,order){return db.collection('orders').insertOne({...order,createdAt:new Date()});},async list(db){return db.collection('orders').find({}).sort({createdAt:-1}).toArray();}};
export const CouponModel={collection:'coupons'};
export const UserModel={collection:'users'};
