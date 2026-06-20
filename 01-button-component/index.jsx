// import {createRoot} from "react-dom/client"; 

function Botao(props) {
    const { children, contorno, className = "", ...rest } = props;

    const classeBotao = `btn ${contorno ? "btn-contorno" : "btn-default"} ${className}`.trim();

    return (
        <button className={classeBotao} {...rest}>
            {children}
        </button>
    );
}

function App() {
    function handleCliqueBotao() {
        console.log("Botao clicado");
    }

     return (
        <div style={{display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap"}}>
            <Botao>Normal</Botao>
            <Botao contorno>Outline</Botao>
            <Botao className="extra-class" onClick={handleCliqueBotao}>Customizable</Botao>
        </div>
    );
}

const root = document.querySelector("#root");
createRoot(root).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);