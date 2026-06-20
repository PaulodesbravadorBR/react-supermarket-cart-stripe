# Button Component

This exercise implements a reusable React button component.

## Objective

Create a `<Botao />` component that renders a customizable `<button>` element.

The component must:

* Render the text received through `children`;
* Always include the `btn` class;
* Use `btn-default` by default;
* Use `btn-contorno` when the `contorno` prop is passed;
* Allow extra custom classes through `className`;
* Accept additional props such as `onClick`, `disabled`, `type`, and others.

## Example

```jsx
<Botao>Normal</Botao>

<Botao contorno>
  Outline
</Botao>

<Botao className="extra-class" onClick={handleCliqueBotao}>
  Customizable
</Botao>
```

## Concepts Practiced

* React components
* Children props
* Conditional classes
* Spread attributes
* Reusable UI components
* Basic UI Kit structure

## Final Component

```jsx
function Botao(props) {
    const { children, contorno, className = "", ...rest } = props;

    const classeBotao = `btn ${contorno ? "btn-contorno" : "btn-default"} ${className}`.trim();

    return (
        <button className={classeBotao} {...rest}>
            {children}
        </button>
    );
}
```

## Tests

The project validates that:

* The `<Botao />` component is implemented;
* The outline variation `<Botao contorno />` works correctly;
* Custom classes and extra props can be passed to the button.
