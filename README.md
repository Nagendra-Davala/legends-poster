# Flat 16 Legends Poster v3

Static site, no build step. Publish the folder as-is.

```
index.html
css/style.css
js/app.js
images/base-artwork.jpg
```

## Deploy to Cloudflare Pages

### Option A: Dashboard (drag and drop)
1. Log in at https://dash.cloudflare.com
2. Go to Workers & Pages > Create > Pages > Upload assets.
3. Name the project (for example `legends-poster`) and click Create project.
4. Drag this whole folder (the one containing index.html) into the upload area, then click Deploy site.
5. Open `https://<project-name>.pages.dev`.

### Option B: Wrangler CLI
```
npm install -g wrangler
wrangler login
wrangler pages deploy . --project-name legends-poster
```
Run the deploy from inside this folder. Run it again after any change to publish an update.
