# My Portfolio

## Managing portfolio content

Open `/admin/` on the deployed site and sign in with a GitHub account that can
write to `primesolomon/my-portfolio`. The Featured Work collection lets you
add, edit, remove, and reorder work cards. Each card supports a title, image,
image alt text, year, category, description, and an optional Live Project URL.
When a URL is set, the entire card opens that project in a new tab. Saving
updates `main/works.json` and uploads images to `main/uploads/`.

The Recent Posts collection lets you add, edit, remove, and reorder the posts
shown on the homepage. Each post supports a title, date, category, and
description. Saving updates `main/posts.json`. Both collections are rendered
from their data files automatically.

Before using the admin sign-in, create a site in Decap Turbo, connect it to
`primesolomon/my-portfolio`, and replace `YOUR-TURBO-SITE-ID` in
`admin/config.yml` with the site ID shown on its Overview page. Add the
deployed admin page URL to the site's allowed admin interface URLs. Turbo
matches the origin (protocol, host, and port), not the `/admin/` path, so add
the full origin only for a normal URL (for example,
`https://primesolomon.github.io`), or `http://localhost:<port>` for local
development.

Serve the site over HTTP instead of opening `admin/index.html` with a
`file://` URL. A `file://` page has the origin `null`, which Turbo will reject.
After changing the allowed URLs or site ID, reload the admin page and sign in
again. Also confirm that the Turbo site's repository is
`primesolomon/my-portfolio` and that the GitHub account is a member of the
Turbo site.

See the
[Decap Turbo setup guide](https://decapcms.org/docs/turbo-connecting-a-site/)
for details.

## Deploying the site

GitHub Actions deploys the static site to GitHub Pages on pushes to `main`.
Enable **Settings > Pages > Build and deployment > Source > GitHub Actions**
once for this repository. The project homepage is at
`https://primesolomon.github.io/my-portfolio/` and redirects to `/main/`.

Add `https://primesolomon.github.io/my-portfolio/admin/` to the Decap Turbo
site's allowed admin interface URLs before signing in from the deployed site.
