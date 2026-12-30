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

test('a search in Arabic finds the product', () => {
  assert.equal(ids(searchProducts({ query: 'أريد الدلة للقهوة' }))[0], 'brass-dallah');
  assert.equal(ids(searchProducts({ query: 'بخور' }))[0], 'clay-mabkhara');
});

test('a plural finds the singular', () => {
  assert.deepEqual(ids(searchProducts({ query: 'baskets' })), ['khoos-basket']);
});

test('price and stock filters hold', () => {
  assert.ok(searchProducts({ maxPrice: 100 }).every(({ price }) => price <= 100));
  assert.deepEqual(ids(searchProducts({ category: 'palm weaving', inStockOnly: true })), ['khoos-basket']);
});

test('the cart totals its lines and stops at the stock', () => {
  const cart = createCart();
  cart.add('mandoos-chest', 2);
  cart.add('talli-scarf');
  assert.equal(cart.contents().total, 1380);
  assert.throws(() => cart.add('mandoos-chest', 2), /Only 3/);
  assert.equal(cart.contents().count, 3);
});

test('the cart refuses unknown, sold out and fractional items', () => {
  const cart = createCart();
  assert.throws(() => cart.add('nothing'), /no product/);
  assert.throws(() => cart.add('surood-mat'), /out of stock/);
  assert.throws(() => cart.add('al-sadu-cushion', 0.5), /whole number/);
  assert.throws(() => cart.add('al-sadu-cushion', -1), /whole number/);
});

test('the cart survives a reload and drops a damaged record', () => {
  const storage = memoryStorage();
  createCart(storage).add('finjan-set', 2);
  assert.equal(createCart(storage).contents().count, 2);
  assert.equal(createCart(memoryStorage('not json')).contents().count, 0);
  assert.equal(createCart(memoryStorage('[["gone",1],["mandoos-chest",99]]')).contents().count, 3);
});

test('the assistant and the page share one cart', async () => {
  const cart = createCart();
  const tools = createTools(cart);
  await tools.callTool('add_to_cart', { productId: 'al-sadu-cushion', quantity: '2' });
  assert.equal(cart.contents().count, 2);
  await tools.callTool('remove_from_cart', { productId: 'al-sadu-cushion' });
  assert.equal(JSON.parse(await tools.callTool('view_cart')).count, 0);
});

test('a price written as text works, and the schema allows it', async () => {
  const tools = createTools(createCart());
  const [search] = await tools.listTools();
  assert.ok(search.inputSchema.properties.maxPrice.type.includes('string'));
  for (const maxPrice of [100, '100', ' 100 ']) {
    const { products } = JSON.parse(await tools.callTool('search_products', { maxPrice }));
    assert.deepEqual(ids(products), ['clay-mabkhara', 'finjan-set', 'surood-mat']);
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
