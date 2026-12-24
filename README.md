# Karakoram Resin

The website of Karakoram Resin, pure mountain shilajit (salajeet) from Gilgit-Baltistan, Pakistan. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `shop.html` | Packs and prices |
| `about.html` | About us |
| `studies.html` | Studies in simple words |
| `faq.html` | Questions and answers |
| `contact.html` | Contact |
| `returns.html`, `privacy.html` | Policies |

## See it on your computer

Open `index.html` in a browser.

## Change the shop

The settings are at the top of `app.js`:

- `whatsapp`: the number that receives orders
- `normal5`: the normal price of 5 Gram, used to work out the savings
- `social`: links for Facebook, Instagram, TikTok and YouTube
- `PACKS`: weight, name and price of each pack

If you change a price, also change it in `shop.html`, `index.html`, `faq.html` and `llms.txt`, because search engines read the prices there.

## Go live

See `HOW-TO-GO-LIVE.txt`. The pages use the address `https://karakoramresin.com/`. If the site will use another address, replace it in every `.html` file, `sitemap.xml`, `robots.txt` and `llms.txt`.
