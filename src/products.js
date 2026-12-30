// The shop's catalog. The page's grid and the assistant's tools both read it, so they never disagree.
// `keywords` holds the words shoppers use that the name lacks, including Roman Urdu.

export const PRODUCTS = [
  { id: 'ajrak-shawl', name: 'Ajrak shawl', category: 'textiles', price: 3200, stock: 8, origin: 'Sindh',
    description: 'Block printed cotton in indigo and madder red.',
    keywords: ['chadar', 'dupatta', 'scarf', 'cotton', 'gift'] },
  { id: 'swati-wool-shawl', name: 'Swati wool shawl', category: 'textiles', price: 6800, stock: 4, origin: 'Swat',
    description: 'Handwoven wool with a patterned border, for cold evenings.',
    keywords: ['chadar', 'garam', 'warm', 'winter', 'sardi', 'gift'] },
  { id: 'sindhi-topi', name: 'Sindhi topi', category: 'textiles', price: 1400, stock: 15, origin: 'Sindh',
    description: 'Embroidered cap with small mirrors around the band.',
    keywords: ['cap', 'hat', 'mirror', 'gift'] },
  { id: 'blue-pottery-vase', name: 'Blue pottery vase', category: 'pottery', price: 2900, stock: 6, origin: 'Multan',
    description: 'Glazed vase painted with cobalt flowers.',
    keywords: ['guldan', 'kashi', 'flowers', 'home', 'ghar', 'gift'] },
  { id: 'blue-pottery-bowl', name: 'Blue pottery bowl', category: 'pottery', price: 1800, stock: 9, origin: 'Multan',
    description: 'Serving bowl with a painted rim.',
    keywords: ['piyala', 'kashi', 'kitchen', 'dish', 'home', 'ghar'] },
  { id: 'carved-box', name: 'Carved sheesham box', category: 'woodwork', price: 4200, stock: 5, origin: 'Chiniot',
    description: 'Keepsake box in sheesham wood with a carved lid.',
    keywords: ['dabba', 'lakri', 'wooden', 'jewellery', 'storage', 'gift'] },
  { id: 'walnut-tray', name: 'Walnut serving tray', category: 'woodwork', price: 5200, stock: 0, origin: 'Swat',
    description: 'Solid walnut tray with carved handles.',
    keywords: ['lakri', 'wooden', 'tea', 'chai', 'kitchen', 'home'] },
  { id: 'peshawari-chappal', name: 'Peshawari chappal', category: 'leather', price: 5500, stock: 7, origin: 'Peshawar',
    description: 'Leather sandals with a stitched double sole.',
    keywords: ['shoes', 'jootay', 'sandals', 'men', 'eid'] },
  { id: 'multani-khussa', name: 'Multani khussa', category: 'leather', price: 3900, stock: 10, origin: 'Multan',
    description: 'Soft leather shoes with gold thread embroidery.',
    keywords: ['shoes', 'jootay', 'jutti', 'women', 'shaadi', 'wedding', 'eid'] },
  { id: 'camel-skin-lamp', name: 'Camel skin lamp', category: 'home', price: 7500, stock: 3, origin: 'Multan',
    description: 'Hand painted lamp that throws a warm patterned light.',
    keywords: ['naqashi', 'light', 'roshni', 'decor', 'ghar', 'gift'] },
  { id: 'truck-art-lantern', name: 'Truck art lantern', category: 'home', price: 2400, stock: 12, origin: 'Rawalpindi',
    description: 'Metal lantern painted in bright truck art colours.',
    keywords: ['light', 'roshni', 'colourful', 'decor', 'ghar', 'gift'] },
  { id: 'glass-bangles', name: 'Glass bangles, set of 12', category: 'jewellery', price: 650, stock: 30,
    origin: 'Hyderabad', description: 'A dozen glass bangles in mixed colours.',
    keywords: ['churiyan', 'choori', 'women', 'eid', 'shaadi', 'wedding', 'gift'] },
];

export const CATEGORIES = [...new Set(PRODUCTS.map((product) => product.category))];

export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);

export const formatPrice = (amount) => `Rs ${amount.toLocaleString('en-US')}`;

const wordsOf = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

// How many of the query's words the product holds. Words match by their start, so "shawls" finds "shawl".
function score(product, words) {
  const held = wordsOf([product.name, product.category, product.origin, product.description, ...product.keywords]
    .join(' '));
  return words.filter((word) => held.some((own) => own.startsWith(word) || (own.length > 3 && word.startsWith(own))))
    .length;
}

// The products that match, best match first. Every filter is optional.
export function searchProducts({ query = '', category, minPrice = 0, maxPrice = Infinity, inStockOnly = false } = {}) {
  const words = wordsOf(query).filter((word) => word.length > 2);
  return PRODUCTS
    .filter((product) => (!category || product.category === category)
      && product.price >= minPrice && product.price <= maxPrice && (!inStockOnly || product.stock > 0))
    .map((product) => ({ product, points: score(product, words) }))
    .filter(({ points }) => words.length === 0 || points > 0)
    .sort((a, b) => b.points - a.points)
    .map(({ product }) => product);
}
