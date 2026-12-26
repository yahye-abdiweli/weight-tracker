# Weight tracker

A phone app for weight, food, water, steps and gym sessions. It installs from the browser, works offline and syncs between devices.

There is no build step. The app is `index.html`, plus fonts, icons, a manifest, `foods.js`, a barcode reader in `scan/` and `sw.js` for offline use.

## Your data

Nothing personal is in this repository. Goals, meals and logs are entered in the app, saved on the device, and synced to your own Supabase project if you sign in.

## Food search and barcodes

- Everyday foods are built in (`foods.js`) and work offline. The values come from [McCance and Widdowson's Composition of Foods Integrated Dataset 2021](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid) by Public Health England. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). The short names and typical portions are this app's own.
- Shop products and barcodes are looked up in [Open Food Facts](https://world.openfoodfacts.org), under the [Open Database Licence](https://opendatacommons.org/licenses/odbl/1-0/). Volunteers type them in, so they can be wrong. Only the search words or the barcode are sent, and only when you search or scan. The app stays within its limits of 10 searches and 15 products a minute.
- Barcodes are read on the device by [zxing-wasm](https://github.com/Sec-ant/zxing-wasm). Pictures never leave it. Licences are in `scan/LICENSES.txt`.

## Setting up sync

1. Run `supabase/schema.sql`, then `supabase/watch.sql`, in a new Supabase project.
2. Put the project's URL and **publishable** key in `config.js`. Both are safe to publish, because the database rules limit each person to their own rows. Never add a secret key.

3. In the project's Authentication settings, under URL Configuration, set the Site URL to the app's address, so sign-in links in emails open the app.

With `config.js` left empty, the app keeps everything on the device.

## How sync works

- Changes save on the device first and wait in an outbox until the device is online.
- The database merges changes field by field, so edits made on two devices to different parts of a day are both kept. If both changed the same thing, the last one to sync wins.
- Apple Watch data arrives through `add_watch` from an iPhone Shortcut. It sends active calories, exercise minutes, steps and stand hours. Its key can only add watch data for the last week.

After changing a font, an icon, `foods.js`, `scan/` or `config.js`, raise the number in `CACHE` in `sw.js` so phones fetch the new copy.

## Budget app

`budget/` is a separate app that shares this site, the sign-in, `config.js` and the fonts. It has its own table, `budget_docs`, its own `sw.js` and its own saved data on the device. Nothing in it touches the tracker's data.

- Run `supabase/budget.sql` after `schema.sql` to set it up.
- No personal figures are in the code. Bills, debts and first limits are read from the `plan` row in the signed-in person's own account. Its fields are described at the top of the script in `budget/index.html`.
- After changing an icon, a font, `config.js` or the spreadsheet reader, raise the number in `CACHE` in `budget/sw.js` too.
- `xlsx.full.min.js` is SheetJS 0.18.5 (Apache 2.0), kept here so imports work offline.
