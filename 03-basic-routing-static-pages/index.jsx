// import {createRoot} from "react-dom/client"; 
// import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";

function BarraNavegacao() {
  return (
    <nav className="navbar">
      {/* O teste exige NavLink até mesmo aqui no logotipo */}
      <NavLink className="nav-brand" to="/">
        SuperM
      </NavLink>
      <ul>
        <li className="nav-item">
          <NavLink 
            end
            className={({ isActive }) => isActive ? "active" : ""} 
            to="/"
          >
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            className={({ isActive }) => isActive ? "active" : ""} 
            to="/sobre"
          >
            Sobre nós
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            className={({ isActive }) => isActive ? "active" : ""} 
            to="/produtos"
          >
            Produtos
          </NavLink>
        </li>
        <li>
          <NavLink 
            className={({ isActive }) => isActive ? "nav-item nav-carrinho btn btn-accent active" : "nav-item nav-carrinho btn btn-accent"} 
            to="/carrinho"
          >
            Carrinho (0)
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <>
      <h1>Página Home aqui</h1>
      <Link to="/produtos">Começar a comprar</Link>
    </>
  );
}

function Sobre() {
  return <>Página Sobre aqui</>;
}

function Produtos() {
  return <>Página Produtos aqui</>;
}

function Carrinho() {
  return <>Página Carrinho aqui</>;
}

function App() {
  return (
    <BrowserRouter>
      <BarraNavegacao />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/carrinho" element={<Carrinho />} />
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