
import { useNavigate } from "react-router";
import { useState } from "react";
import dino from "../assets/dino.png";
import { useAuth } from "../context/AuthContext.jsx";

function LoginPage() {
    const { entrar } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [autenticando, setAutenticando] = useState(false);
    const [erro, setErro] = useState("");

    async function onSubmit(e) {
        e.preventDefault();

        setAutenticando(true);
        setErro("");

        try {
            await entrar(email, senha);
            navigate("/filmes");
        } catch (e) {
            setErro(e.message || "Falha ao realizar login.");
        } finally {
            setAutenticando(false);
        }
    }

    return (
        <div
            className="align-items-center text-bg-dark vw-100 vh-100 d-flex"
            style={{
                backgroundImage: `url(${dino})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right center",
                backgroundSize: "auto 100%"
            }}
        >
            <div className="container w-50 ms-5 p-3 text-bg-light rounded">
                <h3 className="text-center">
                    Bem-vindo ao <span className="text-danger">CineRex</span>!
                </h3>

                <p className="text-center text-secondary">
                    Preencha os dados de login para acessar
                </p>

                <form onSubmit={onSubmit}>
                    <div className="m-5">
                        <label className="form-label" htmlFor="usuario">
                            Email
                        </label>

                        <input
                            className="form-control"
                            type="email"
                            id="usuario"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="m-5">
                        <label className="form-label" htmlFor="senha">
                            Senha
                        </label>

                        <input
                            className="form-control"
                            type="password"
                            id="senha"
                            value={senha}
                            onChange={e => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    {erro && (
                        <p className="text-danger text-center">{erro}</p>
                    )}

                    <div className="text-center">
                        <button
                            type="submit"
                            disabled={autenticando}
                            className="px-5 btn btn-danger"
                        >
                            {autenticando ? "Autenticando..." : "Entrar"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;
