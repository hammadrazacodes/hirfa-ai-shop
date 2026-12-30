import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCart } from '../src/cart.js';
import { PRODUCTS, searchProducts } from '../src/products.js';
import { createTools } from '../src/tools.js';

const ids = (products) => products.map(({ id }) => id);

function memoryStorage(saved) {
  let value = saved ?? null;
  return { getItem: () => value, setItem: (_, next) => { value = next; } };
}

test('a search with no filter lists the whole catalog', () => {
  assert.equal(searchProducts().length, PRODUCTS.length);
});

test('a Roman Urdu search puts the warm shawl first', () => {
  assert.equal(ids(searchProducts({ query: 'sardi ke liye garam chadar' }))[0], 'swati-wool-shawl');
});

test('a plural finds the singular', () => {
  assert.deepEqual(ids(searchProducts({ query: 'shawls' })), ['ajrak-shawl', 'swati-wool-shawl']);
});

test('price and stock filters hold', () => {
  assert.ok(searchProducts({ maxPrice: 2000 }).every(({ price }) => price <= 2000));
  assert.deepEqual(ids(searchProducts({ category: 'woodwork', inStockOnly: true })), ['carved-box']);
});

test('the cart totals its lines and stops at the stock', () => {
  const cart = createCart();
  cart.add('camel-skin-lamp', 2);
  cart.add('glass-bangles');
  assert.equal(cart.contents().total, 15650);
  assert.throws(() => cart.add('camel-skin-lamp', 2), /Only 3/);
  assert.equal(cart.contents().count, 3);
});

test('the cart refuses unknown, sold out and fractional items', () => {
  const cart = createCart();
  assert.throws(() => cart.add('nothing'), /no product/);
  assert.throws(() => cart.add('walnut-tray'), /out of stock/);
  assert.throws(() => cart.add('ajrak-shawl', 0.5), /whole number/);
  assert.throws(() => cart.add('ajrak-shawl', -1), /whole number/);
});

test('the cart survives a reload and drops a damaged record', () => {
  const storage = memoryStorage();
  createCart(storage).add('sindhi-topi', 2);
  assert.equal(createCart(storage).contents().count, 2);
  assert.equal(createCart(memoryStorage('not json')).contents().count, 0);
  assert.equal(createCart(memoryStorage('[["gone",1],["camel-skin-lamp",99]]')).contents().count, 3);
});

test('the assistant and the page share one cart', async () => {
  const cart = createCart();
  const tools = createTools(cart);
  await tools.callTool('add_to_cart', { productId: 'ajrak-shawl', quantity: '2' });
  assert.equal(cart.contents().count, 2);
  await tools.callTool('remove_from_cart', { productId: 'ajrak-shawl' });
  assert.equal(JSON.parse(await tools.callTool('view_cart')).count, 0);
});

test('a price written as text works, and the schema allows it', async () => {
  const tools = createTools(createCart());
  const [search] = await tools.listTools();
  assert.ok(search.inputSchema.properties.maxPrice.type.includes('string'));
  for (const maxPrice of [2000, '2000', '2,000']) {
    const { products } = JSON.parse(await tools.callTool('search_products', { maxPrice }));
    assert.deepEqual(ids(products), ['sindhi-topi', 'blue-pottery-bowl', 'glass-bangles']);
  }
});

test('the tools refuse arguments outside their schema', async () => {
  const tools = createTools(createCart());
  await assert.rejects(tools.callTool('search_products', { maxPrice: 'cheap' }), /maxPrice/);
  await assert.rejects(tools.callTool('search_products', { category: 'cars' }), /category/);
  await assert.rejects(tools.callTool('toString', {}), /Unknown tool/);
});

test('only the tools that change nothing are marked read only', async () => {
  const readOnly = (await createTools(createCart()).listTools()).filter(({ annotations }) => annotations.readOnlyHint);
  assert.deepEqual(readOnly.map(({ name }) => name), ['search_products', 'view_cart']);
});
