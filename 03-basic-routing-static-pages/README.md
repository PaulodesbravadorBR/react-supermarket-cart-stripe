# Basic Routing and Static Pages

This exercise implements the basic routing structure of a React supermarket website using React Router.

## Objective

Configure the main application routes and navigation links for the following pages:

* Home
* About
* Products
* Cart

The project uses static placeholder pages and a navigation bar with active page highlighting.

## Routes

The application must render:

| Route       | Component      |
| ----------- | -------------- |
| `/`         | `<Home />`     |
| `/sobre`    | `<Sobre />`    |
| `/produtos` | `<Produtos />` |
| `/carrinho` | `<Carrinho />` |

All routes are wrapped inside a container element:

```jsx
<div className="container">
  <Routes>
    ...
  </Routes>
</div>
```

## Navigation

The `<BarraNavegacao />` component uses `<NavLink />` to navigate between pages.

The active page receives the `active` class automatically through React Router.

## Home Button

The Home page includes a navigation button that redirects the user to the Products page:

```jsx
<Link to="/produtos">Começar a comprar</Link>
```

## Concepts Practiced

* React Router
* BrowserRouter
* Routes and Route
* Link and NavLink
* Active navigation links
* Static pages
* Basic application layout

## Final Code Highlights

```jsx
<BrowserRouter>
  <BarraNavegacao />

  <div className="container">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/produtos" element={<Produtos />} />
      <Route path="/carrinho" element={<Carrinho />} />
    </Routes>
  </div>
</BrowserRouter>
```

## Tests

The project validates that:

* `/` renders `<Home />`;
* `/sobre` renders `<Sobre />`;
* `/produtos` renders `<Produtos />`;
* `/carrinho` renders `<Carrinho />`;
* The navigation bar links are implemented correctly;
* The current page link receives the `active` class.
