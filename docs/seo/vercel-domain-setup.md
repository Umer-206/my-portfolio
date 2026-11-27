# Make `muhammadumeriqbal.com` (no www) the primary domain

**Why:** the code (canonical tags, sitemap, JSON-LD `@id`s) treats
`https://muhammadumeriqbal.com` as the official address. Vercel currently does
the opposite: it redirects `muhammadumeriqbal.com` to `www.muhammadumeriqbal.com`.
Every page therefore tells Google its real address is a URL that redirects
away. Flipping the redirect fixes that conflict.

This is safe to do **before** the `seo/entity-foundation` branch is merged: the
live site's canonicals already point to the non-www address.

DNS is on Cloudflare and already points both names at Vercel, so **no DNS
change is needed.**

## Steps (Vercel dashboard)

Order matters. Doing step 2 before step 1 creates a redirect loop.

1. Open **vercel.com → your `my-portfolio` project → Settings → Domains**.
   Both `muhammadumeriqbal.com` and `www.muhammadumeriqbal.com` are listed.
   One of them says it redirects to `www.muhammadumeriqbal.com`.
2. On **`muhammadumeriqbal.com`**, click **Edit**. Choose **Connect to an
   environment → Production** (in other words, *no* redirect). Save.
   Both names now serve the site, briefly.
3. On **`www.muhammadumeriqbal.com`**, click **Edit**. Choose **Redirect to
   Another Domain → `muhammadumeriqbal.com`**, status **308 Permanent
   Redirect**. Save.
4. Both rows should show **Valid Configuration**. If Vercel asks you to change
   DNS records, stop and check before changing anything in Cloudflare. The
   records already resolve to Vercel.

## Check it worked

Run in any terminal (or use an online "HTTP header checker"):

```bash
curl -sI https://muhammadumeriqbal.com/      | head -1          # HTTP/1.1 200 OK
curl -sI https://www.muhammadumeriqbal.com/  | grep -i location # https://muhammadumeriqbal.com/
curl -sI http://muhammadumeriqbal.com/       | grep -i location # https://muhammadumeriqbal.com/
```

## Then update the links that point to www or to vercel.app

| Where | Currently | Change to |
|---|---|---|
| GitHub profile → Website | `https://www.muhammadumeriqbal.com/` | `https://muhammadumeriqbal.com/` |
| GitHub repo `my-portfolio` → About → Website | `my-portfolio-gray-theta-74.vercel.app` | `https://muhammadumeriqbal.com/` |
| LinkedIn → Contact info → Website | check it | `https://muhammadumeriqbal.com/` |
| CV PDF | `muhammadumeriqbal.com` | already correct |

## Roll back

Reverse steps 3 and 2: set `www` back to **Connect to Production**, then set
the non-www domain to **Redirect to `www.muhammadumeriqbal.com`**.
