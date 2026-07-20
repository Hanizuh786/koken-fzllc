export const site = {
  name: 'Koken International FZ LLC',
  brand: 'FIVE SENSES',
  email: 'sales@koken-inc.cn',
  whatsapp: '+971 56 505 3048',
  whatsappLink: 'https://wa.me/971565053048',
  linkedIn: 'https://www.linkedin.com/company/kokenstick',
  address: 'Al Hamra Industrial Zone-FZ RAK, Ras Al Khaimah, UAE',
  city: 'Ras Al Khaimah',
  country: 'United Arab Emirates'
};

export const tobaccoProducts = [
  { slug: 'bronzy', name: 'Bronzy', category: 'Tobacco Sticks', page: 6, colour: '#9a512b', notes: ['High Aroma', 'Medium Bodied', 'Hint of Cocoa'], seo: 'bronzy heat not burn tobacco sticks UAE' },
  { slug: 'blue', name: 'Blue', category: 'Tobacco Sticks', page: 7, colour: '#1b65a5', notes: ['Fresh/High Aroma', 'Medium Bodied', 'Menthol Experience'], seo: 'blue menthol heat not burn sticks UAE' },
  { slug: 'silver', name: 'Silver', category: 'Tobacco Sticks', page: 8, colour: '#aeb5b8', notes: ['Balanced Aroma', 'Medium Bodied', 'Hints of Spice & Vanilla'], seo: 'silver heat not burn sticks UAE' },
  { slug: 'menthol', name: 'Menthol', category: 'Tobacco Sticks', page: 9, colour: '#00aeb6', notes: ['Balanced Aroma', 'Medium Bodied', 'Cool Mint Leaves'], seo: 'menthol heat not burn sticks distributor' },
  { slug: 'tobacco', name: 'Tobacco', category: 'Tobacco Sticks', page: 10, colour: '#bf2a25', notes: ['Rounded Aroma', 'Medium Bodied', 'Deep Tobacco'], seo: 'tobacco heat not burn sticks supplier UAE' },
  { slug: 'blueberry-tobacco', name: 'Blueberry', category: 'Tobacco Sticks', page: 11, colour: '#6555a7', notes: ['High Aroma', 'Full Bodied', 'Blueberry Aroma'], seo: 'blueberry heat not burn tobacco sticks' },
  { slug: 'green', name: 'Green', category: 'Tobacco Sticks', page: 12, colour: '#22a447', notes: ['Strong Aroma', 'Full Bodied', 'Cool Herbal Aroma'], seo: 'green heat not burn tobacco sticks supplier' },
  { slug: 'yellow', name: 'Yellow', category: 'Tobacco Sticks', page: 13, colour: '#c6af4c', notes: ['Strong Aroma', 'Medium Bodied', 'Citrus-Peel Aroma'], seo: 'yellow citrus heat not burn sticks UAE' },
  { slug: 'haze', name: 'Haze', category: 'Tobacco Sticks', page: 14, colour: '#9d6b50', notes: ['High Aroma', 'Full Bodied', 'Smooth Hazelnut Aroma'], seo: 'haze hazelnut heat not burn sticks' },
  { slug: 'vanilla', name: 'Vanilla', category: 'Tobacco Sticks', page: 15, colour: '#c5a567', notes: ['High Aroma', 'Full Bodied', 'Sweet/Vanilla Aroma'], seo: 'vanilla heat not burn sticks distributor' }
];

export const herbalProducts = [
  { slug: 'blueberry-herbal', name: 'Blueberry', category: 'Herbal Sticks', page: 17, colour: '#5950b0', notes: ['Herbal sticks', 'Blueberry profile', 'Smooth experience'], seo: 'blueberry herbal heat not burn sticks' },
  { slug: 'tomentose-pummelo-peel', name: 'Tomentose Pummelo Peel', category: 'Herbal Sticks', page: 18, colour: '#b8904e', notes: ['Nicotine Free', 'Herbal sticks', 'Pummelo peel profile'], seo: 'nicotine free herbal sticks pummelo peel' },
  { slug: 'strawberry', name: 'Strawberry', category: 'Herbal Sticks', page: 19, colour: '#d52a32', notes: ['Herbal sticks', 'Strawberry profile', 'Smooth experience'], seo: 'strawberry herbal heat not burn sticks' },
  { slug: 'mint-herbal', name: 'Mint', category: 'Herbal Sticks', page: 20, colour: '#33b75c', notes: ['Nicotine Free', 'Herbal sticks', 'Mint profile'], seo: 'nicotine free mint herbal sticks' },
  { slug: 'mango', name: 'Mango', category: 'Herbal Sticks', page: 21, colour: '#f2a03c', notes: ['Herbal sticks', 'Mango profile', 'Smooth experience'], seo: 'mango herbal heat not burn sticks' },
  { slug: 'coffee', name: 'Coffee', category: 'Herbal Sticks', page: 22, colour: '#7a5434', notes: ['Herbal sticks', 'Coffee profile', 'Smooth experience'], seo: 'coffee herbal heat not burn sticks' }
];

export const allProducts = [...tobaccoProducts, ...herbalProducts];

export const markets = [
  { slug: 'uae', name: 'UAE', title: 'Heat Not Burn Products Supplier in UAE', city: 'Ras Al Khaimah' },
  { slug: 'dubai', name: 'Dubai', title: 'Heat Not Burn Sticks Distributor Enquiries in Dubai', city: 'Dubai' },
  { slug: 'abu-dhabi', name: 'Abu Dhabi', title: 'HNB Product Supplier Enquiries in Abu Dhabi', city: 'Abu Dhabi' },
  { slug: 'ras-al-khaimah', name: 'Ras Al Khaimah', title: 'Koken International FZ LLC in Ras Al Khaimah', city: 'Ras Al Khaimah' },
  { slug: 'gcc', name: 'GCC', title: 'GCC Heat Not Burn Distributor and OEM Enquiries', city: 'GCC' },
  { slug: 'middle-east', name: 'Middle East', title: 'Middle East HNB Products and Private Label Enquiries', city: 'Middle East' }
];

export const imageForPage = (page) => `/pdf-designs/page-${String(page).padStart(2, '0')}.webp`;
export const thumbForPage = (page) => `/pdf-designs/thumb-${String(page).padStart(2, '0')}.webp`;
