'use client';
import {useStore} from '../context/StoreContext';
import {CATEGORIES} from '../lib/seed';
import ServiceStrip from './ServiceStrip';
import CategoryRail from './CategoryRail';
import PromoGrid from './PromoGrid';
import ProductCategories from './ProductCategories';
import FlashSale from './FlashSale';
import ProductCatalog from './ProductCatalog';
import BrandRow from './BrandRow';
import AppBanner from './AppBanner';
import StoreBenefits from './StoreBenefits';
import HomeHero from './HomeHero';

export default function Home(){const s=useStore();return <><HomeHero/><ServiceStrip/><CategoryRail onCategory={c=>s.setCat(CATEGORIES.includes(c)?c:CATEGORIES[0])}/><PromoGrid/><ProductCategories/><FlashSale/><ProductCatalog/><BrandRow/><AppBanner/><StoreBenefits/></>}
