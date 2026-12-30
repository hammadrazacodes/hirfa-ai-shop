// The tools the assistant may call. They run in the page, so the shop needs no server: AI Connect takes any object
// with `listTools` and `callTool`. The model's arguments are untrusted input, so each one is checked here.

import { CATEGORIES, searchProducts } from './products.js';

// Some models write a number as text, such as "5000", and their provider refuses the call when the schema allows
// numbers alone. The schema therefore takes both, and `readNumber` turns the text into a number.
const rupees = (description) => ({ type: ['number', 'string'], description });

const DEFINITIONS = [
  {
    name: 'search_products',
    description: 'Search the shop. Every argument is optional, and with none it lists the whole catalog. '
      + 'Prices are in Pakistani rupees, and a product with a stock of 0 is sold out.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'A few key words in English or Roman Urdu, such as "warm shawl".' },
        category: { type: 'string', enum: CATEGORIES },
        minPrice: rupees('The lowest price in rupees, digits only, such as 1000.'),
        maxPrice: rupees('The highest price in rupees, digits only, such as 5000.'),
      },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'view_cart',
    description: 'Read what the cart holds and its total.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'add_to_cart',
    description: 'Add a product to the cart. Take productId from a search result.',
    inputSchema: {
      type: 'object',
      properties: {
        productId: { type: 'string' },
        quantity: { type: ['integer', 'string'], description: 'A whole number, 1 when left out.' },
      },
      required: ['productId'],
    },
    annotations: { readOnlyHint: false, destructiveHint: false },
  },
  {
    name: 'remove_from_cart',
    description: 'Remove a product from the cart, whatever its quantity.',
    inputSchema: { type: 'object', properties: { productId: { type: 'string' } }, required: ['productId'] },
    annotations: { readOnlyHint: false, destructiveHint: true },
  },
];

function readNumber(value, name) {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  const number = typeof value === 'string' && value.trim() !== '' ? Number(value.replaceAll(',', '')) : value;
  if (typeof number !== 'number' || !Number.isFinite(number) || number < 0) {
    throw new Error(`${name} must be a number of 0 or more, or left out.`);
  }
  return number;
}

function readCategory(value) {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  if (!CATEGORIES.includes(value)) {
    throw new Error(`category must be one of ${CATEGORIES.join(', ')}, or left out.`);
  }
  return value;
}

function search(args) {
  const products = searchProducts({
    query: typeof args.query === 'string' ? args.query : '',
    category: readCategory(args.category),
    minPrice: readNumber(args.minPrice, 'minPrice'),
    maxPrice: readNumber(args.maxPrice, 'maxPrice'),
  });
  return { products: products.map(({ keywords, ...product }) => product) };
}

export function createTools(cart) {
  const actions = {
    search_products: search,
    view_cart: () => cart.contents(),
    add_to_cart({ productId, quantity }) {
      cart.add(productId, readNumber(quantity, 'quantity') ?? 1);
      return { cart: cart.contents() };
    },
    remove_from_cart({ productId }) {
      cart.remove(productId);
      return { cart: cart.contents() };
    },
  };

  return {
    async listTools() {
      return DEFINITIONS;
    },
    // AI Connect hands a thrown message to the model as a tool error, so the model can correct itself.
    async callTool(name, args) {
      if (!Object.hasOwn(actions, name)) {
        throw new Error(`Unknown tool ${name}.`);
      }
      return JSON.stringify(actions[name](args ?? {}));
    },
  };
}
