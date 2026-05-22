# Fake Store API Testing Project

This project demonstrates basic API testing using Playwright with TypeScript/JavaScript.  
The tests perform CRUD operations (Create, Read, Update, Delete) on the Fake Store API.

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Fake Store API

## API Endpoints Tested

### Get Products
Sends a GET request to retrieve the list of products.

### Add Product
Sends a POST request to create a new product.

### Update Product
Sends a PUT request to update an existing product.

### Delete Product
Sends a DELETE request to remove a product.

## Project Structure


project-folder/
│
├── tests/
│   └── api.spec.js
│
├── package.json
├── playwright.config.js
└── README.md



## Run all tests:

npx playwright test

## Run tests in headed mode:

npx playwright test --headed

## Learning Outcome

This project helped practice:

-API testing using Playwr
-Validating API responses
-Working with JSON response data
-Writing basic automated API test cases

## API Used

https://fakestoreapi.com/

## Author

Sidra Noor Asif