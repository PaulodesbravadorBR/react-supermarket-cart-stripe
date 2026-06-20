// import clsx from "clsx";
// import { useState, useEffect } from "react";
// import {createRoot} from "react-dom/client";  
// import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

function Produto(props) {
  const { detalhes } = props;

  return (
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
  );
}

function Carregador() {
  return (
    <svg
      className="spinner"
      width="65px"
      height="65px"
      viewBox="0 0 66 66"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className="path"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        cx="33"
        cy="33"
        r="30"
      ></circle>
    </svg>
  );
}

function Botao(props) {
  const { children, outline, className, ...rest } = props;

  const classNames = clsx({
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

function BarraNavegacao() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">
        SuperM
      </NavLink>
      <ul>
        <li className="nav-item">
          <NavLink className={({isActive}) => isActive ? "active" : ""} to="/">
            Home
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const { get, carregador } = useFetch("https://react-tutorial-demo.firebaseio.com/");

  useEffect(() => {
    get("supermarket.json")
      .then(data => {
        setProdutos(data);
      })
      .catch(error => console.log(error));
  }, []);

  return (
    <div className="produtos-layout">
      <h1>Produtos</h1>
      <p>Dê uma olhada nos nossos produtos</p>

      {carregador && <Carregador />}

      <div className="produtos-grid">
        {produtos.map(produto => (
          <Produto key={produto.id} detalhes={produto} />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <BarraNavegacao />
      <div className="container">
        <Routes>
          <Route path="/" element={<Produtos />}>
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function useFetch(baseUrl) {
  const [carregador, setCarregador] = useState(true);

  function get(url) {
    return new Promise((resolve, reject) => {
      fetch(baseUrl + url)
        .then(response => response.json())
        .then(data => {
          if (!data) {
            setCarregador(false);
            return reject(data);
          }
          setCarregador(false);
          resolve(data);
        })
        .catch(error => {
          setCarregador(false);
          reject(error);
        });
    });
  }

  function post(url, body) {
    return new Promise((resolve, reject) => {
      fetch(baseUrl + url, {
        method: "post",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body)
      })
        .then(response => response.json())
        .then(data => {
          if (!data) {
            setCarregador(false);
            return reject(data);
          }
          setCarregador(false);
          resolve(data);
        })
        .catch(error => {
          setCarregador(false);
          reject(error);
        });
    });
  }

  return { get, post, carregador };
};

const root = document.querySelector("#root");

createRoot(root).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);