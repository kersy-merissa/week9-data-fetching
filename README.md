# Week 9 Mini-Shop: Data Fetching

A small shop built with React, Vite, Tailwind CSS and Axios, using the DummyJSON API.

## Features

- Product list with pagination
- Filter by category
- Page and category saved in the URL
- Add and delete products (simulated by DummyJSON, so nothing is saved)
- Loading and error messages
- Old requests are cancelled when the page or category changes

## Getting started

Run `npm install`, then `npm run dev`, and open the address shown in the terminal.
To make a production build, run `npm run build`.

## Project structure

~~~text
week9-data-fetching/
|-- index.html
|-- package.json
|-- vite.config.js
|-- NOTES.md                   Reflection on fetching with useEffect
|-- screenshots/
`-- src/
    |-- main.jsx               Starts the React app
    |-- App.jsx                Shows the home page
    |-- index.css              Loads Tailwind
    |-- api/
    |   |-- client.js          Shared Axios instance and interceptors
    |   `-- products.js        Product requests
    |-- components/
    |   |-- CategoryFilter.jsx
    |   |-- Pagination.jsx
    |   |-- ProductCard.jsx
    |   `-- ProductForm.jsx
    |-- hooks/
    |   |-- useProduct.js      Fetches one product (not used by the page yet)
    |   `-- useProducts.js     Fetches a product list (not used by the page yet)
    |-- lib/
    |   `-- errors.js          Friendly error messages (not used by the page yet)
    `-- pages/
        `-- homePages.jsx      State and data loading for the shop
~~~
