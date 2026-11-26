MANGANG STORE — ONLINE SHOPPING WEBSITE

FILES
- index.html: website structure
- style.css: layout, colours and responsive design
- script.js: sample products, search, filters, cart and WhatsApp order flow

PREVIEW ON YOUR COMPUTER
1. Extract AKP_Online_Store.zip.
2. Open the folder.
3. Double-click index.html. It opens in your browser.
   Internet is needed for the optional Google Fonts; the store itself is local.

IMPORTANT CUSTOMIZATION
1. Open script.js in Notepad or a code editor.
2. Find: const WHATSAPP_NUMBER = "916009804121";
3. The store WhatsApp number is already configured as 916009804121.
   Example format for India: 919876543210
4. Edit the sample products in the products array. Change names, categories,
   prices and emoji. These are demo products, not real stock or offers.

FREE HOSTING WITH GITHUB PAGES
1. Create/sign in to a GitHub account at https://github.com/
2. Create a new PUBLIC repository named: akp-store
3. Upload index.html, style.css, script.js and README.txt to the repository root.
4. Open repository Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch.
6. Select branch main and folder /(root), then Save.
7. Wait for GitHub to publish. Your site address will look like:
   https://YOUR-GITHUB-USERNAME.github.io/akp-store/

PAYMENTS
The online payment button is intentionally a placeholder. To accept real online
payments, create a merchant account with a payment provider available in India
(for example Razorpay), complete its verification, and integrate checkout through
a secure server/backend. Never put secret API keys in script.js or any browser code.
A production store also needs order management, stock handling, delivery policy,
privacy policy, terms, and customer support details.

WHATSAPP ORDERING
WhatsApp ordering opens a pre-filled order message. It does not charge the customer.
Confirm stock, delivery fee and payment safely with the customer.
