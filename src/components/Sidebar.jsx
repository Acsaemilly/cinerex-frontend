import logo from '../assets/logo.png'
import {useNavigate} from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import * as api from "../service/api.js";
import { useEffect, useState } from 'react';

function Sidebar() {
    const navigate = useNavigate();
    const { sair } = useAuth();
    const [ehAdmin, setEhAdmin] = useState(false);
    useEffect(() => {
        const usuario = api.getUsuario();
        setEhAdmin(usuario.cargo === "ADMINISTRADOR");
        console.log(usuario.cargo);
    });

    const handleSair = async () => {
        await sair();
        navigate('/');
    };

    return(
        <div className="sidebar align-items-center text-bg-light vh-100 d-flex flex-column position-sticky top-0 flex-shrink-0"
            style={{ width: "20vw" }}>

            <img src={logo}
             alt="Logo sidebar"
             className="mt-5"
             style={{ width: "200px", height: "auto" }}/>
            
            <button type="button" 
            className = "btn btn-light w-100 mt-4"
            style={{ height: 60 }}
            onClick={() => navigate('/filmes')}
            > Filmes </button>

            <button type="button" 
            className = "btn btn-light w-100 mt-4"
            style={{ height: 60 }}
            onClick={() => navigate('/salas')}
            > Salas </button>

            <button type="button" 
            className = "btn btn-light w-100 mt-4"
            style={{ height: 60 }}
            onClick={() => navigate('/sessoes')}
            > Sessoes </button>

            <button type="button" 
            className = "btn btn-light w-100 mt-4"
            style={{ height: 60 }}
            onClick={() => navigate('/ingressos')}
            > Ingressos </button>

            {/* Menu Funcionários: somente ADMINISTRADOR */}
            {ehAdmin && (
                <button type="button" 
                className = "btn btn-light w-100 mt-4"
                style={{ height: 60 }}
                onClick={() => navigate('/funcionarios')}
                > Funcionários </button>
            )}

             <button type="button" 
            className = "btn btn-danger w-50 mt-5"
            style={{ height: 60 }}
            onClick={handleSair}
            > Sair </button>
        </div>
    )
}

export default Sidebar;