# Jason Hu · [onjas6.com](https://onjas6.com/)

Edit [index.html](index.html) and open it in a browser to preview the site.
On macOS, run `open index.html` from the repository. No dependencies or build step are required.

Commit and push to `main` to publish. GitHub Pages serves the repository root.
Keep [CNAME](CNAME) set to `onjas6.com` and leave `.nojekyll` in place.

Cloudflare manages DNS. The apex uses the [GitHub Pages A and AAAA records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain).
`www` is a CNAME to `onjas-6.github.io`. Both use DNS only, with GitHub Pages handling HTTPS and redirects.
