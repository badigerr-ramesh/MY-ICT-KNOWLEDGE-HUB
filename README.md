# MY ICT KNOWLEDGE HUB

A lightweight, responsive, static ICT resource website designed for GitHub Pages or Cloudflare Pages.

## Files

- `index.html` — website structure and page sections
- `styles.css` — responsive blue/navy design and dark mode
- `resources.js` — **edit this file to add or update your content**
- `script.js` — search, category filters and rendering

## Add your own resources

Open `resources.js` and replace the sample entries.

### PDF example

```js
{title:"Windows 11 Guide", description:"A beginner's guide to Windows 11.", category:"Windows", url:"https://your-public-file-link/guide.pdf", date:"2026-12-15"}
```

Use a public direct PDF URL. Test the link in a private/incognito browser window to confirm that visitors can access it.

### Application example

```js
{title:"VLC Media Player", description:"Free media player.", category:"Media", url:"https://www.videolan.org/vlc/"}
```

### YouTube video example

```js
{title:"Basic Computer Skills", description:"Introduction to computer basics.", category:"Basics", embed:"https://www.youtube.com/embed/VIDEO_ID"}
```

Replace `VIDEO_ID` with the ID from the YouTube video URL.

### Audio example

```js
{title:"ICT Learning Audio", description:"Short learning audio.", category:"Learning", url:"https://your-host/audio.mp3"}
```

Use an audio host that permits direct playback and public embedding. Only share audio you own or are licensed to distribute.

### IT solution example

```js
{title:"Fix a printer queue", description:"Steps to clear a stuck print job.", category:"Printers", steps:"1. Open printer settings. 2. Open the queue. 3. Cancel stuck jobs. 4. Restart the printer."}
```

## Test locally

Open `index.html` in a modern browser. For best results, use a local development server, such as VS Code Live Server.

## Publish on Cloudflare Pages

1. Create a public GitHub repository, for example `my-ict-knowledge-hub`.
2. Upload all four website files to the repository root.
3. In Cloudflare Dashboard, open **Workers & Pages**.
4. Choose **Create application** → **Pages** → **Connect to Git**.
5. Select your GitHub repository.
6. For this plain HTML/CSS/JS site, use:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` or the repository root as requested by the current Cloudflare setup screen
7. Deploy. Cloudflare will provide a `*.pages.dev` address.

Cloudflare's setup screens can change; follow its current Pages Git integration guide:
https://developers.cloudflare.com/pages/get-started/git-integration/

## Important notes

- This is a static site. It does not include a secure login, server-side database, or private admin panel.
- Manage content by editing `resources.js` and committing the change to GitHub. Cloudflare redeploys the updated site.
- Do not upload confidential or private documents to a public repository or public file host.
- A free hosting plan is subject to the provider's limits and terms; no provider can guarantee free hosting forever.
- Replace the sample contact email in `index.html` before publishing.
