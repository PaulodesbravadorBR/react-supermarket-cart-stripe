# Stripe Checkout Integration

This exercise implements Stripe Checkout in the supermarket app.

## Objective

Allow the customer to pay for the products added to the cart using Stripe Checkout.

The cart already contains the information needed by Stripe:

* `price_id`
* `quantity`

## Stripe Setup

Stripe is loaded using `loadStripe` with the test publishable key:

```jsx id="bda3uh"
const stripePromise = loadStripe(
  "pk_test_51HsqkCGuhXEITAut89vmc4jtjYd7XPs8hWfo2XPef15MFqI8rCFc8NqQU9WutlUBsd8kmNqHBeEmSrdMMpeEEyfT00KzeVdate"
);
```

## Payment Form

When the cart is not empty, a payment form is rendered below the cart table.

The form contains:

* A short payment message;
* A required email input;
* A submit button.

```jsx id="hjddq5"
<form className="pay-form" onSubmit={handleSubmit}>
  <p>
    Insira seu e-mail e clique em pagar, seus produtos serão entregues no mesmo dia!
  </p>

  <Input
    autoComplete="email"
    placeholder="E-mail"
    type="email"
    required
    value={email}
    onChange={(event) => setEmail(event.target.value)}
  />

  <Botao type="submit">
    Pagar
  </Botao>
</form>
```

## Controlled Email Input

The email typed by the customer is stored in state:

```jsx id="dus5z2"
const [email, setEmail] = useState("");
```

The input updates the state whenever the user types:

```jsx id="mi066n"
onChange={(event) => setEmail(event.target.value)}
```

## Creating Stripe Line Items

The cart is converted into Stripe `lineItems`.

Each cart product sends:

* `price`: the Stripe `price_id`;
* `quantity`: the selected quantity.

```jsx id="tggmgd"
const lineItems = carrinho.map((produto) => {
  return {
    price: produto.price_id,
    quantity: produto.quantity,
  };
});
```

## Redirecting to Checkout

When the form is submitted, the app prevents the default form behavior and redirects the customer to Stripe Checkout.

```jsx id="isqsp8"
stripe.redirectToCheckout({
  lineItems: lineItems,
  mode: "payment",
  successUrl: "https://react-tutorial.app/app.html",
  cancelUrl: "https://react-tutorial.app/app.html",
  customerEmail: email,
});
```

## Success and Cancel URLs

Both URLs redirect the user back to the course page:

```txt id="s7vgs3"
https://react-tutorial.app/app.html
```

## Test Card

Stripe test card:

```txt id="b569lq"
4242 4242 4242 4242
```

## Concepts Practiced

* Stripe Checkout
* `loadStripe`
* Form submit handling
* Controlled components
* Email input state
* Mapping cart products into Stripe line items
* Using `price_id`
* Passing `customerEmail`
* Redirecting to payment checkout

## Expected Behavior

When the cart is empty:

* The default empty cart message is displayed;
* The payment form is not shown.

When the cart has products:

* The cart table is displayed;
* The payment form appears below the table;
* The customer enters an email;
* Clicking the payment button redirects to Stripe Checkout.
