# NT37 E-commerce

Bangladesh e-commerce website like top BD sites (Daraz/Chaldal/Star Tech inspired), built with Next.js, React, Node.js API routes and MongoDB.

## Features (sob kichu)
- Banner carousel, flash sale with countdown, categories, search, sorting
- Product details, reviews, wishlist, cart, coupon (NT37 = 10% off over BDT 1000)
- Checkout: COD / bKash / Nagad / Card (demo payment, no real charge), Dhaka BDT 60 / outside BDT 120 delivery
- Signup/login, my orders, order tracking status
- Admin dashboard: products, orders, users, coupons, reports
- Mobile responsive, portfolio section for Abu Bin Naser (https://ab-naser.vercel.app)

## Demo login
Admin: admin@nt37.com / admin123

## Run
npm install && npm run dev

## MongoDB
Set MONGODB_URI (MongoDB Atlas) and optional MONGODB_DB=nt37 in Vercel Environment Variables. Without it, the app uses demo seed data; /api/store seeds products into MongoDB when connected and saves orders/products.

## Deploy
Import this repo in Vercel (free Hobby plan), framework Next.js, deploy.
