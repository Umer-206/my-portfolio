# Google Search Console and Bing Webmaster Tools setup

Neither tool can be set up for you by code. Each step below needs you,
signed in with your own Google or Microsoft account.

## 0. Check whether a property already exists

The domain already has a DNS record
`google-site-verification=nDEYBhfj…` (seen in public DNS on 2026-11-27), so
someone has at least started verification before.

- Go to <https://search.google.com/search-console> and open the property
  picker (top left).
- **If you see `muhammadumeriqbal.com` (Domain property):** you're verified.
  Skip to step 3.
- **If you only see a URL-prefix property** (for example
  `https://www.muhammadumeriqbal.com/`): keep it, but also add the Domain
  property in step 1. It covers http/https and www/non-www together.
- **If you see nothing:** the existing record belongs to another Google
  account, or verification was never finished. Do step 1. You can leave the
  old record in place; several verification records can coexist.

## 1. Add a Domain property

1. In Search Console: **Add property → Domain** (the left box). Enter
   `muhammadumeriqbal.com` with no `https://` and no `www`.
2. Google shows a TXT record: `google-site-verification=…`. Copy it.

## 2. Add the TXT record in Cloudflare (your DNS host)

1. Go to **dash.cloudflare.com → `muhammadumeriqbal.com` → DNS → Records → Add
   record**.
2. Set **Type** to `TXT`, **Name** to `@`, **Content** to the full
   `google-site-verification=…` string, and **TTL** to Auto. Save.
3. Back in Search Console, click **Verify**. If it fails, wait 10–30 minutes
   and retry.
4. **Never delete this record.** Removing it un-verifies the property.

Don't touch the existing `A` / `CNAME` records that point to Vercel.

## 3. Submit the sitemap

Do this **after** the `seo/entity-foundation` branch is deployed to
production. The new sitemap is generated at build time.

- **Indexing → Sitemaps →** enter `sitemap.xml` → **Submit**.
- Expected result: **Success**, about **25 discovered pages**.

## 4. Inspect and request indexing for the key URLs

Use **URL inspection** (search bar at the top) for each of these, in order:

1. `https://muhammadumeriqbal.com/`
2. `https://muhammadumeriqbal.com/experience`
3. `https://muhammadumeriqbal.com/projects`
4. `https://muhammadumeriqbal.com/skills`
5. Two or three flagship project pages, such as `/projects/bristol-cosmetics`

For each one:
- Click **Test live URL**, then **View tested page**. Confirm the HTML tab
  shows real page content and that **User-declared canonical** equals the URL
  itself.
- Click **Request indexing**. Google allows roughly 10 requests per day.

## 5. Reports to watch (weekly for the first month)

**Indexing → Pages**

| Status | What it means here | Action |
|---|---|---|
| Page with redirect | `www.` and `http://` URLs | Expected. No action |
| Not found (404) | Junk or old URLs | Expected. No action |
| Duplicate, Google chose different canonical than user | Should disappear after the Vercel domain flip | If it persists past 4 weeks, inspect the URL |
| Crawled – currently not indexed | Google saw the page but didn't index it yet | Normal for new pages. It improves with links and content |
| Excluded by 'noindex' tag | Should only be 404 pages | Report any real page listed here |

**Performance → Search results.** This is your baseline for name searches.

1. Set the date range to **last 3 months** (then compare monthly).
2. Click **+ Add filter → Query → Custom (regex)** and paste:
   `(?i)(umer|umar)\s*iqbal|muhammad\s+(umer|umar)`
3. Record **impressions, clicks and average position**, and export to a sheet.
   Repeat on the same day each month.
4. Add separate filters for professional queries, for example
   `(?i)ai engineer|automation engineer|software engineer`.

## 6. Bing Webmaster Tools

Bing's index feeds Bing, DuckDuckGo, Yahoo and Copilot, and is one of the
indexes used for ChatGPT search results.

1. Go to <https://www.bing.com/webmasters> and sign in.
2. Choose **Import from Google Search Console**. This is fastest and verifies
   via your GSC property. Otherwise add the site manually and verify with a
   CNAME record or an XML file.
3. Go to **Sitemaps → Submit** `https://muhammadumeriqbal.com/sitemap.xml`.
4. Use **URL Inspection** on the home page and request indexing.

## 7. Structured data checks (after production deploy)

- **Schema.org Validator** (<https://validator.schema.org/>): paste
  `https://muhammadumeriqbal.com/`. It should show one connected entity
  (WebPage → WebSite → Person) with 0 errors.
- **Rich Results Test** (<https://search.google.com/test/rich-results>):
  for the current pages, expect **"No items detected for rich results"**.
  That is correct: Person, WebSite and WebPage are not rich-result types.
  Valid markup does not make a page eligible for a rich result or a Knowledge
  Panel. Breadcrumbs and ProfilePage (Batch C) are the types that can show up
  here.
