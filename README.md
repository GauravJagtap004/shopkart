# ShopEasy — Local E-commerce Demo

This is a lightweight, static e-commerce storefront designed for local development and testing.

Features added:
- Product search, category filter, and clickable product detail modal
- Cart with quantity controls and persistence via `localStorage`
- Simple checkout flow (mock) and responsive layout

Run locally:

1. Using Python built-in server (no Node required):

```powershell
cd c:\Users\hp\face_detection
python -m http.server 8080
# Open http://localhost:8080 in your browser
```

2. Or use any static server of your choice (live server, http-server, etc.).

Notes:
- This demo uses purely client-side logic; no payment processing is included.
- To extend with a backend, add an API endpoint for orders and product management.

If you want, I can add a simple Node/Express backend for checkout simulation or connect a real payment provider mock.
