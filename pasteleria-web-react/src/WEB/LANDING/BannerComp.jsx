import React, { useState, useEffect } from 'react';

function BannerComp(){

    const imagePrefix = '/src/assets/IMG/FOTOS/';

    // Lista de imágenes de fondo que se cambiarán
    const imagenes = [
        "banner-bocaditos.jpg",
        "banner-pastel.jpg",
        "banner-bocaditos.png"
    ];

    const [imagenFondo, setImagenFondo] = useState(imagenes[0]); // Estado para la imagen actual

    useEffect(() => {
        const interval = setInterval(() => {
            setImagenFondo((prevImagen) => {
                // Cambia a la siguiente imagen, de manera cíclica
                const nextIndex = (imagenes.indexOf(prevImagen) + 1) % imagenes.length;

                return imagenes[nextIndex];
            });
        }, 3000); // Cambia cada 3 segundos (3000 ms)

        // Limpiar el intervalo cuando el componente se desmonte
        return () => clearInterval(interval);
    }, []); // El array vacío asegura que este efecto solo se ejecute una vez cuando el componente se monta

    return (
        <>
        <div className="banner" style={{ backgroundImage: `url(${imagePrefix + imagenFondo})`}}>
            <div className="contenedor"></div>
        </div>
  
        </>
    )
}

export default BannerComp;