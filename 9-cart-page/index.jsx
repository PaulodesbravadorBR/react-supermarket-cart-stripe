const { useState, useEffect } = React;
const { createRoot } = ReactDOM;
const { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams, useOutletContext } = ReactRouterDOM;

function BarraNavegacao(props) {
  // Alteração da Leilla: ajustado o reduce para como estava no print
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
            Carrinho ({cartCount})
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
          Começar a comprar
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
          Iniciamos nossas operações em 2020. Garantimos produtos frescos.
          <br />
          Economize tempo comprando em nosso aplicativo e nós entregaremos os produtos diretamente
          na sua casa. <br />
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
  const { details, onAdicionarProduto, onDeletarProduto } = props;

  // Alteração da Leilla: usando props.carrinho.find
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
        {/* Alteração da Leilla: validação quantidade > 0 já envolvendo a div principal */}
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
            <Botao outline onClick={() => onDeletarProduto(details.id)} className="produto-delete">
              x
            </Botao>
          )}
        </div>
        <Botao outline onClick={() => onAdicionarProduto(details)}>
          ${details.price}
        </Botao>
      </div>
    </div>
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
  }, [params.id]);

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
                Detalhes
              </NavLink>
            </li>
            <li>
              <NavLink className={({isActive}) => isActive ? "tab-active" : ""} to="nutrition">
                Nutrição
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({isActive}) => isActive ? "tab-active" : ""}
                to="storage"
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

function InfoDetalhesProdutos({onAdicionarProduto}) {
  const produto = useOutletContext();

  return (
    <>
      <p>
        {produto.description} vendido a <strong>${produto.price}</strong> por unidade.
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
          <th>Nutriente</th>
          <th>Valor</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Proteína</td>
          <td>{nutrition.protein || 0}g</td>
        </tr>
        <tr>
          <td>Carboidratos</td>
          <td>{nutrition.carbs || 0}g</td>
        </tr>
        <tr>
          <td>Gordura</td>
          <td>{nutrition.fat || 0}g</td>
        </tr>
        <tr>
          <td>Sal</td>
          <td>{nutrition.salt || 0}g</td>
        </tr>
      </tbody>
    </table>
  );
}

function ProdutoArmazenamentoDetalhes() {
  const produto = useOutletContext();
  return (
    <p>
      <strong>Instruções de armazenamento:</strong> {produto.storage}
    </p>
  );
}

function Carrinho(props) {
  const { carrinho } = props;

  if (!carrinho || carrinho.length === 0) {
    return (
      <div className="carrinho-layout">
        <div>
          <h1>Your Carrinho</h1>
          {/* Alteração do Wesley: Adicionado o {carrinho.length === 0 && ( ... )} */}
          {carrinho.length === 0 && (
            <p>Você ainda não adicionou nenhum produto ao seu carrinho.</p>
          )}
        </div>
      </div>
    );
  }

  let totalGeral = 0;
  for (let i = 0; i < carrinho.length; i++) {
    totalGeral += carrinho[i].price * carrinho[i].quantity;
  }

  return (
    <div className="carrinho-layout">
      <div>
        <h1>Your Carrinho</h1>
        <table className="table table-carrinho">
          <thead>
            <tr>
              <th width="25%" className="th-produto">Produto</th>
              <th width="20%">Preço unitário</th>
              <th width="10%">Quantidade</th>
              <th width="25%">Total</th>
            </tr>
          </thead>
          <tbody>
            {/* Alteração do Wesley: Trocado 'item' por 'produto' no map */}
            {carrinho.map((produto) => (
              <tr key={produto.id}>
                <td>
                  <img width="30" height="30" src={produto.image} alt={produto.name} />
                  {produto.name}
                </td>
                <td>${produto.price}</td>
                <td>{produto.quantity}</td>
                <td><strong>${produto.price * produto.quantity}</strong></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan="2"></th>
              <th className="carrinho-highlight">Total</th>
              <th className="carrinho-highlight">${totalGeral}</th>
            </tr>
          </tfoot>
        </table>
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
}

function App() {
  const [carrinho, setCarrinho] = useState([]);

  function handleAdicionarProduto(novoProduto) {
    const existing = carrinho.find(p => p.id === novoProduto.id);
    if (existing) {
      setCarrinho(carrinho.map(p =>
        p.id === novoProduto.id
          ? { ...p, quantity: p.quantity + 1 }
          : p
      ));
    } else {
      setCarrinho([...carrinho, { ...novoProduto, quantity: 1 }]);
    }
  }

  function handleDeletarProduto(id) {
    setCarrinho(carrinho.filter(p => p.id !== id));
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
                carrinho={carrinho}
                onAdicionarProduto={handleAdicionarProduto}
                onDeletarProduto={handleDeletarProduto}
              />
            }
          />
          <Route
            path="/produtos/:id"
            element={<ProdutoDetalhes onAdicionarProduto={handleAdicionarProduto} />}
          >
            <Route index element={<InfoDetalhesProdutos onAdicionarProduto={handleAdicionarProduto} />} />
            <Route path="nutrition" element={<ProdutoDetalhesNutricao />} />
            <Route path="storage" element={<ProdutoArmazenamentoDetalhes />} />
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