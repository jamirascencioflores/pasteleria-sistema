import React, { useState, useEffect } from 'react';

function ConocenosComp(){

    // Lista de mensajes
    const mensajes = [
        { numero: 1 , mensaje :"Reconocida por su calidad, creatividad e innovación en la elaboración de tortas, postres y pasteles"},
        { numero: 2 , mensaje :"En nuestra pastelería, nos apasiona endulzar tu vida con postres únicos, elaborados con los mejores ingredientes y una dosis extra de amor."},
        { numero: 3 , mensaje :"Desde tortas clásicas hasta innovadores bocaditos, cada uno de nuestros productos refleja nuestro compromiso con la excelencia."},
        { numero: 4 , mensaje :"Combinamos tradición y creatividad para ofrecerte postres que no solo saben bien, sino que también son un deleite para los ojos."},
        { numero: 5 , mensaje :"Nuestros productos son hechos a mano, con ingredientes frescos y de la más alta calidad, para garantizarte una experiencia inigualable."},
        { numero: 6 , mensaje :"Nos aseguramos de que cada cliente reciba un producto delicioso y bien presentado, porque tu satisfacción es nuestra prioridad."},
        { numero: 7 , mensaje :"Ya sea un cumpleaños, una boda o cualquier evento especial, nuestros productos están diseñados para hacer que cada momento sea memorable."},
        { numero: 8 , mensaje :"Trabajamos con ingredientes frescos y naturales, sin conservantes ni aditivos artificiales, para brindarte lo mejor de la pastelería artesanal."},
        { numero: 9 , mensaje :"Cada uno de nuestros productos está pensado para traerte la calidez de un hogar, haciendo que cada bocado te transporte a tus mejores recuerdos"}
    ];

    // Estado para llevar el índice de los primeros 3 mensajes que se deben mostrar
    const [indice, setIndice] = useState(0);

    // Lógica para avanzar a los siguientes 3 mensajes
    const avanzar = () => {
        setIndice((prevIndice) => (prevIndice + 3) % mensajes.length);  // Ciclo de 3 en 3
    };

    // Lógica para retroceder a los mensajes anteriores
    const retroceder = () => {
        setIndice((prevIndice) => (prevIndice - 3 + mensajes.length) % mensajes.length);  // Ciclo de 3 en 3
    };

    // Obtener los 3 mensajes actuales que se deben mostrar
    const mensajesAMostrar = mensajes.slice(indice, indice + 3);

    // Ejecutar la función avanzar automáticamente cada 5 segundos
    useEffect(() => {
        const interval = setInterval(() => {
            avanzar(); // Llama a la función avanzar cada 5 segundos
        }, 3000); // 5000 milisegundos = 5 segundos

        // Limpiar el intervalo cuando el componente se desmonte
        return () => clearInterval(interval);
    }, []); // Se ejecuta solo una vez cuando el componente se monta

    
    return (
        <>
        <div className="conocenos">
            <div className="contenedor">
                <div className="titulo">Reconocido por nuestra <span className="titulo-cabecera">calidad en Pastelería</span>
                </div>
                <div className="lista">

                    {mensajesAMostrar.map((tarjeta, index) => (
                        <div  key={index} className="cardInfo">
                            <div className="circulo">{tarjeta.numero}</div>
                            <div className="cardInfo-frase">{tarjeta.mensaje}</div>
                            {index === 0 && <div className="boton-control ciruclo flotarIzq" onClick={retroceder} >&lt;</div>}
                            {index === 2 && <div className="boton-control ciruclo flotarDer" onClick={avanzar} >&gt;</div>}
                        </div>
                    ))}
                    
                </div>
            </div>
        </div>
        </>
    )
}

export default ConocenosComp;