// The cart. The page's buttons and the assistant's tools change this one object, so stock limits hold for both.

import { findProduct } from './products.js';

const STORAGE_KEY = 'dastkari:cart';

// Reads the saved cart, dropping whatever the catalog no longer sells or a visitor edited by hand.
function restore(storage) {
  const quantities = new Map();
  try {
    for (const [id, quantity] of JSON.parse(storage?.getItem(STORAGE_KEY) ?? '[]')) {
      const stock = findProduct(id)?.stock ?? 0;
      if (Number.isInteger(quantity) && quantity > 0 && stock > 0) {
        quantities.set(id, Math.min(quantity, stock));
      }
    }
  } catch {
    // An unreadable record starts an empty cart.
    quantities.clear();
  }
  return quantities;
}

export function createCart(storage) {
  const quantities = restore(storage);
  const listeners = new Set();

  function changed() {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify([...quantities]));
    } catch {
      // Private windows may refuse storage. The cart then lasts until the page closes.
    }
    listeners.forEach((listener) => listener());
  }

  function contents() {
    const items = [...quantities].map(([id, quantity]) => {
      const { name, price } = findProduct(id);
      return { id, name, price, quantity, lineTotal: price * quantity };
    });
    return {
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      total: items.reduce((sum, item) => sum + item.lineTotal, 0),
    };
  }

  return {
    contents,

    // Throws with a sentence a shopper or the model can act on.
    add(id, quantity = 1) {
      const product = findProduct(id);
      if (!product) {
        throw new Error(`There is no product with the id "${id}". Search the catalog for the right id.`);
      }
      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error('The quantity must be a whole number of 1 or more.');
      }
      if (product.stock === 0) {
        throw new Error(`${product.name} is out of stock.`);
      }
      const held = quantities.get(id) ?? 0;
      if (held + quantity > product.stock) {
        throw new Error(`Only ${product.stock} of ${product.name} in stock, and the cart already holds ${held}.`);
      }
      quantities.set(id, held + quantity);
      changed();
    },

    remove(id) {
      if (!quantities.delete(id)) {
        throw new Error(`The cart does not hold "${id}".`);
      }
      changed();
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
