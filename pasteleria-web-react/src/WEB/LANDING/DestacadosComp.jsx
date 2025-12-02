import ImgIconoAgregar from '../../assets/IMG/ICONOS/icono-agregar.png';
import ImgIconoDescuento from '../../assets/IMG/ICONOS/icono-descuento.png';
import ImgProducto1 from '../../assets/IMG/PRODUCTOS/img1.webp';
import ImgProducto2 from '../../assets/IMG/PRODUCTOS/img2.webp';
import ImgProducto3 from '../../assets/IMG/PRODUCTOS/img3.webp';

function DestacadosComp(){

    return (
        <>

        <div className="destacados">
            <div className="contenedor">
                <div className="titulo-cabecera">¡Los mejores pasteles para tus momentos especiales!</div>
                <div className="lista">
                    <div className="cad-producto-sm">
                        <div className="eventos">
                            <div><img src={ImgIconoAgregar} alt=""/></div>
                            <div className="descuento">
                                <div>-20%</div>
                                <img src={ImgIconoDescuento} alt=""/>
                            </div>
                        </div>
                        <div className="imagen center">
                            <img src={ImgProducto1} alt=""/>
                        </div>
                        <div className="informacion">
                            <div>Torta Cumpleañera</div>
                            <div>15 porciones</div>
                            <div>S/. 55</div>
                        </div>
                    </div>
                    <div className="cad-producto-sm">
                        <div className="eventos">
                            <div><img src={ImgIconoAgregar} alt=""/></div>
                            <div className="descuento">
                                <div>-80%</div>
                                <img src={ImgIconoDescuento} alt=""/>
                            </div>
                        </div>
                        <div className="imagen center">
                            <img src={ImgProducto2} alt=""/>
                        </div>
                        <div className="informacion">
                            <div>Torta Cumpleañera</div>
                            <div>15 porciones</div>
                            <div>S/. 55</div>
                        </div>
                    </div>
                    <div className="cad-producto-sm">
                        <div className="eventos">
                            <div><img src={ImgIconoAgregar} alt=""/></div>
                            <div className="descuento">
                                <div>-10%</div>
                                <img src={ImgIconoDescuento} alt=""/>
                            </div>
                        </div>
                        <div className="imagen center">
                            <img src={ImgProducto3} alt=""/>
                        </div>
                        <div className="informacion">
                            <div>Torta Cumpleañera</div>
                            <div>15 porciones</div>
                            <div>S/. 55</div>
                        </div>
                    </div>
                </div>
                <div className="eventos">
                    <a href="/catalogo-produtos.html" >
                        <button type="button" className="boton-principal">Explorar Productos</button>
                    </a>
                </div>
            </div>
        </div>
  
        </>
    )
}

export default DestacadosComp;