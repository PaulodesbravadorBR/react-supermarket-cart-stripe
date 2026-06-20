// import clsx from "clsx";
// import { useState, useEffect } from "react";
// import {createRoot} from "react-dom/client";  
// import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams, useOutletContext } from "react-router-dom";
// import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51HsqkCGuhXEITAut89vmc4jtjYd7XPs8hWfo2XPef15MFqI8rCFc8NqQU9WutlUBsd8kmNqHBeEmSrdMMpeEEyfT00KzeVdate"
);

function BarraNavegacao(props) {
  const quantidadeCarrinho = props.carrinho.reduce(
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
          <NavLink className={({isActive}) => isActive ? "active" : ""} to="/">
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive}) => isActive ? "active" : ""} to="/sobre">
            Sobre nós
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive}) => isActive ? "active" : ""} to="/produtos">
            Produtos
          </NavLink>
        </li>
        <li>
          <NavLink to="/carrinho" className="nav-item nav-carrinho btn btn-accent">
            Carrinho ({quantidadeCarrinho})
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <div className="home-layout">
      <div>
        <h1>Compras online simplificadas</h1>
        <p>
          Encomende suas compras de supermercado da <em>SuperM</em> com nosso aplicativo fácil de usar,
          e receba seus produtos diretamente na sua porta.
        </p>
        <Link to="/produtos" className="btn btn-default">
          Start shopping
        </Link>
      </div>
      <img
        src="https://res.cloudinary.com/dbfn5lnvx/image/upload/q_auto,w_700/v1607770215/react-tutorial/supermarket/home.jpg"
        width="350"
        height="240"
        className="rounded home-image"
        alt=""
      />
    </div>
  );
}

function Sobre() {
  return (
    <div className="sobre-layout">
      <div>
        <h1>Sobre Nós</h1>
        <p>
          We started operations in 2020. We guarantee fresh produce.
          <br />
          Save time by shopping on our app and we'll deliver the produtos right
          to your home. <br />
          <em>We use Stripe to process your payment.</em>
        </p>
      </div>
      <img
        src="https://res.cloudinary.com/dbfn5lnvx/image/upload/q_auto,w_550/v1607770215/react-tutorial/supermarket/about.jpg"
        height="275"
        width="183"
        className="rounded"
        alt=""
      />
    </div>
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

function Input(props) {
  const { className, placeholder, required, type = "text", ...rest } = props;

  const classNames = clsx({ input: true }, className);

  return (
    <label className="label">
      {placeholder}
      {required && <span className="input-required">*</span>}
      <div>
        <input
          type={type}
          placeholder={placeholder}
          className={classNames}
          required={required}
          {...rest}
        />
      </div>
    </label>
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

        {quantidade > 0 && (
          <div className="produto-quantidade-container">
            <div className="produto-quantidade">{quantidade}</div>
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

        <Botao outline onClick={() => props.onAdicionarProduto(details)}>
          ${details.price}
        </Botao>
      </div>
    </div>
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

function Produtos(props) {
  const [produtos, setProdutos] = useState([]);
  const { get, carregador } = useFetch(
    "https://react-tutorial-demo.firebaseio.com/"
  );

  useEffect(() => {
    get("supermarket.json")
      .then((data) => {
        setProdutos(data);
      })
      .catch((error) => console.log("Não foi possível carregar os produtos", error));
  }, []);

  return (
    <div className="produtos-layout">
      <h1>Produtos</h1>
      <p>Take a look at our produtos</p>
      <div className="produtos-grid">
        {carregador && <Carregador />}
        {produtos.map((produto) => {
          return (
            <Produto
              key={produto.id}
              details={produto}
              carrinho={props.carrinho}
              onAdicionarProduto={props.onAdicionarProduto}
              onDeletarProduto={props.onDeletarProduto}
            ></Produto>
          );
        })}
      </div>
    </div>
  );
}

function ProdutoDetalhes(props) {
  const [produto, setProduto] = useState({});
  const { get } = useFetch("https://react-tutorial-demo.firebaseio.com/");
  const params = useParams();

  useEffect(() => {
    get(`productinfo/id${params.id}.json`)
      .then((data) => {
        setProduto(data);
      })
      .catch((error) => console.log("Não foi possível carregar os detalhes do produto", error));
  }, []);

  return (
    <div className="produto-details-layout">
      <div>
        <h2>{produto.name}</h2>
        <img
          src={produto.image}
          width="125"
          height="125"
          className="produto-details-image"
          alt={produto.name}
        />
      </div>
      <div>
        <div className="tabs">
          <ul>
            <li>
              <NavLink className={({isActive}) => isActive ? "tab-active" : ""} to="" end>
                Details
              </NavLink>
            </li>
            <li>
              <NavLink className={({isActive}) => isActive ? "tab-active" : ""} to="nutrition">
                Nutrition
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({isActive}) => isActive ? "tab-active" : ""}
                to="storage"
              >
                Storage
              </NavLink>
            </li>
          </ul>
        </div>
        
        <Outlet context={produto} />
      </div>
    </div>
  );
}

function InfoDetalhesProdutos({onAdicionarProduto}) {
  const produto = useOutletContext();

  return (
    <>
      <p>
        {produto.description} sold at <strong>${produto.price}</strong> per
        piece.
      </p>
      <Botao onClick={() => onAdicionarProduto(produto)}>${produto.price}</Botao>
    </>
  );
}

function ProdutoDetalhesNutricao() {
  const produto = useOutletContext();
  const nutrition = produto.nutrition || {};

  return (
    <table className="table table-nutrition">
      <thead>
        <tr>
          <th>Nutrient</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Protein</td>
          <td>{nutrition.protein}g</td>
        </tr>
        <tr>
          <td>Carbohydrates</td>
          <td>{nutrition.carbs}g</td>
        </tr>
        <tr>
          <td>Fat</td>
          <td>{nutrition.fat}g</td>
        </tr>
        <tr>
          <td>Salt</td>
          <td>{nutrition.salt}g</td>
        </tr>
      </tbody>
    </table>
  );
}

function ProdutoArmazenamentoDetalhes() {
  const storage = useOutletContext().storage;

  return (
    <p>
      <strong>Storage instructions:</strong> {storage}
    </p>
  );
}

function Carrinho({ carrinho }) {
  const [email, setEmail] = useState("");

  const precoTotal = carrinho.reduce(
    (total, produto) => total + produto.price * produto.quantity,
    0
  );

  function handleSubmit(event) {
    event.preventDefault();

    const lineItems = carrinho.map((produto) => {
      return {
        price: produto.price_id,
        quantity: produto.quantity,
      };
    });

    stripePromise.then((stripe) => {
      stripe.redirectToCheckout({
        lineItems: lineItems,
        mode: "payment",
        successUrl: "https://react-tutorial.app/app.html",
        cancelUrl: "https://react-tutorial.app/app.html",
        customerEmail: email,
      });
    });
  }

  return (
    <div className="carrinho-layout">
      <div>
        <h1>Your Carrinho</h1>

        {carrinho.length === 0 && (
          <p>Você ainda não adicionou nenhum produto ao seu carrinho.</p>
        )}

        {carrinho.length > 0 && (
          <>
            <table className="table table-carrinho">
              <thead>
                <tr>
                  <th width="25%" className="th-produto">
                    Produto
                  </th>
                  <th width="20%">Unit price</th>
                  <th width="10%">Quantity</th>
                  <th width="25%">Total</th>
                </tr>
              </thead>
              <tbody>
                {carrinho.map((produto) => {
                  return (
                    <tr key={produto.id}>
                      <td>
                        <img
                          src={produto.image}
                          width="30"
                          height="30"
                          alt=""
                        />{" "}
                        {produto.name}
                      </td>
                      <td>${produto.price}</td>
                      <td>{produto.quantity}</td>
                      <td>
                        <strong>${produto.price * produto.quantity}</strong>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan="2"></th>
                  <th className="carrinho-highlight">Total</th>
                  <th className="carrinho-highlight">${precoTotal}</th>
                </tr>
              </tfoot>
            </table>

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
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  const [carrinho, setCarrinho] = useState([]);
    
  function handleAdicionarProduto(novoProduto) {
    const existingProduct = carrinho.find(
      (produto) => produto.id === novoProduto.id
    );

    if (existingProduct) {
      const carrinhoAtualizado = carrinho.map((produto) => {
        if (produto.id === novoProduto.id) {
          return {
            ...produto,
            quantity: produto.quantity + 1,
          };
        }

        return produto;
      });

      setCarrinho(carrinhoAtualizado);
    } else {
      setCarrinho([
        ...carrinho,
        {
          ...novoProduto,
          quantity: 1,
        },
      ]);
    }
  }

  function handleDeletarProduto(id) {
    const carrinhoAtualizado = carrinho.filter((produto) => produto.id !== id);
    setCarrinho(carrinhoAtualizado);
  }

  return (
    <BrowserRouter>
      <BarraNavegacao carrinho={carrinho} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />}>
          </Route>
          <Route path="/sobre" element={<Sobre />}>
          </Route>
          <Route path="/produtos" element={
            <Produtos
              carrinho={carrinho}
              onAdicionarProduto={handleAdicionarProduto}
              onDeletarProduto={handleDeletarProduto}
            />
          }>
          </Route>
          <Route
            path="/produtos/:id/"
            element={<ProdutoDetalhes onAdicionarProduto={handleAdicionarProduto} />}
          >
            <Route
              path=""
              element={<InfoDetalhesProdutos onAdicionarProduto={handleAdicionarProduto} />}
            ></Route>

            <Route
              path="nutrition"
              element={<ProdutoDetalhesNutricao />}
            ></Route>

            <Route path="storage" element={<ProdutoArmazenamentoDetalhes/>}></Route>
          </Route>
          <Route path="/carrinho" element={<Carrinho carrinho={carrinho} />}>
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

const root = document.querySelector("#root");
createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);