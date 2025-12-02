function BannerComp(){

    return (
        <>
        <div className="carrito">
            <div className="contenedor">
                <section className="resumen-compra">
                    <div>
                        <p className="titulo-cabecera-simple">
                            Gracias por confiar en nosotros. Te informamos que hemos procesado tu pedido...
                        </p>

                        <div className="parrafo-informativo">

                            <p>
                                En unos minutos te llegara a tu correo un link de pago. De tener algún problemas puedes comunicarte con nosotros(cell o whasap)...
                            </p>

                        </div>

                        <div className="contendorBotones">
                            <a href="/">
                                <button  className="boton-secundario">Ir al menu principal</button>
                            </a>
                        </div>


                    </div>
                </section>
    
            </div>
        </div>
        </>
    )
}

export default BannerComp;