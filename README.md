# CarryCraft Bag Store

A responsive demo storefront built with HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a browser.

## Deploy free on Render
1. Create a GitHub account at https://github.com/ and sign in.
2. Create a new **public** repository named `carrycraft-bag-store`.
3. Upload `index.html`, `style.css`, `script.js`, and `render.yaml` to the repository root.
4. Sign in at https://render.com/ using GitHub.
5. Choose **New +** → **Static Site** and connect your repository.
6. Set the build command to blank (or leave it empty) and publish directory to `.`.
7. Click **Create Static Site**. Render will provide a URL ending in `onrender.com`.

The included `render.yaml` can also be used with Render Blueprint deployment.

## Important
This is a frontend demo. The cart works in the browser, but checkout, payment processing, inventory, customer accounts and order storage are not connected. Product images are loaded from Unsplash and require an internet connection. Replace demo product names, prices, images and contact details before launching a real store.


## Custom-made bag enquiries
The site includes a custom order form for bag type, quantity, material, colour, dimensions and design details. It prepares a WhatsApp message for the customer.
Before publishing:
1. Open `script.js`.
2. Find `BUSINESS_WHATSAPP_NUMBER = "91XXXXXXXXXX"`.
3. Replace it with your business WhatsApp number, including country code and digits only (example format: `919876543210`).
4. Update the sample brand name, product catalogue, prices and product images to match your actual business.

The form opens WhatsApp; the customer must press Send. It does not automatically store enquiries or process payments.
