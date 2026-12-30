// Draws the shop and gives the chat its tools. Text enters the page through textContent only.

import { drawingOf } from './art.js';
import { createCart } from './cart.js';
import { CATEGORIES, PRODUCTS, findProduct, formatPrice } from './products.js';
import { createTools } from './tools.js';

const $ = (selector) => document.querySelector(selector);

function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

const cart = createCart(browserStorage());
const chat = $('aiconnect-chat');
const cartDialog = $('#cart');

function make(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function button(text, action, id, className) {
  const node = make('button', className, text);
  node.type = 'button';
  node.dataset[action] = id;
  return node;
}

function addButton(product) {
  const node = button(product.stock ? 'Add to cart' : 'Out of stock', 'add', product.id, 'add');
  node.disabled = product.stock === 0;
  node.setAttribute('aria-label', `${node.textContent}: ${product.name}`);
  return node;
}

function productCard(product) {
  const card = make('li', 'product');
  const buy = make('div', 'buy');
  buy.append(make('strong', 'price', formatPrice(product.price)), addButton(product));
  card.append(drawingOf(product.id), make('h3', '', product.name), make('p', 'origin', `Made in ${product.origin}`),
    make('p', 'description', product.description), buy);
  return card;
}

function drawProducts(category = 'all') {
  const shown = PRODUCTS.filter((product) => category === 'all' || product.category === category);
  $('#products').replaceChildren(...shown.map(productCard));
  for (const filter of $('#filters').children) {
    filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
  }
}

function drawCart() {
  const { items, count, total } = cart.contents();
  $('#cart-count').textContent = count;
  $('#cart-open').setAttribute('aria-label', `Open cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  $('#cart-total').textContent = formatPrice(total);
  $('#cart-empty').hidden = count > 0;
  $('#cart-sum').hidden = count === 0;
  $('#cart-items').replaceChildren(...items.map((item) => {
    const row = make('li', 'row');
    const words = make('div', 'row-words');
    words.append(make('strong', '', item.name), make('span', '', `${item.quantity} × ${formatPrice(item.price)}`));
    const remove = button('Remove', 'remove', item.id, 'remove');
    remove.setAttribute('aria-label', `Remove ${item.name}`);
    row.append(words, make('span', 'price', formatPrice(item.lineTotal)), remove);
    return row;
  }));
}

let noticeTimer;
function notify(text) {
  $('#notice').textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 4000);
}

function change(action, done) {
  try {
    action();
    notify(done);
  } catch (error) {
    notify(error.message);
  }
}

// One listener serves the grid, the cart and the cards the chat draws.
document.addEventListener('click', ({ target }) => {
  const pressed = target.closest?.('button');
  const { add, remove, filter } = pressed?.dataset ?? {};
  if (add) {
    change(() => cart.add(add), `${findProduct(add).name} added to your cart.`);
  } else if (remove) {
    change(() => cart.remove(remove), `${findProduct(remove).name} removed.`);
  } else if (filter) {
    drawProducts(filter);
  }
});

$('#cart-open').addEventListener('click', () => cartDialog.showModal());
$('#cart-close').addEventListener('click', () => cartDialog.close());
$('#ask').addEventListener('click', () => chat.setAttribute('open', ''));

// The products of the turn's last search, drawn under the answer with working buttons.
function searchResultCards(turn) {
  const search = turn.tools.findLast(({ call, result }) => call.name === 'search_products' && result);
  let found;
  try {
    found = JSON.parse(search.result).products.slice(0, 4);
  } catch {
    return null;
  }
  if (found.length === 0) {
    return null;
  }
  const list = make('ul', 'chat-cards');
  for (const { id } of found) {
    const product = findProduct(id);
    const card = make('li', 'chat-card');
    const words = make('div', 'row-words');
    words.append(make('strong', '', product.name), make('span', '', formatPrice(product.price)));
    card.append(drawingOf(id), words, addButton(product));
    list.append(card);
  }
  return list;
}

chat.tools = createTools(cart);
// Searching runs at once. A change to the cart waits for the shopper's yes on a card in the chat.
chat.approval = {
  mode: 'ask',
  rules: [
    { tool: 'add_to_cart', effect: 'ask' },
    { tool: 'remove_from_cart', effect: 'ask' },
  ],
};
chat.renderToolResults = searchResultCards;

$('#filters').replaceChildren(...['all', ...CATEGORIES].map((category) => (
  button(category[0].toUpperCase() + category.slice(1), 'filter', category, 'filter'))));
$('#showcase').replaceChildren(...['blue-pottery-vase', 'truck-art-lantern', 'multani-khussa', 'ajrak-shawl']
  .map(drawingOf));
cart.subscribe(drawCart);
drawProducts();
drawCart();
