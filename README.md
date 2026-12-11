# The GPU Fund website

Source for https://thegpufund.com.

- `public/` is the site: one static page (`index.html`), team photos, `robots.txt`, `sitemap.xml`. No build step.
- `api/register.js` is a Vercel function. The register-interest form posts to it and it saves one JSON file per lead to a private Vercel Blob store.

## Hosting

Vercel, project `thegpufund`. The Blob store `thegpufund-leads` is connected to the project, which supplies the `BLOB_READ_WRITE_TOKEN` the function needs. The domain is registered at Porkbun and points at Vercel.

## Deploying

Deploys are currently pushed to Vercel directly. To deploy on every push instead, connect this repository to the Vercel project under Settings, Git.
