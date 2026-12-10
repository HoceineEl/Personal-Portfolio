---
title: OctoResell – Crosslisting App and Auto Delist Extension for Resellers
description: How I built OctoResell, a crosslisting browser extension that copies a listing to eBay, Poshmark, Mercari, Depop, Etsy, Vinted, Facebook, Grailed, Whatnot, Vestiaire Collective and OfferUp, photos included, and auto delists sold items everywhere else. Features, pricing, comparison and how it works under the hood.
tags: [Browser Extension, Crosslisting, Resellers, E-commerce, SaaS, Paddle, Cloudflare Workers]
image: "/images/my_projects/octoresell/cover.webp"
createdAt: 2026-10-19T00:00:00.000Z
updatedAt: 2026-12-10T00:00:00.000Z
createdBy: "Hoceine EL IDRISSI"
---

## OctoResell – Crosslisting App and Auto Delist Extension for Resellers

### Overview

Resellers sell the same item on several marketplaces at once, because whichever one finds the buyer first wins. A pair of jeans might sit on eBay, Poshmark, Mercari, Depop and Vinted at the same time. That means typing the same title, description, price, brand and size into a different form on every marketplace, uploading the same photos again each time, and then remembering to take the item down everywhere once it sells. Forget one, and the item sells twice.

[OctoResell](https://octoresell.com?ref=portfolio) is a crosslisting app for resellers that does the repetitive part. It is a browser extension for Chrome, Brave and Edge. It copies a listing from one marketplace and fills in the listing form on the others, photos included. When the item sells, it takes the other copies down.

I designed, built and run it alone, as my own product. It started in October 2026 as Crosslisty, a seven-marketplace extension, and grew into OctoResell. Today it supports eleven marketplaces, has an optional AI listing writer, an orders page, bulk tools, and a free plan with no time limit.

![The OctoResell landing page: list once, sell on eleven marketplaces](/images/my_projects/octoresell/cover.webp)

### Supported marketplaces

You can import from any of these and [crosslist](https://octoresell.com/crosslisting) to the others:

- **eBay**
- **Poshmark**
- **Mercari**
- **Depop**
- **Etsy**
- **Vinted**, including its [European sites](https://octoresell.com/crosslist-vinted-europe)
- **Facebook Marketplace**
- **Grailed**
- **Whatnot**
- **Vestiaire Collective** (beta)
- **OfferUp** (beta)

Each pair has its own step-by-step guide, for example [eBay to Poshmark](https://octoresell.com/crosslist/ebay-to-poshmark), [Poshmark to Mercari](https://octoresell.com/crosslist/poshmark-to-mercari), [Depop to Vinted](https://octoresell.com/crosslist/depop-to-vinted) and [Mercari to eBay](https://octoresell.com/crosslist/mercari-to-ebay).

### How it works

1. **Import.** Open any of your listings and click *Import to OctoResell*. Photos, title, description, price, brand, size and condition are saved in your browser.
2. **Send.** Press one marketplace, or send to all of them. OctoResell opens each marketplace's listing form in its own tab, and the form fills itself in.
3. **Check and post.** Category and condition are picked too. A checklist shows what was filled and what still needs a look, with a button that jumps to each field. Then you press the marketplace's own post button.

It runs in your own browser, with the accounts you are already signed in to. There are no passwords to hand over, and your listings stay on your computer. The [getting started page](https://octoresell.com/getting-started) walks through the first crosslist.

![How it works: import a listing, send it, then check and post](/images/my_projects/octoresell/how-it-works.webp)

### Features

#### Crosslister

- **Photos come along** at full size, up to each marketplace's limit
- **Fits each marketplace**: titles trimmed to each limit, with brand, size and condition added to the description
- **Dropdowns picked** for category, condition, brand and size, even when the wording differs between marketplaces
- **Price per marketplace**, raised or lowered by a percentage to cover each marketplace's fees
- **Readiness check** before a form opens, showing what a marketplace will refuse, like a missing photo or a price outside its range
- **Contact details left out**: phone numbers, emails and links are removed from the forms it fills, so listings aren't taken down for sharing them
- **Photo editor**: crop freely or to square, 4:5 or 4:3, rotate, flip, adjust brightness, contrast and saturation, auto enhance, and drag photos into order. Photos under 800 px are flagged

#### AI listing writer (optional)

- Writes the listing from your photos: summary, material, measurements, condition and flaws
- Rewrites the title and description in each marketplace's style, and in the local language on Vinted's European sites
- Picks the right dropdown when a category or size has no exact match
- Adds a white-background copy of the cover as photo 2
- Uses your own Google Gemini key, kept in your browser and sent only to Google. Off until you connect it

#### Auto delist sold items

- **Sales checked every 15 minutes** while your browser is open, on items listed on two or more marketplaces
- **No false alarms**: a sale counts only after the marketplace confirms it twice
- **Removed for you** on Poshmark, Mercari, Depop, Vinted, Grailed, Whatnot, Vestiaire Collective and OfferUp, and each removal is checked
- **One click to end** on eBay, Etsy and Facebook, where the seller ends the listing
- **You say yes first**, unless you turn on automatic removal
- **Quantity kept in step**: sell one of several and the count drops on Poshmark and Whatnot

More on [how auto delist works](https://octoresell.com/auto-delist-sold-items), [whether it's reliable](https://octoresell.com/is-auto-delisting-reliable) and [how to avoid selling the same item twice](https://octoresell.com/how-to-avoid-selling-twice).

#### Your listings on one page

- A dashboard for every listing, the marketplaces it is on and its sale status
- Search, filter and sort by status, source marketplace, price or date
- Send many listings to any marketplace in one go
- Edit before you send, with each marketplace's limits shown as you type
- Backup, restore and CSV export, so your inventory is never stuck in one browser
- Keyboard first: `/` to search, Enter to send, number keys for one marketplace

#### Pro tools

- **[Bulk delist and relist](https://octoresell.com/bulk-delist-and-relist)** across your whole shop, with the counts shown first and a result for every item
- **[Orders dashboard](https://octoresell.com/reseller-orders-dashboard)**: recent sales in one table, with the real fee where the marketplace gives one, what you keep, profit, shipping status and tracking
- **[Offers to likers](https://octoresell.com/send-offers-to-likers)** on Mercari and Depop, previewed before sending and checked against your cost
- **[Poshmark sharing](https://octoresell.com/poshmark-sharing-bot)**, offers and follows (beta), with slow default pacing, daily caps and active hours. Nothing runs until you press Start
- **Price drops** on unsold items, live on Poshmark and Whatnot, never below your floor or cost

### Control and privacy

OctoResell fills in forms in your own browser, the same as typing them yourself. By default you press the post button. Auto-post is opt-in per marketplace, posts only forms with nothing left to check, and waits 5 seconds so you can cancel. It is never offered on Vinted, whose terms restrict automation tools.

If a marketplace shows a security check, everything stops until you pass it yourself. OctoResell never solves those checks. More in [is crosslisting allowed](https://octoresell.com/is-crosslisting-allowed).

### How I built it

OctoResell is a Manifest V3 extension written in TypeScript, with a small Cloudflare Worker for licensing. The hard part is not the UI. It's working reliably inside eleven marketplaces that each built their sell form differently and change it without notice.

- **Import from structured data.** Every supported marketplace publishes a schema.org `Product` JSON-LD block on its item pages. OctoResell reads that block, adds the page's photo gallery, upgrades photos to full resolution, and parses sizes like `W32 L34` and `34x30`. Grailed goes through its own listing API.
- **A fill engine that survives redesigns.** Fields are found by label, name, placeholder or ARIA text in English, French, Spanish and German, not by brittle CSS selectors. Values are set so React forms register them, and photos are attached to the form's own file input. Search boxes and "original price" fields are skipped.
- **Picking from dropdowns.** Category terms come from 40 item types or the source category's last level. Options are ranked together with their section header, so *Men › Tops* and *Women › Tops* don't get mixed up, and word sizes map to letter sizes.
- **Marketplace rules as data.** Title and description limits, photo limits, price ranges and text rules (emoji stripped for Mercari, all-caps titles calmed for Vinted) live in one table, so adding a marketplace is mostly configuration.
- **Built to fail gently.** A `429` reply pauses that marketplace for its `Retry-After` time and postpones queued removals. Account problems map to a plain fix and a link. Stored listings and backups carry a schema version and migrate step by step.
- **Licensing without seeing listings.** The only server is a Cloudflare Worker with a D1 database. A Paddle webhook issues one license key per subscription, keeps its status in sync with renewals, cancellations and refunds, and lets a key run on up to 3 browsers. Buyers can recover a lost key with their email and Paddle receipt.
- **Tested against real pages.** Unit tests run against captured real listing pages, and end-to-end tests load the built extension in Chromium to import, crosslist, fill and check the daily quota.

Each release goes through Chrome Web Store review, and the [changelog](https://octoresell.com/changelog) lists every version.

### Pricing

- **Free**: 5 form fills a day on all eleven marketplaces, every day, with no card and no time limit. Sale checks and removal on your 10 newest crosslisted items. See [the free crosslisting app](https://octoresell.com/free-crosslisting-app)
- **Pro**: $15 a month or $149 a year, free for 14 days with no card. Unlimited fills, sale checks on every item, bulk actions, full order history with fees and profit, offers, Poshmark sharing, and use on up to 3 browsers. Billed through Paddle, cancel anytime

### How it compares

Prices from each tool's own pages, checked November 3, 2026:

| | OctoResell | Vendoo | List Perfectly | Crosslist |
|---|---|---|---|---|
| Price from | $15/month | $14.99/month | $29/month | $29.99/month |
| Free plan | 5 fills a day, no time limit | Not listed | Not listed | Not listed |
| Auto delist | Included | From Starter | Pro Plus, $99+ | Gold, $39.99+ |
| Offers to likers | In Pro | Pro, $59.99 | Pro Plus, $99+ | Not listed |
| Vinted | US and Europe | Not listed | Sales not detected on Lite | Not for new accounts |

Full comparisons: [OctoResell vs Vendoo](https://octoresell.com/alternatives/vendoo), [vs List Perfectly](https://octoresell.com/alternatives/list-perfectly), [vs Crosslist](https://octoresell.com/alternatives/crosslist), and the [best crosslisting apps](https://octoresell.com/best-crosslisting-apps).

### Guides for resellers

- [Is crosslisting worth it?](https://octoresell.com/is-crosslisting-worth-it)
- [Marketplace fees compared](https://octoresell.com/marketplace-fees-comparison)
- [Sold the same item twice? What to do](https://octoresell.com/sold-the-same-item-twice)
- [Free reseller calculators](https://octoresell.com/calculators)
- [All guides](https://octoresell.com/guides)

### Try it

Install it free from [octoresell.com](https://octoresell.com?ref=portfolio). A new install starts with the 14-day Pro trial, then moves to the free plan. Help is one click away from the popup, the dashboard or the form itself.
