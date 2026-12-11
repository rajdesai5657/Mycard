# Rajvardhan Desai — Digital Identity Card

This is a dependency-free, mobile-first static site. The ready-to-deploy files are in `dist/`.

## Build

```sh
npm run build
```

Set `VITE_PUBLIC_SITE_URL` to the final public HTTPS URL when building if the site is hosted behind a noncanonical URL or subpath:

```sh
VITE_PUBLIC_SITE_URL=https://your-domain.example/card/ npm run build
```

If no override is set, the QR code uses the page's deployed origin and path. On localhost or a local file preview, the QR code is intentionally withheld so it never encodes a local URL. The QR image is generated on demand by QRServer using the public card URL.

Deploy the contents of `dist/` to any static web host. No server-side runtime is required.
