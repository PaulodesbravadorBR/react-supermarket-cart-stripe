# Fetching Products

This exercise implements the product listing page for the supermarket app.

## Objective

Fetch products from an API and render them on the Products page.

The app temporarily renders the `<Produtos />` component on the home route `/` so the product list can be tested directly.

## API

Base URL:

```txt
https://react-tutorial-demo.firebaseio.com/
```

Endpoint:

```txt
supermarket.json
```

Method:

```txt
GET
```

## Features

The project must:

* Fetch products from the API;
* Store the products in state using `useState`;
* Run the request when the component loads using `useEffect`;
* Render a `<Produto />` component for each product;
* Pass product details to `<Produto />` using props;
* Display product name, description, image, and price;
* Use the UI Kit `<Botao />` component instead of plain `<button>` elements;
* Render the buttons with the outlined style;
* Optionally show a loader while products are loading.

## Product Layout

Each product is rendered using this structure:

```jsx
<div className="produto">
  <div className="produto-image-container">
    <img
      width="100"
      height="100"
      className="produto-image"
      src={detalhes.image}
      alt={detalhes.name}
    />

    <div className="produto-quantidade-container">
      <div className="produto-quantidade">0</div>
    </div>
  </div>

  <div className="produto-info">
    <h3>{detalhes.name}</h3>
    <p>{detalhes.description}</p>
  </div>

  <div className="produto-checkout">
    <div>
      <Botao outline className="produto-delete">
        x
      </Botao>
    </div>

    <Botao outline>
      ${detalhes.price}
    </Botao>
  </div>
</div>
```

## Concepts Practiced

* API requests with `fetch`;
* React state with `useState`;
* Side effects with `useEffect`;
* Custom hooks with `useFetch`;
* Rendering lists with `.map()`;
* Passing props to components;
* Using keys in lists;
* Reusing UI Kit components.

## Tests

The project validates that:

* Products are fetched from the API;
* Products are rendered correctly on the page.
