---
title: OctoResell – Crosslisting Extension for Resellers
description: My browser extension that copies a listing from one marketplace to ten others, photos included, and takes the other copies down when the item sells. eBay, Poshmark, Mercari, Depop, Etsy, Vinted, Facebook, Grailed, Whatnot, Vestiaire Collective and OfferUp.
tags: [Browser Extension, E-commerce, Resellers, SaaS, Paddle]
image: "/images/my_projects/octoresell/cover.webp"
createdAt: 2026-10-19T00:00:00.000Z
updatedAt: 2026-12-10T00:00:00.000Z
createdBy: "Hoceine EL IDRISSI"
---

## OctoResell – Crosslisting Extension for Resellers

### Overview

Resellers sell the same item on several marketplaces at once, because whichever one finds the buyer first wins. That means typing the same title, description, price, brand and size into a different form on every marketplace, uploading the same photos again each time, and then remembering to take the item down everywhere once it sells.

OctoResell is a browser extension that does the repetitive part. It copies a listing from one marketplace and fills in the listing form on the others, photos included. The reseller checks the details and presses the marketplace's own post button.

I built it alone and run it as my own product. It started as Crosslisty with seven marketplaces and now works with eleven: eBay, Poshmark, Mercari, Depop, Etsy, Vinted, Facebook, Grailed, Whatnot, Vestiaire Collective and OfferUp, in Chrome, Brave and Edge.

![The OctoResell landing page: list once, sell on eleven marketplaces](/images/my_projects/octoresell/cover.webp)

### How it works

1. **Import.** Open any of your listings and click *Import to OctoResell*. Photos, title, description, price, brand, size and condition are saved.
2. **Send.** Press one marketplace, or send to all of them. OctoResell opens each marketplace's listing form in its own tab, and the form fills itself in.
3. **Check and post.** Category and condition are picked too. A checklist shows what was filled and what still needs a look, with a button that jumps to each field.

It runs in the reseller's own browser, with the accounts they are already signed in to. There are no passwords to hand over, and listings stay on their computer.

![How it works: import a listing, send it, then check and post](/images/my_projects/octoresell/how-it-works.webp)

### What it handles

- **Photos come along**: full-size photos are uploaded to the new listing, up to each marketplace's limit, with a photo editor for cropping, rotating and brightness
- **Fits each marketplace**: titles are shortened to each site's limit, and contact details are left out so listings aren't removed for sharing them
- **Sold once, removed everywhere**: while the browser is open, linked listings are checked about every 15 minutes. A sale only counts after it is confirmed twice, then the other copies are removed, or opened in one click where the marketplace needs the seller to end it
- **Price per marketplace**: raise or lower the price by a percentage to cover each marketplace's fees
- **Whole shop at once**: bulk delist and relist, an orders page with fees and profit, and price drops on unsold items

### Never posts without the seller

By default OctoResell only fills in forms, the same as typing them by hand, and the seller presses the post button. Auto-post is opt-in, posts only forms with nothing left to check, and waits 5 seconds so it can be cancelled. A sold item is removed from other marketplaces only after the seller says yes, unless they turn on automatic removal.

### Try it

The free plan gives 5 form fills a day on all eleven marketplaces, with no card and no time limit. Pro is $15 a month or $149 a year, free for 14 days, with unlimited fills on up to 3 browsers, billed through Paddle. It's at [octoresell.com](https://octoresell.com?ref=portfolio).
