import clsx from "clsx";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";  
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams, useOutletContext } from "react-router-dom";

function BarraNavegacao(props) {
  const { carrinho } = props;
  const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
  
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
            Carrinho ({totalItens})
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
          Peça suas compras de supermercado no <em>SuperM</em> com nosso aplicativo fácil de usar, e receba seus produtos diretamente na sua porta.
        </p>
        <Link to="/produtos" className="btn btn-default">
          Comece as compras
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
        <h1>Sobre Nós</h1>
        <p>
          Iniciamos nossas operações em 2020. Garantimos produtos frescos.
          <br />
          Economize tempo comprando em nosso aplicativo e nós entregaremos os produtos diretamente em sua casa. <br />
          <em>Usamos o Stripe para processar seu pagamento.</em>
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
  const { detalhes, onAdicionarProduto, onDeleteProduto } = props;

  return (
    <div className="produto">
      <div className="produto-image-container">
        <Link to={`${detalhes.id}`}>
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
          <Botao outline className="produto-delete" onClick={() => onDeleteProduto(detalhes.id)}>
            x
          </Botao>
        </div>
        <Botao outline onClick={() => props.onAdicionarProduto(detalhes)}>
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

function Produtos(props) {
  const [produtos, setProdutos] = useState([]);
  const { get, carregador } = useFetch("https://react-tutorial-demo.firebaseio.com/");
  const { onAdicionarProduto, onDeleteProduto } = props;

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
            <Produto 
              key={produto.id} 
              detalhes={produto}
              onAdicionarProduto={onAdicionarProduto}
              onDeleteProduto={onDeleteProduto}
            />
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
              <NavLink className={({isActive}) => isActive ? "tab-active" : ""} to="" end>
                Detalhes
              </NavLink>
            </li>
            <li>
              <NavLink className={({isActive}) => isActive ? "tab-active" : ""} to="nutricao">
                Nutrição
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({isActive}) => isActive ? "tab-active" : ""}
                to="armazenamento"
              >
                Armazenar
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

function ProdutoInfoDetalhes(props) {
  const produto = useOutletContext();
  const { onAdicionarProduto } = props;

  return (
    <>
      <p>
        {produto.description} vendido por <strong>${produto.price}</strong> por unidade.
      </p>
      <Botao onClick={() => onAdicionarProduto(produto)}>${produto.price}</Botao>
    </>
  );
}

function ProdutoDetalhesNutricao() {
    const produto = useOutletContext();
    const nutricao = produto.nutrition || {};

    return (
        <table className="table table-nutricao">
            <thead>
                <tr>
                <th>Nutriente</th>
                <th>Valor</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                <td>Proteína</td>
                <td>{nutricao.protein || 0}g</td>
                </tr>
                <tr>
                <td>Carboidratos</td>
                <td>{nutricao.carbs || 0}g</td>
                </tr>
                <tr>
                <td>Gordura</td>
                <td>{nutricao.fat || 0}g</td>
                </tr>
                <tr>
                <td>Sal</td>
                <td>{nutricao.salt || 0}g</td>
                </tr>
            </tbody>
        </table>
    );
}

function ProdutoArmazenamentoDetalhes() {
    const produto = useOutletContext();

    return (
      <p>
        <strong>Instruções de armazenamento:</strong> {produto.storage || "Armazenar em local fresco e seco"}
      </p>
    );
}

function Carrinho(props) {
  const { carrinho } = props;
  
  if (carrinho.length === 0) {
    return (
      <div className="carrinho-layout">
        <div>
          <h1>Seu Carrinho</h1>
          <p>Você ainda não adicionou nenhum produto ao seu carrinho.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="carrinho-layout">
      <div>
        <h1>Seu Carrinho</h1>
        {carrinho.map((item) => (
          <div key={item.id}>
            <p>{item.name} - Quantidade: {item.quantidade} - ${item.price * item.quantidade}</p>
          </div>
        ))}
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

function App() {
  const [carrinho, setCarrinho] = useState([]);

  function handleAdicionarProduto(novoProduto) {
    console.log("Adicionando produto " + novoProduto.id);
  }

  function handleDeletarProduto(id) {
    console.log("Excluindo produto " + id);
  }

  return (
    <BrowserRouter>
      <BarraNavegacao carrinho={carrinho} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route 
            path="/produtos" 
            element={
              <Produtos 
                onAdicionarProduto={handleAdicionarProduto}
                onDeleteProduto={handleDeletarProduto}
              />
            } 
          />
          <Route path="/produtos/:id" element={<ProdutoDetalhes />}>
            <Route 
              path="" 
              element={
                <ProdutoInfoDetalhes onAdicionarProduto={handleAdicionarProduto} />
              } 
            />
            <Route path="nutricao" element={<ProdutoDetalhesNutricao />} />
            <Route path="armazenamento" element={<ProdutoArmazenamentoDetalhes />} />
          </Route>
          <Route path="/carrinho" element={<Carrinho carrinho={carrinho} />} />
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