import React, { useState, useEffect } from 'react';

function BienvenidaComp(){

    const textos = [
        "Bienvenido a Pastelería Diego´s",
        "Bienvenido a la casa de los sabores dulces.",
        "Endulzamos tus días con amor y calidad.",
        "Delicias únicas, hechas especialmente para ti.",
        "Tu rincón favorito de postres está aquí."
    ];
    
    const [index, setIndex] = useState(0); // Estado para el índice del texto actual

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % textos.length); // Actualiza el índice cíclicamente
        }, 1000); // Cambia cada segundo

        // Limpiar el intervalo cuando el componente se desmonte
        return () => clearInterval(interval);
    }, []); // El array vacío asegura que este efecto solo se ejecute una vez cuando el componente se monta

    return (
        <>
        <div className="contenedor-bienvenida">
            <div className="titulo">
                <h3>{textos[index]}</h3>
            </div>
            <div className="parrafo">
                <h3>¡La vida es más dulce con cada bocado de un buen postre!</h3>
            </div>
        </div>
  
        </>
    )
}

export default BienvenidaComp;