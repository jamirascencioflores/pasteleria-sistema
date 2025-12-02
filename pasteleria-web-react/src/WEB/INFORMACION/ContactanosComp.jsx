function ContactanosComp(){

    return (
        <>

        <div className="imagen-fondo">
            <div  className="contenedor">
                <div className="informacion-contacto">
                    <h1>Ponte en contacto</h1><br/>
                    <p><strong>Dirección: Jr Fitzcarrald 290, Pucallpa, Peru</strong></p>
                    <p><strong>Teléfono: 934 492 933 - 916 664 740</strong></p>
                    <p><strong>Correo: pasteleria_diegos@gmail.com</strong></p>
                </div>
                <div className="formulario-contacto">
                    <form>
                        <label htmlFor="nombre">Nombre:</label>
                        <input type="text" id="nombre" name="nombre"/><br/><br/>
                        <label htmlFor="empresa">Empresa:</label>
                        <input type="text" id="empresa" name="empresa"/><br/><br/>
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email"/><br/><br/>
                        <label htmlFor="telefono">Teléfono:</label>
                        <input type="text" id="telefono" name="telefono"/><br/><br/>
                        <label htmlFor="mensaje">Mensaje:</label>
                        <textarea id="mensaje" name="mensaje"></textarea><br/><br/>
                        <button type="submit">Enviar</button>
                    </form>
                </div>
            </div>
        </div>
  
        </>
    )
}

export default ContactanosComp;