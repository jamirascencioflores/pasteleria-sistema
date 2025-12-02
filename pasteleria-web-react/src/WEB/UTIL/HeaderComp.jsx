import ImgLogopasteleria from '../../assets/IMG/FONDOS/logo-pasteleria.png';
import ImgUsuario from '../../assets/IMG/ICONOS/usuario.png';

import IconoRedFacebook from '../../assets/IMG/ICONOS/icono-red-facebook.webp';
import IconoRedInstagram from '../../assets/IMG/ICONOS/icono-red-instagram.png';

function HeaderComp(){

    return (
        <>
        <header>
            <div className="contenedor header-padre">
                <div className="logo-pasteleria">
                    <a href="/Index/Pasteleria.html"><img src={ImgLogopasteleria} alt=""/></a>
                </div>
                <div className="menu-principal">
                    <div>
                        <h3>pedidos@diegos.com.pe</h3>
                    </div>
                    <div>
                        <h3>Teléfono: 98975464</h3>
                    </div>
                    <div className="barra-busqueda">
                    {/*<input type="text" placeholder="Buscar..." className="input-busqueda"></input>*/}
                    </div>
                </div>
                <div className="menu-icon">
                    <div className="usuario">
                        <h6>Usuario</h6>
                        <img src={ImgUsuario} alt=""/>
                    </div>
                    <div className="redes">
                        <h6>Contáctanos</h6>
                        
                        <a href="https://www.facebook.com/pasteleriadiegospcl" target="_blank" >
                            <img  src={IconoRedFacebook} alt="Facebook"/>
                        </a>
                        <a href="https://www.instagram.com/pasteleria_diegospcl/" target="_blank" >
                            <img  src={IconoRedInstagram}  alt="Instagram"/>
                        </a>
                    </div>
                </div>
            </div>
            <div>
                <nav className="contenedor-menu">
                    <div className="menu-navegacion">
                        <div className="menu-links">
                            <a href="/" className="active">Inicio</a>
                            <a href="/catalogo-produtos.html">Pedidos</a>
                            <a href="/trabaja-con-nosotros.html">Trabaja con nostros</a>
                            <a href="/eventos.html">Eventos</a>
                            <a href="/contactanos.html">Contáctanos</a>
                        </div>
                    </div>
                </nav>
            </div>
        </header>   

        </>
    )
}

export default HeaderComp;