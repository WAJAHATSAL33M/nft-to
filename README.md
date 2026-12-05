# Nova Love NFT — React + Node.js

A mobile-first, dark holographic Nova Love NFT experience modeled after the user-supplied reference screenshots and Nova Love logo concept.

## Stack

- **React 18** with **Vite** (UI)
- **Node.js** with **Express** (API)
- CSS responsive layout, visually constrained to a **430px phone-width interface on all devices**, including desktop and ultrawide.

## Run locally

```bash
npm install
npm run dev
```

For the API in a second terminal:

```bash
npm run server
```

Open **http://localhost:5173**. Vite proxies `/api` to the Node server on port 3001.

## Production build

```bash
npm run build
npm start
```

The Node server serves `dist/` when the frontend is built. Specify `PORT` to change its default listening port of `3001`.

## Current pages

Home, Stake, Reserve, Earn, Assets, Verify, My, Deposit, Withdraw, Records, Settings, User Profile, Change Password, Google Verification, Subscription detail, Check-in and navigation menu. Form input, page switching and demo check-in/reservation history are local UI behavior only.

## Important limitations

**This is an initial React/Node.js design implementation, not a production NFT marketplace or financial application.** Displayed NFTs, financial balances, values and reward previews are examples, not user holdings or promises of payment.

The server explicitly returns HTTP `501` for deposit, withdrawal, staking, reservation, subscribe, rewards and authentication operations. It does **not** take funds, request wallets, mint NFTs, serve rewarded ads or pay rewards. The ad configuration is disabled until the authorized provider, consent requirements, reward rules, frequency and fraud controls are defined.

The original two user-uploaded raster logo references and 48 screenshot images were used as visual references. This code currently renders a scalable SVG interpretation of the logo; exact raster artwork and complete 1:1 screenshot fidelity still require verified asset integration and visual QA. The screenshot reference includes UI screens whose underlying assets, backend and rates were not supplied.

## API

- `GET /api/health`
- `GET /api/config`
- `GET /api/catalog`
- `GET /api/session`
- Financial/authentication POST endpoints return 501 until a secure implementation exists.

## Next production milestones

Real brand image assets, page-by-page screenshot QA, secure sign-in/OTP and 2FA, owned NFTs and wallet integrations, validated contracts/transaction ledger, and approved ad provider with verified reward completion. Never trust client-side wallet or reward balances.

