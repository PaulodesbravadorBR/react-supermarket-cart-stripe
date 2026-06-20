# Product Details Routing

This exercise implements the product details page for the supermarket app.

## Objective

Allow users to click on a product image and navigate to a product details page.

Each product details page uses a dynamic route based on the product ID.

Example:

```txt
/produtos/2
```

## API

Base URL:

```txt
https://react-tutorial-demo.firebaseio.com/
```

Product details endpoint example:

```txt
productinfo/id2.json
```

For a product with `id=2`, the app fetches:

```txt
https://react-tutorial-demo.firebaseio.com/productinfo/id2.json
```

## Features

The project must:

* Make each product image clickable;
* Navigate to `/produtos/:id` when a product image is clicked;
* Fetch product details from the API using the product ID;
* Render the product name and larger product image;
* Create nested routes for product details tabs;
* Use `Outlet` to render nested tab content;
* Pass product data to nested routes using `Outlet context`;
* Use `useOutletContext` inside child components;
* Highlight the active tab using the `tab-active` class.

## Product Details Routes

| Route                         | Component                          |
| ----------------------------- | ---------------------------------- |
| `/produtos/:id`               | `<InfoDetalhesProdutos />`         |
| `/produtos/:id/nutricao`      | `<ProdutoDetalhesNutricao />`      |
| `/produtos/:id/armazenamento` | `<ProdutoArmazenamentoDetalhes />` |

## Product Image Link

Each product image links to its details page:

```jsx
<Link to={`/produtos/${detalhes.id}`}>
  <img
    src={detalhes.image}
    width="100"
    height="100"
    className="produto-image"
    alt={detalhes.name}
  />
</Link>
```

## Nested Routes

```jsx
<Route path="/produtos/:id" element={<DetalhesProdutos />}>
  <Route index element={<InfoDetalhesProdutos />}></Route>
  <Route path="nutricao" element={<ProdutoDetalhesNutricao />}></Route>
  <Route path="armazenamento" element={<ProdutoArmazenamentoDetalhes />}></Route>
</Route>
```

## Tabs

The details page has three tabs:

* Details
* Nutrition
* Storage

The Details tab uses `end` so it is only active on the exact product details route.

```jsx
<NavLink
  end
  className={({ isActive }) => isActive ? "tab-active" : ""}
  to=""
>
  Detalhes
</NavLink>
```

## Concepts Practiced

* Dynamic routes
* URL parameters
* `useParams`
* Nested routes
* `Outlet`
* `useOutletContext`
* Active tab navigation
* Fetching product details from an API
* Rendering different views for the same product

## Tests

The project validates that:

* Product images link to the correct product details page;
* `/produtos/2` renders the product details page correctly.
