// import {createRoot} from "react-dom/client"; 

const { createRoot } = ReactDOM;

function Input(props) {
    const { placeholder, required, type, className, ...rest } = props;

    return (
        <label className="label">
            {placeholder}
            {required && <span className="input-required">*</span>}
            <div>
                <input
                    type={type ?? "text"}
                    placeholder={placeholder}
                    required={required ?? false}
                    className={clsx("input", className)}
                    {...rest}
                />
            </div>
        </label>
    );
}
 
function App() {
    function handleInputSobrenome() {
        console.log("Sobrenome mudou");
    }

    return (
        <div style={{display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap"}}>
            <Input placeholder="Nome" />
            <Input placeholder="Sobrenome" onInput={handleInputSobrenome} />
            <Input placeholder="Email" type="email" required />
        </div>
    );
}

const root = document.querySelector("#root");

createRoot(root).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);