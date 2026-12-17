# DoorPass landing page

Static landing page for [DoorPass](https://github.com/zfir-dev/doorpass) (Odoo Events check-in, Lite and Pro) at https://doorpass.zfir.dev, built with SvelteKit, [Flowbite Svelte](https://flowbite-svelte.com/) and Tailwind CSS.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
npm run preview  # serve the build locally
```

`adapter-static` prerenders the page, so `dist/` can go on any static host.

## Configuration

- **Pro checkout link:** set `proCheckoutUrl` in `src/lib/content.ts` to the Lemon Squeezy DoorPass Pro checkout URL. While it is `null`, the Pro buttons scroll to `#pricing` and the pricing cards show "Coming soon".
- **Prices:** the `plans` array in the same file.
- **Update check:** `static/version.json` is served at `https://doorpass.zfir.dev/version.json` and read by DoorPass Pro's update checker. Bump the version for each Odoo branch when you publish a Pro release, and set each `download_url` to the real download page.

## Deploy on Coolify (Railpack, no Dockerfile)

1. New resource from this GitHub repository, build pack **Railpack**, branch `main`, base directory `/`.
2. Railpack detects the Vite project, runs `npm ci` and `npm run build`, and serves `dist/` as a static site (default port 80).
3. If it does not pick up `dist`, add the environment variable `RAILPACK_SPA_OUTPUT_DIR=dist`.
4. Set the domain to `https://doorpass.zfir.dev`.

## Content

The screenshots are real captures from Odoo 19.0 with made-up demo data, taken from the DoorPass and DoorPass Pro store descriptions and converted to WebP.

## Support

izafirsk@gmail.com
