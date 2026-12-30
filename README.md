# Dastkari: a shop whose AI assistant fills the real cart

Dastkari is a demo shop of Pakistani handicrafts built with [AI Connect](https://github.com/tensorpass/aiconnect). A shopper asks for "a gift for my mother under Rs 5,000", in English, Urdu or Roman Urdu. The assistant searches the catalog, shows matching products with working buttons, and adds one to the cart once the shopper approves.

It is a static site with no server, no build step and no provider key.

**Live demo:** https://hammadrazacodes.github.io/dastkari-ai-shop/

![The assistant answers a Roman Urdu question with two shawls and asks before it adds one to the cart](docs/assistant.png)

*The screenshot uses a scripted wallet and a scripted answer. The shop, the search, the approval card and the cart are the real ones.*

## Run it

You need Node.js 20 or later. There is nothing to install.

```bash
npm start    # http://localhost:4173
npm test
```

To let visitors use free answers and Sign in with TensorPass, create a [site key](https://github.com/tensorpass/aiconnect#the-site-key) for your domain and paste it into `data-site-key` in `index.html`.

## How it works

| File | What it does |
| --- | --- |
| `src/products.js` | The catalog and its search, which also knows Roman Urdu words such as *chadar* and *garam* |
| `src/cart.js` | One cart with stock limits, saved in the browser |
| `src/tools.js` | The four tools the assistant may call, with every argument checked |
| `src/app.js` | Draws the page and connects the chat to the tools |
| `src/art.js` | The product drawings |

Three choices shaped it:

1. **The tools run in the page.** The chat's `tools` property takes any object with `listTools` and `callTool`, so a small shop on static hosting needs no MCP server. A shop with real orders would move them to one and check prices and stock there.
2. **The page and the assistant share one cart.** Both call the same functions, so the assistant cannot add an item that is sold out.
3. **Reading is free, changing asks first.** Searching runs at once. Adding or removing an item shows an approval card in the chat.

## Limits

The products and prices are invented, and there is no checkout. The cart lives in one browser.

## AI assistance

Claude Opus 5.6 wrote the code, the tests and this README with me.

## Licence

MIT
