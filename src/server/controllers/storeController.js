import {getDb} from '../config/db';
import {ProductModel,OrderModel} from '../models/storeModels';
import {PRODUCTS,COUPONS} from '../../lib/seed';
export async function getStore(){try{const db=await getDb();if(!db)return Response.json({source:'demo-seed',products:PRODUCTS,coupons:COUPONS});return Response.json({source:'mongodb',products:await ProductModel.list(db),coupons:COUPONS});}catch(e){return Response.json({source:'demo-fallback',error:String(e),products:PRODUCTS,coupons:COUPONS});}}
export async function postStore(req){const body=await req.json();try{const db=await getDb();if(db&&body.type==='order')await OrderModel.create(db,body.order);if(db&&body.type==='product')await ProductModel.upsert(db,body.product);return Response.json({ok:true,saved:!!db});}catch(e){return Response.json({ok:false,error:String(e)},{status:500});}}
