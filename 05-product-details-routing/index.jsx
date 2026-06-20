// import clsx from "clsx";
// import { useState, useEffect } from "react";
// import {createRoot} from "react-dom/client";  
// import { BrowserRouter, Routes, Route, Link, NavLink, useParams, Outlet, useOutletContext } from "react-router-dom";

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
        <h1>Compras on-line simplificadas</h1>
        <p>
          Encomende suas compras no <em>SuperM</em> com nosso aplicativo fácil de usar,
          e receba seus produtos diretamente na sua porta.
        </p>
        <Link to="/produtos" className="btn btn-default">
          Iniciar Compras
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
    <div className="about-layout">
      <div>
        <h1>Sobre nós</h1>
        <p>
          Iniciamos a operação em 2020. Garantimos produtos frescos.
          <br />
          Economize tempo comprando em nosso aplicativo e entregaremos os produtos na hora certa
          para sua casa. <br />
          <em>Usamos Stripe para processar seu pagamento.</em>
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

function Produto(props) {
  const { detalhes } = props;

  return (
    <div className="produto">
      <div className="produto-image-container">
        <Link to={`/produtos/${detalhes.id}`}>
          <img
            src={detalhes.image}
            width="100"
            height="100"
            className="produto-image"
            alt={detalhes.name}
          />
        </Link>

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
          <Botao outline className="produto-delete">x</Botao>
        </div>
        <Botao outline>
          R${detalhes.price}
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
      <p>Dê uma olhada em nossos produtos</p>
      <div className="produtos-grid">
        {carregador && <Carregador />}
        {produtos.map((produto) => {
          return (
            <Produto key={produto.id} detalhes={produto}></Produto>
          );
        })}
      </div>
    </div>
  );
}

function DetalhesProdutos() {
  const params = useParams();
  const id = params.id;

  const [produto, setProduto] = useState(null);
  const { get, carregador } = useFetch("https://react-tutorial-demo.firebaseio.com/");

  useEffect(() => {
    get(`productinfo/id${id}.json`)
      .then(data => {
        setProduto(data);
      })
      .catch(error => console.log(error));
  }, [id]);

  if (carregador) {
    return <Carregador />;
  }

  if (!produto) {
    return null;
  }

  return (
    <div className="produto-detalhes-layout">
      <div>
        <h2>{produto.name}</h2>
        <img
          src={produto.image}
          width="125"
          height="125"
          className="produto-detalhes-image"
          alt={produto.name}
        />
      </div>

      <div>
        <div className="tabs">
          <ul>
            <li>
              <NavLink
                end
                className={({ isActive }) => isActive ? "tab-active" : ""}
                to=""
              >
                Detalhes
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => isActive ? "tab-active" : ""}
                to="nutricao"
              >
                Nutrição
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => isActive ? "tab-active" : ""}
                to="armazenamento"
              >
                Armazenamento
              </NavLink>
            </li>
          </ul>
        </div>

        <Outlet context={produto} />
      </div>
    </div>
  );
}

function InfoDetalhesProdutos() {
  const produto = useOutletContext();

  return (
    <>
      <p>
        {produto.description} vendido a <strong>R${produto.price}</strong> por unidade.
      </p>
      <Botao>R${produto.price}</Botao>
    </>
  );
}

function ProdutoArmazenamentoDetalhes() {
  const produto = useOutletContext();

  return (
    <p>
      <strong>Instruções de Armazenamento:</strong> {produto.storage}
    </p>
  );
}

function ProdutoDetalhesNutricao() {
  const produto = useOutletContext();

  return (
    <table className="table table-nutrition">
      <thead>
        <tr>
          <th>Nutriente</th>
          <th>Valor</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Proteína</td>
          <td>{produto.nutrition.protein}g</td>
        </tr>
        <tr>
          <td>Carboidratos</td>
          <td>{produto.nutrition.carbs}g</td>
        </tr>
        <tr>
          <td>Gordura</td>
          <td>{produto.nutrition.fat}g</td>
        </tr>
        <tr>
          <td>Sal</td>
          <td>{produto.nutrition.salt}g</td>
        </tr>
      </tbody>
    </table>
  );
}

function Carrinho() {
  return (
    <div className="carrinho-layout">
      <div>
        <h1>Seu carrinho</h1>
        <p>Você ainda não adicionou nenhum produto ao carrinho.</p>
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
          <Route path="/" element={<Home />}>
          </Route>
          <Route path="/sobre" element={<Sobre />}>
          </Route>
          <Route path="/produtos" element={<Produtos />}>
          </Route>
          <Route path="/produtos/:id" element={<DetalhesProdutos />}>
            <Route index element={<InfoDetalhesProdutos />}>
            </Route>
            <Route path="nutricao" element={<ProdutoDetalhesNutricao />}>
            </Route>
            <Route path="armazenamento" element={<ProdutoArmazenamentoDetalhes />}>
            </Route>
          </Route>
          <Route path="/carrinho" element={<Carrinho />}>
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