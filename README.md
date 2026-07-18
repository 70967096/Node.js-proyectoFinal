# API RESTfull

## characteristics

- CRUD for products
- Authentication with JWT
- Error handling
- validation
- Environment variables with dotenv
- Testing with Jest and Supertest

## technologies

- Node.js
- Express
- Firebase
- Dotenv
- Jsonwebtoken
- Jest
- Supertest

## install dependencies

```bash
npm install express

npm install firebase

npm install dotenv

npm install jsonwebtoken
```

package.json:

```json
{
  "name": "api-restfull",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js"
  },
  "author": "",
  "license": "MIT",
  "dependencies": {
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "firebase": "^11.10.0",
    "jsonwebtoken": "^9.0.2"
  }
}
```
## HTTP methods used

- GET
- POST
- PUT
- DELETE

## Endpoints

## Get all products

method: GET

endpoint: /api/products

response:

```json
[
    {
        "id": 1,
        "title": "product name",
        "price": 100,
        "description": "product description",
        "stock": 10
    }
]
```

status: 200

## error get all products

method: GET

endpoint: /products

response:

```json
{
    "error": "Ruta no encontrada"
}
```

status: 404

## Get a product by id

method: GET

endpoint: /api/products/:id

response:

```json
{
    "id": 1,
    "title": "product name",
    "price": 100,
    "description": "product description",
    "stock": 10
}
```

status: 200

## error get a product by id

method: GET

endpoint: /products/:id

response:

```json
{
    "error": "Ruta no encontrada"
}
```

status: 404

## create a product

method: POST

endpoint: /api/products

body:

```json
{
    "title": "product name",
    "price": 100,
    "description": "product description",
    "stock": 10
}
```

response:

```json
{
    "id": 1,
    "title": "product name",
    "price": 100,
    "description": "product description",
    "stock": 10
}
```

status: 201

## error create product

method: POST

endpoint: /api/products

body:

```json
{
    "title": "product name",
    "price": 100,
    "description": "product description"
}
```

response:

```json
{
    "error": "Invalid product data"
}
```

status: 422

## Update a product

method: PUT

endpoint: /api/products/:id

body:

```json
{
    "title": "product updated",
    "price": 100,
    "description": "product description",
    "stock": 10
}
```

response:

```json
{
    "id": 1,
    "title": "product updated",
    "price": 100,
    "description": "product description",
    "stock": 10
}
```

status: 200

## error update product

method: PUT

endpoint: /api/products/:id

body:

```json
{
    "title": "product updated",
    "price": 100,
    "description": "product description"
}
```

response:

```json
{
    "error": "Invalid product data"
}
```

status: 422

## Delete a product

method: DELETE

endpoint: /api/products/:id

response:

```json
{
    "message": "Product deleted successfully"
}
```

status: 200

## error delete product

method: DELETE

endpoint: /api/products/:id

response:

```json
{
    "error": "Product not found"
}
```

status: 404

## login

method: POST

endpoint: /api/auth/login

body:

```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

response:

```json
{
    "token": "jwt_token_here"
}
```

status: 200

## error login

method: POST

endpoint: /api/auth/login

body:

```json
{
    "email": "user@example.com"
}
```

response:

```json
{
    "error": "Invalid credentials"
}
```

status: 401

## testing the API

install dependencies:

```bash
npm install -D jest supertest
```

package.json:

```json
{
  "scripts": {
    ...
    "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
  },
 
  "devDependencies": {
    "jest": "^29.6.1",
    "supertest": "^6.3.3"
  }
}
```

run tests:

```bash
npm test
```