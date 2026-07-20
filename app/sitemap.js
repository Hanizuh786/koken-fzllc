import { allProducts, markets } from '../lib/data';
const base='https://koken-international.example';
export default function sitemap(){return ['','/tobacco-sticks','/herbal-sticks','/devices','/custom-branding','/about','/contact',...allProducts.map(p=>`/products/${p.slug}`),...markets.map(m=>`/geo/${m.slug}`)].map(url=>({url:base+url,lastModified:new Date(),changeFrequency:'weekly',priority:url===''?1:.8}))}
