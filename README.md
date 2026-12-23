# Coffee Shop menu
Requires Node 18+.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # output in dist/

## Edit
- `src/data/settings.json`: WhatsApp number (international format, e.g. 20XXXXXXXXXX), phone, address, hours. Empty fields stay hidden; ordering is disabled until the number is set.
- `src/data/menu.json`: items and prices. Options: `{"ar":"…","en":"…","price":5}` (price is added to the base price).

## Deploy
Vercel or Netlify: import the repository. Build command `npm run build`, output folder `dist`.

## Review before publishing
- English item names are translations; the PDF has none.
- The PDF's decorative letter stretching (ـــ) is removed from names.
- "كافيه لاتيه" was read from the page image; the PDF text layer garbles it.
