# Widget Host POC

Standalone React customer-site demo for the widget POC.

This is the third deployed origin:

```text
Host C              Widget B                 Go API A
customer site  ->   iframe widget UI   ->    bootstrap gate
```

Deploy this folder as a separate Cloudflare Pages project.

## Configure

Use environment variables for local or deployed config:

```text
VITE_WIDGET_SHELL_URL=https://<B>/shell.js
VITE_WIDGET_API_URL=https://<A>
VITE_WIDGET_KEY=wk_demo
```

Where:

- `<A>` is the Railway Go API origin.
- `<B>` is the widget UI Cloudflare Pages origin.
- This deployed host origin becomes `<C>`.

## Deploy To Cloudflare Pages

1. Create a new repo from this folder.
2. Create a Cloudflare Pages project.
3. Use the Vite framework preset, or configure manually:
   ```text
   Build command: npm run build
   Build output directory: dist
   ```
4. Add environment variables:
   ```text
   VITE_WIDGET_SHELL_URL=https://<B>/shell.js
   VITE_WIDGET_API_URL=https://<A>
   VITE_WIDGET_KEY=wk_demo
   ```
5. Copy the deployed origin, for example `https://<C>`.

After this host is deployed, backfill:

```text
Go API:
  WIDGET_ORIGIN=https://<B>
  ALLOWED_HOSTS=https://<C>

Widget UI _headers:
  Content-Security-Policy: frame-ancestors https://<C>
```

Then redeploy the Go API and widget UI.

## Local Run

Install dependencies, then run all three pieces locally:

```bash
# terminal 1
cd ../poc-widget-api
go run .

# terminal 2
cd ../poc-widget-ui
python3 -m http.server 5173

# terminal 3
cd ../poc-widget-host
npm install
npm run dev
```

For local testing, defaults already point to:

- `http://localhost:5173/shell.js`
- `http://localhost:8080`

Open:

```text
http://localhost:5174
```

The widget should load, bootstrap through the API, and echo demo messages.
