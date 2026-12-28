# Asuransi Jogja (Cloudflare Pages)

Website portofolio praktisi asuransi Rio Mardiansyah. Next.js 15 (static export), TypeScript, Tailwind CSS.
Tanpa backend, database, maupun layanan email.

## Deploy di Cloudflare Pages

Workers & Pages → Create → Pages → Connect to Git, lalu isi:

- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Build output directory: `out`
- Environment variable (opsional): `NEXT_PUBLIC_GA_ID` untuk Google Analytics

## Konfigurasi

- Redirect: `public/_redirects`
- Header: `public/_headers`
- Versi Node: `.node-version`

## Lokal

```bash
npm install
npm run dev
```
