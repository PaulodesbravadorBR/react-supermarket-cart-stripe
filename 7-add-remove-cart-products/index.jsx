// import clsx from "clsx";
// import { useState, useEffect } from "react";
// import {createRoot} from "react-dom/client";  
// import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams, useOutletContext } from "react-router-dom";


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
            Carrinho (0)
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
          Order your groceries from <em>SuperM</em> with our easy to use app,
          and get your produtos delivered straight to your doorstep.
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

function Produto(props) {
  const { details } = props;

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
        <div className="produto-quantidade-container">
          <div className="produto-quantidade">0</div>
        </div>
      </div>
      <div className="produto-info">
        <h3>{details.name}</h3>
        <p>{details.description}</p>
      </div>
      <div className="produto-checkout">
        <div>
          <Botao
            outline
            onClick={() => props.onDeletarProduto(details.id)}
            className="produto-delete"
          >
            x
          </Botao>
        </div>
        <Botao outline onClick={() => props.onAdicionarProduto(details)}>
          ${details.price}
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
  const nutrition = produto.nutrition;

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

function Carrinho() {
  return (
    <div className="carrinho-layout">
      <div>
        <h1>Your Carrinho</h1>
        <p>Você ainda não adicionou nenhum produto ao seu carrinho.</p>
      </div>
    </div>
  );
}

function App() {
  const [carrinho, setCarrinho] = useState([]);

  /* !! DO NOT REMOVE !!*/
  window.__testsCart = carrinho; // used for the tests in this project

  useEffect(() => {
    // to visualize the carrinho in the console every time in changes
    // you can also use React dev tools
    console.log(carrinho);
  }, [carrinho]);

  function handleDeletarProduto(id) {
    const novoCarrinho = carrinho.filter((produto) => {
      return produto.id !== id;
    });

    setCarrinho(novoCarrinho);
  }

  function handleAdicionarProduto(novoProduto) {
    const produtoExiste = carrinho.find((produto) => {
      return produto.id === novoProduto.id;
    });

    if (produtoExiste) {
      const novoCarrinho = carrinho.map((produto) => {
        if (produto.id === novoProduto.id) {
          return {
            ...produto,
            quantidade: produto.quantidade + 1
          };
        }

        return produto;
      });

      setCarrinho(novoCarrinho);
    } else {
      const produtoAdicionado = {
        ...novoProduto,
        quantidade: 1
      };

      setCarrinho([...carrinho, produtoAdicionado]);
    }
  }

  return (
    <BrowserRouter>
      <BarraNavegacao carrinho={carrinho} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/sobre" element={<Sobre />}></Route>
          <Route
            path="/produtos"
            element={
              <Produtos
                carrinho={carrinho}
                onAdicionarProduto={handleAdicionarProduto}
                onDeletarProduto={handleDeletarProduto}
              />
            }
          ></Route>
          <Route
            path="/produtos/:id/"
            element={<ProdutoDetalhes onAdicionarProduto={handleAdicionarProduto} />}
          >
            <Route
              path=""
              element={<InfoDetalhesProdutos onAdicionarProduto={handleAdicionarProduto} />}
            ></Route>

            <Route
              path="nutricao"
              element={<ProdutoDetalhesNutricao />}
            ></Route>

            <Route path="armazenamento" element={<ProdutoArmazenamentoDetalhes/>}></Route>
          </Route>
          <Route path="/carrinho" element={<Carrinho carrinho={carrinho} />}></Route>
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