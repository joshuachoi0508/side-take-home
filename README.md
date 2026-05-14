# Background
This project was done as a part of the take-home assessment. It follows the directions from https://github.com/reside-eng/take-home-assignment-nextjs-simplyrets/blob/main/INSTRUCTIONS.md#introduction. 

# What it is
This is a simple application utilizing [SimplyRETS](https://docs.simplyrets.com/api/index.html#/Listings/get_properties), and [React Google Maps API](https://www.npmjs.com/package/@react-google-maps/api). It uses SimplyRETS to get the listings, then uses the listings to display each listing with the bedroom count, bathroom count, size, price, address, and listed date.

It uses Google Maps to display where each listing is along with its price.

In the desktop view, the map and the listings are displayed on the same page. In the mobile view, the user can toggle between the list view and the map view.

# How to get started

1. Use **Node.js 20.9 or newer** (see `engines` in `package.json`).
2. Install dependencies from the project root: `yarn`
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to a browser key for the Google Maps JavaScript API.
4. Start the dev server: `yarn dev`, then open [http://localhost:3000/listings](http://localhost:3000/listings) (or use the link on the home page at `/`).
5. To run tests, run `yarn test:ci`

# Code Decisions
- The application utilizes JavaScript, React, Next.js, and CSS. 
- The application was built with help from Copilot and Cursor for efficiency and accuracy.
- In order to make caching easier and keep the API functions simple, the application utilizes [React Query](https://tanstack.com/query/latest/docs/framework/react/overview). This will be useful in future expansions as well since it also works well as a server state management system.
- In order to make the code DRY, especially for future expansions, code is divided into different folders (lib, hooks, components, etc). 
- In order to make the code DRY, the `Listings` page is divided into three separate files - `index.jsx`, `Listings.jsx`, and `ListingsMap.jsx`. 
- The tests focus on testing the functionality by testing different functions and hooks rather than checking for HTML elements or mimicking user interactions. This helps keep the tests focused on the core logic and avoids making them fragile if the UI structure changes.

# Design Decisions
- In order to prevent style overlaps, the application utilizes CSS modules. 
- The list view utilizes flexbox in order to make the application responsive across a variety of screen sizes.
- The CSS files utilize media queries in order to apply mobile-specific styles. I chose 768px as the breakpoint because it's roughly the breakpoint between tablet and desktop layouts.

# Future implementations
Although the application is responsive and clean, it lacks features. Here are some features I'd add if I were to expand the application.
- A page for each listing that shows more details.
- A favorites page that shows all the listings that you've favorited.
- Make the markers on the map clickable.
- Add pagination to the list view in order to handle larger listing loads.
- Add different sort options (price, bedroom count, bathroom count, listed date, etc).
- Make the application more accessible using an accessibility checker such as WebYes or WAVE.