# My Portfolio

## Managing featured work

Open `/admin/` on the deployed site and sign in with a GitHub account that can
write to `primesolomon/my-portfolio`. Add, edit, remove, and reorder work cards
in the Featured Work collection. Each card supports a title, image, image alt
text, year, category, and description. Saving updates `main/works.json` and
uploads images to `main/uploads/`; the existing card layout is rendered from
that data automatically.

Before using the admin sign-in, replace `YOUR-OAUTH-PROXY.example.com` in
`admin/config.yml` with the origin of a configured GitHub OAuth proxy (for
example, a Netlify-hosted OAuth provider). Configure the OAuth callback on
that provider as well. Keep the OAuth client secret in the provider's secret
settings; do not put it in this repository.
