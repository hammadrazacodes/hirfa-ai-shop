// The shop's catalog. The page's grid and the assistant's tools both read it, so they never disagree.
// `keywords` holds the words shoppers use that the name lacks, in English and Arabic.

export const PRODUCTS = [
  { id: 'al-sadu-cushion', name: 'Al Sadu cushion', category: 'textiles', price: 180, stock: 8, origin: 'Al Ain',
    description: 'Handwoven cushion in red, black and white Sadu patterns.',
    keywords: ['sadu', 'weaving', 'pillow', 'majlis', 'home', 'gift', 'وسادة', 'سدو', 'هدية'] },
  { id: 'camel-wool-shawl', name: 'Camel wool shawl', category: 'textiles', price: 320, stock: 4, origin: 'Al Ain',
    description: 'Soft undyed wool, for cool desert evenings.',
    keywords: ['warm', 'winter', 'scarf', 'gift', 'شال', 'صوف', 'شتاء', 'هدية'] },
  { id: 'talli-scarf', name: 'Talli scarf', category: 'textiles', price: 140, stock: 15, origin: 'Sharjah',
    description: 'Light scarf edged with braided silver talli trim.',
    keywords: ['shayla', 'women', 'mother', 'embroidery', 'eid', 'gift', 'شيلة', 'وشاح', 'تلي', 'هدية'] },
  { id: 'clay-mabkhara', name: 'Clay mabkhara', category: 'pottery', price: 95, stock: 6, origin: 'Ras Al Khaimah',
    description: 'Hand shaped incense burner for bukhoor and oud.',
    keywords: ['incense', 'burner', 'bukhoor', 'oud', 'home', 'gift', 'مبخرة', 'بخور', 'عود', 'هدية'] },
  { id: 'finjan-set', name: 'Finjan cups, set of 6', category: 'pottery', price: 75, stock: 9, origin: 'Ras Al Khaimah',
    description: 'Small glazed cups for Arabic coffee.',
    keywords: ['coffee', 'cups', 'qahwa', 'gahwa', 'kitchen', 'gift', 'فنجان', 'فناجين', 'قهوة', 'هدية'] },
  { id: 'khoos-basket', name: 'Khoos palm basket', category: 'palm weaving', price: 110, stock: 12, origin: 'Fujairah',
    description: 'Basket braided by hand from dyed date palm leaves.',
    keywords: ['khous', 'storage', 'home', 'gift', 'خوص', 'سلة', 'نخيل', 'هدية'] },
  { id: 'surood-mat', name: 'Surood palm mat', category: 'palm weaving', price: 85, stock: 0, origin: 'Liwa',
    description: 'Round woven mat, laid under a shared meal.',
    keywords: ['khoos', 'khous', 'food', 'dining', 'table', 'kitchen', 'سرود', 'خوص'] },
  { id: 'wooden-dhow', name: 'Wooden dhow model', category: 'woodwork', price: 450, stock: 5, origin: 'Dubai',
    description: 'Model of a trading dhow with a cotton sail.',
    keywords: ['boat', 'ship', 'abra', 'souvenir', 'office', 'decor', 'gift', 'سفينة', 'داو', 'هدية'] },
  { id: 'mandoos-chest', name: 'Mandoos chest', category: 'woodwork', price: 620, stock: 3, origin: 'Abu Dhabi',
    description: 'Small keepsake chest with brass studs.',
    keywords: ['box', 'jewellery', 'storage', 'wedding', 'gift', 'مندوس', 'صندوق', 'هدية'] },
  { id: 'leather-naal', name: 'Leather naal sandals', category: 'leather', price: 260, stock: 10, origin: 'Dubai',
    description: 'Classic open sandals with a stitched strap.',
    keywords: ['shoes', 'men', 'father', 'eid', 'gift', 'نعال', 'صندل', 'هدية'] },
  { id: 'brass-dallah', name: 'Brass dallah', category: 'home', price: 380, stock: 7, origin: 'Dubai',
    description: 'Coffee pot with a long curved spout.',
    keywords: ['coffee', 'pot', 'qahwa', 'gahwa', 'kitchen', 'majlis', 'gift', 'دلة', 'قهوة', 'هدية'] },
  { id: 'pearl-bracelet', name: 'Pearl bracelet', category: 'jewellery', price: 290, stock: 6, origin: 'Ras Al Khaimah',
    description: 'A single strand of round pearls with a silver clasp.',
    keywords: ['women', 'mother', 'wedding', 'eid', 'gift', 'لؤلؤ', 'سوار', 'هدية'] },
];

export const CATEGORIES = [...new Set(PRODUCTS.map((product) => product.category))];

export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);

export const formatPrice = (amount) => `AED ${amount.toLocaleString('en-US')}`;

// The Arabic article is left off, so "الدلة" finds "دلة".
const wordsOf = (text) => (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).map((word) => word.replace(/^ال/, ''));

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
