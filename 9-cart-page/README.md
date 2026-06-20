# Cart Page

This exercise implements the cart page for the supermarket app.

## Objective

Display the products added to the cart in a table and show the total cart price.

The cart page now shows:

* A default empty cart message;
* A table with products when the cart has items;
* Product image and name;
* Unit price;
* Quantity;
* Product subtotal;
* Final cart total.

## Empty Cart

When the cart is empty, the app displays the default message:

```jsx id="jy8mgy"
{carrinho.length === 0 && (
  <p>Você ainda não adicionou nenhum produto ao seu carrinho.</p>
)}
```

## Cart Table

When the cart has products, the app renders a table using the class names provided by the UI design:

```jsx id="mp51xc"
<table className="table table-carrinho">
```

The table contains:

* Product
* Unit price
* Quantity
* Total

## Rendering Cart Products

Each product in the cart is rendered inside the table body using `map`:

```jsx id="gjg4xi"
{carrinho.map((produto) => (
  <tr key={produto.id}>
    <td>
      <img width="30" height="30" src={produto.image} alt={produto.name} />
      {produto.name}
    </td>
    <td>${produto.price}</td>
    <td>{produto.quantity}</td>
    <td>
      <strong>${produto.price * produto.quantity}</strong>
    </td>
  </tr>
))}
```

## Product Total

The total price for each product is calculated by multiplying the product price by its quantity:

```jsx id="oh0as9"
produto.price * produto.quantity
```

## Cart Total

The final cart total is calculated by adding the total price of all products in the cart:

```jsx id="tvc5li"
let totalGeral = 0;

for (let i = 0; i < carrinho.length; i++) {
  totalGeral += carrinho[i].price * carrinho[i].quantity;
}
```

The total is displayed in the table footer:

```jsx id="zwrqn9"
<th className="carrinho-highlight">${totalGeral}</th>
```

## Concepts Practiced

* Conditional rendering
* Rendering lists with `map`
* Calculating totals
* Working with cart state
* Reading props
* Displaying dynamic data in a table
* Using table footer totals
* Updating UI based on cart content

## Expected Behavior

When the cart is empty:

* The page shows the message saying no product was added.

When the cart has products:

* The message is not shown;
* A cart table is displayed;
* Each product appears in a table row;
* Each row shows image, name, price, quantity, and subtotal;
* The cart total is shown at the bottom of the table.
