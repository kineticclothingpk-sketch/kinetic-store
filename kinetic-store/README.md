# KINETIC — Free starter storefront

A responsive, static streetwear storefront built with HTML, CSS and vanilla JavaScript.

## Included
- Black-and-white KINETIC landing page
- Men / Women / Unisex product filters
- Sample product catalogue with PKR prices
- Shopping bag with quantity controls
- Checkout form that prepares an order message
- Mobile responsive layout

## Run locally
Open `index.html` in a browser. For a local development server, use VS Code Live Server or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Before accepting real orders
1. Replace sample product names, prices and photos with your actual inventory.
2. In `app.js`, set `WHATSAPP_NUMBER` to the store's WhatsApp Business number in international format, digits only (Pakistan example: `923001234567`).
3. Update the Instagram link, contact email, delivery policy, return policy and shipping threshold.
4. Test checkout on a phone.
5. Do not advertise payment as completed: this starter only sends an order request. Confirm stock, delivery charges and payment manually with the customer.

## Free deployment on Vercel
1. Create a GitHub repository named `kinetic-store`.
2. Upload the contents of this folder (not the containing folder itself).
3. Sign in to Vercel using GitHub and choose **Add New → Project**.
4. Import `kinetic-store`.
5. Framework preset: **Other**. Build command: leave blank. Output directory: `.`.
6. Deploy. Vercel will provide a free `*.vercel.app` address.

No paid domain, database or payment gateway is included. This is a front-end prototype; it does not securely store orders or inventory.
