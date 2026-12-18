# SmartBuy AI — Buy with a sharper edge

A custom black-and-orange commerce interface for exploring sample product listings, comparing illustrative marketplace prices, building a shopping shortlist, and estimating seller contribution margin.

## What's in this build

- **Discover:** search and filter a small demo catalogue across phones, audio, computing and home.
- **Product comparison:** inspect sample Amazon India, Flipkart and Meesho price rows.
- **Shopping bag:** add/remove products and view a demo subtotal.
- **Insights:** see the comparison decision loop and checkout-cost formula.
- **Seller studio:** estimate contribution after product cost, marketplace fees and shipping/packing.
- **Responsive layout:** desktop and mobile navigation, product cards, drawer and modal.

## Project credits

Project team: **Kundan Rajak** and **Anurag Singh**.

## Run locally

This is a static HTML/CSS/JavaScript project; no build step is required.

1. Open the project folder in VS Code, or double-click `index.html`.
2. For a local server, run:

   ```bash
   python -m http.server 3000
   ```

3. Visit `http://localhost:3000`.

## Deploy to Vercel

1. Push the contents of this folder to a GitHub repository.
2. In Vercel, import that repository.
3. Framework preset: **Other**.
4. Root directory: the folder containing `index.html` (normally `.` if files are at the repository root).
5. Build command: leave empty.
6. Output directory: `.`.
7. Install command: leave empty, then deploy.

## Important demo limitations

- Product listings and marketplace prices are illustrative sample data. They are not live offers and are not fetched from Amazon, Flipkart or Meesho.
- The cart is a local front-end demonstration. It does not place orders or process payments.
- The margin estimator is a simple planning aid and excludes tax, returns, advertising, refunds and other possible costs.
- No production authentication, customer database or backend is included in this static frontend.

## Before using it as a real service

Connect a trusted backend and authorized product-data providers. Implement server-side authentication and authorization, input validation, rate limits, secure session handling, exact CORS origins, monitoring and audit logging. Never put private API keys, passwords, signing secrets or database credentials in browser JavaScript or public repositories.

## Files

```text
smartbuy-ai/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── README.md
├── package.json
├── vercel.json
├── .gitignore
└── .env.example
```
