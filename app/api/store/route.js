import {MongoClient} from 'mongodb';
import {PRODUCTS,COUPONS} from '../../../src/lib/seed';
export const dynamic='force-dynamic';
let client;
async function db(){if(!process.env.MONGODB_URI)return null;if(!client){client=new MongoClient(process.env.MONGODB_URI);await client.connect();}return client.db(process.env.MONGODB_DB||'nt37');}
export async function GET(){try{const d=await db();if(!d)return Response.json({source:'demo-seed',products:PRODUCTS,coupons:COUPONS});const products=await d.collection('products').find({}).toArray();if(!products.length)await d.collection('products').insertMany(PRODUCTS);return Response.json({source:'mongodb',products:products.length?products:PRODUCTS,coupons:COUPONS});}catch(e){return Response.json({source:'demo-fallback',error:String(e),products:PRODUCTS,coupons:COUPONS});}}
export async function POST(req){const body=await req.json();try{const d=await db();if(d&&body.type==='order')await d.collection('orders').insertOne({...body.order,createdAt:new Date()});if(d&&body.type==='product')await d.collection('products').updateOne({id:body.product.id},{$set:body.product},{upsert:true});return Response.json({ok:true,saved:!!d});}catch(e){return Response.json({ok:false,error:String(e)},{status:500});}}
