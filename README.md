# Jason Hu · [jasonhu6.com](https://jasonhu6.com/)

The [home page](index.html), [Likes](likes.html) and [China AI thread](china-ai-labs.html)
use plain HTML, [assets/site.css](assets/site.css) and [assets/theme.js](assets/theme.js).
Edit them and run `open index.html` to preview. No dependencies or build step are required.

The [Writing](index.html#writing) list groups essays first, then threads. Label each entry by format.
For a thread, link the title to a local copy and keep an explicit link to the original on X.
Preserve the published text and link each post number to its own permalink.

Colors for the light and dark themes are the variables at the top of the stylesheet; change a dark value in both
dark blocks. The page follows the system theme until a visitor uses the toggle.

Each photo in [assets/photos](assets/photos/) has two files: `name.webp` (1200 × 1600, opened on click) and
`name-s.webp` (600 × 800, shown in the grid). Strip EXIF before adding one, since phone photos carry GPS coordinates.
The fish and both paintings, Bada Shanren's [Fish and Rocks](https://www.clevelandart.org/art/1953.247) and
Edward Hopper's [Lighthouse Village](https://www.clevelandart.org/art/1930.851), are CC0 from the Cleveland Museum of Art.

Commit and push to `main` to publish. GitHub Pages serves the repository root.
Keep [CNAME](CNAME) set to `jasonhu6.com` and leave `.nojekyll` in place.

## Search engines and AI answers

Visitors do not see these. When the bio, projects or profile links change on the home page, update them too:

- the JSON-LD block and `description` in the head of [index.html](index.html). Only state what the page also says.
- [llms.txt](llms.txt), a plain summary for AI tools that look for one. Google ignores it.
- [sitemap.xml](sitemap.xml), when a page is added or removed. [robots.txt](robots.txt) allows every crawler and points to it.

Never add hidden text to the pages. Search engines treat it as spam.

## DNS and HTTPS

Cloudflare proxies both hostnames and enforces HTTPS. The apex uses the
[GitHub Pages A and AAAA records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain).
`www` is a CNAME to `onjas-6.github.io` and redirects to [jasonhu6.com](https://jasonhu6.com/).

The old domain `onjas6.com` and its `www` redirect here with a Cloudflare redirect rule. Its other subdomains are
separate services, so the rule must not match them.

Keep both hostnames proxied. Cloudflare serves the public certificate.
Before switching to DNS only, verify that GitHub Pages has issued a certificate covering both names.
