import clsx from "clsx";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
} from "react-router-dom";

function BarraNavegacao(props) {
  const cartCount = props.carrinho.reduce(
    (total, produto) => total + produto.quantity,
    0
  );

  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">
        SuperM
      </NavLink>
      <ul>
        <li className="nav-item">
          <NavLink className={({ isActive }) => isActive ? "active" : ""} to="/">
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({ isActive }) => isActive ? "active" : ""} to="/sobre">
            Sobre nós
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({ isActive }) => isActive ? "active" : ""} to="/produtos">
            Produtos
          </NavLink>
        </li>
        <li>
          <NavLink to="/carrinho" className="nav-item nav-carrinho btn btn-accent">
            Carrinho ({cartCount})
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

function Botao({ children, outline, className, ...rest }) {
  const classNames = clsx(
    {
      btn: true,
      "btn-default": !outline,
      "btn-outline": outline,
    },
    className
  );

  return (
    <button className={classNames} {...rest}>
      {children}
    </button>
  );
}

function Produto(props) {
  const { details } = props;

  const produtoDoCarrinho = props.carrinho.find(
    (produto) => produto.id === details.id
  );
  
  const quantidade = produtoDoCarrinho ? produtoDoCarrinho.quantity : 0;

  return (
    <div className="produto">
      <div className="produto-image-container">
        <Link to={`/produtos/${details.id}`}>
          <img
            src={details.image}
            width="100"
            height="100"
            className="produto-image"
            alt={details.name}
          />
        </Link>

        {/* O container agora só aparece se a quantidade for maior que zero, como na instrução */}
        {quantidade > 0 && (
          <div className="produto-quantidade-container">
            <div className="produto-quantidade">
              {quantidade}
            </div>
          </div>
        )}
      </div>

      <div className="produto-info">
        <h3>{details.name}</h3>
        <p>{details.description}</p>
      </div>

      <div className="produto-checkout">
        <div>
          {quantidade > 0 && (
            <Botao
              outline
              onClick={() => props.onDeletarProduto(details.id)}
              className="produto-delete"
            >
              x
            </Botao>
          )}
        </div>

        <Botao
          outline
          onClick={() => props.onAdicionarProduto(details)}
        >
          ${details.price}
        </Botao>
      </div>
    </div>
  );
}

function Produtos(props) {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch("https://react-tutorial-demo.firebaseio.com/supermarket.json")
      .then((res) => res.json())
      .then(setProdutos)
      .catch(() => console.log("Erro ao carregar produtos"));
  }, []);

  return (
    <div className="produtos-layout">
      <h1>Produtos</h1>
      <div className="produtos-grid">
        {produtos.map((produto) => (
          <Produto
            key={produto.id}
            details={produto}
            carrinho={props.carrinho}
            onAdicionarProduto={props.onAdicionarProduto}
            onDeletarProduto={props.onDeletarProduto}
          />
        ))}
      </div>
    </div>
  );
}

function Carrinho({ carrinho }) {
  return (
    <div className="carrinho-layout">
      <h1>Seu Carrinho</h1>

      {carrinho.length === 0 ? (
        <p>Você ainda não adicionou nenhum produto ao seu carrinho.</p>
      ) : (
        carrinho.map((item) => (
          <p key={item.id}>
            {item.name} ({item.quantity})
          </p>
        ))
      )}
    </div>
  );
}

function App() {
  const [carrinho, setCarrinho] = useState([]);

  function handleAdicionarProduto(novoProduto) {
    const existente = carrinho.find(
      (item) => item.id === novoProduto.id
    );

    if (existente) {
      const atualizado = carrinho.map((item) =>
        item.id === novoProduto.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCarrinho(atualizado);
    } else {
      setCarrinho([
        ...carrinho,
        { ...novoProduto, quantity: 1 },
      ]);
    }
  }

  function handleDeletarProduto(id) {
    const atualizado = carrinho.filter(
      (item) => item.id !== id
    );
    setCarrinho(atualizado);
  }

  return (
    <BrowserRouter>
      <BarraNavegacao carrinho={carrinho} />

      <div className="container">
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/sobre" element={<h1>Sobre</h1>} />
          <Route
            path="/produtos"
            element={
              <Produtos
                carrinho={carrinho}
                onAdicionarProduto={handleAdicionarProduto}
                onDeletarProduto={handleDeletarProduto}
              />
            }
          />
          <Route
            path="/carrinho"
            element={<Carrinho carrinho={carrinho} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <App />
);