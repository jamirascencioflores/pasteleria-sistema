function InscribeteComp(){

    return (
        <>
        <div className="inscribete">
            <div className="contenedor">
                <div className="formulario">
                    <div className="titulo-cabecera">Inscríbete</div>
                    <form action="inscribiteForm">
                        <div>
                            <input type="text" id="nombresApellidos" placeholder="Nombres y apellidos"/>
                        </div>
                        <div>
                            <input type="email" id="email" placeholder="Email"/>
                        </div>
                        <div>
                            <button type="submit" className="boton">Suscríbeme</button>
                        </div>
                    </form>
                </div>
                <div className="informacion">
                    <div className="titulo">Una fecha especial merece una torta especial</div>
                    <div className="descripcion">
                        Disfruta en familia de nuestras deliciosas tortas e inscríbete para encontrar promociones especiales.
                    </div>
                </div>
            </div>
        </div>   
        </>
    )
}

export default InscribeteComp;