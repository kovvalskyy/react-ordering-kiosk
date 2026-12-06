# React Ordering Kiosk

[Polski](README.pl.md)

A self-service food ordering interface that takes users from product selection to order confirmation. Payment and pickup are simulated in the browser.

![Order confirmation with the order number, payment method, and summary](docs/kiosk-demo.png)

## Context and contribution

University coursework project in frontend development. The author built the product configurator, cart and checkout flow, and Polish and English React interface.

## Features

- Browse categories and filter the product catalog.
- Select a product variant, remove ingredients, and add extras.
- Manage cart quantities and apply promo codes that unlock extras.
- Select a payment method and pickup type, then view an order summary with an order number.
- Use the interface in Polish or English.

## Technology

- **React and React Router** handle the interface, navigation, and order state.
- **Vite** runs the development server and builds the production site.
- **Sass** styles the interface. Local **JSON** files provide catalog and promo code data.

## Run locally

You need npm and a Node.js version supported by Vite (`^20.19.0 || >=22.12.0`). Run these commands in PowerShell from the project directory.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the development site. [Open the kiosk](http://localhost:5173/)

## Demo

1. Switch the interface to **EN**, then choose **Burgers** and open **Classic Burger**.
2. Customize the product and select **Add to cart**.
3. Open the cart and proceed to checkout.
4. Choose a payment method and pickup type, then select **Next**.
5. Check the order number and summary on the confirmation screen.

![Burger configurator showing a double burger without onion, with bacon, and the recalculated price](docs/screenshots/burger-configurator.png)

## Tests

Install the dependencies and Chromium, then run the Playwright tests from the project directory.

```powershell
npm.cmd ci
npm.cmd exec -- playwright install chromium
npm.cmd test
```

Playwright builds the site for the GitHub Pages base path and starts a preview on port `4174`. The tests cover two consecutive orders, custom pricing, and how the promo code form handles consecutive valid codes and invalid input.

## Deployment

Build and preview the production site locally.

```powershell
npm.cmd run build
npm.cmd run preview
```

The build output is in `dist/`. When serving the site at the domain root, route application paths to `index.html`. For GitHub Pages under the repository path, build with the repository-specific base path.

```powershell
npm.cmd run build -- --base=/react-ordering-kiosk/
```

Publish the contents of `dist/`. This build uses hash-based routes, so refreshing a route requires no server redirects. Adjust `--base` if the repository name changes.
