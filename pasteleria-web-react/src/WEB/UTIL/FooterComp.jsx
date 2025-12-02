import ImgIrCarrito from '../../assets/IMG/ICONOS/carrito-compra.svg';
import IconoRedFacebook from '../../assets/IMG/ICONOS/icono-red-facebook.webp';
import IconoRedInstagram from '../../assets/IMG/ICONOS/icono-red-instagram.png';

function FooterComp(){

    return (
        <>

        <footer className="footer">
            
            <a href="/carrito-compras.html" className="btn-flotante" title="Ir al carrito">
                <img src={ImgIrCarrito} alt="Carrito" /> 
            </a>
            <div className="footer-nav">
                <a href="/" className="active">Inicio</a>
                <a href="/catalogo-produtos.html">Pedidos</a>
                <a href="/trabaja-con-nosotros.html">Trabaja con nostros</a>
                <a href="/eventos.html">Eventos</a>
                <a href="/contactanos.html">Contáctanos</a>
            </div>
            <div className="footer-social">
                <a href="https://www.facebook.com/pasteleriadiegospcl" target="_blank" >
                    <img  src={IconoRedFacebook} alt="Facebook"/>
                </a>
                <a href="https://www.instagram.com/pasteleria_diegospcl/" target="_blank" >
                    <img  src={IconoRedInstagram}  alt="Instagram"/>
                </a>
            </div>
            <div className="footer-info">
                <p>Pucallpa, Perú</p>
                <p>&copy; 2024 Pastelería Diego's. Todos los derechos reservados.</p>
            </div>
        </footer>
        </>
    )
}

export default FooterComp;