import React, { useEffect } from 'react';

import BannerComp from './BannerComp.jsx'
import BienvenidaComp from './BienvenidaComp.jsx'
import DestacadosComp from './DestacadosComp.jsx'
import ConocenosComp from './ConocenosComp.jsx'
import UbicanosComp from './UbicanosComp.jsx'
import InscribeteComp from './InscribeteComp.jsx'

function LandingComp(){

    // Eliminar la lista del carrito al cargar la página
    useEffect(() => {
        localStorage.removeItem('cartPasteleria');
    }, []); // El segundo argumento [] asegura que esto solo se ejecute una vez cuando el componente se monte.

    return (
        <>
            <BannerComp />
            <BienvenidaComp />
            <DestacadosComp />
            <ConocenosComp />
            <UbicanosComp />
            <InscribeteComp /> 
        </>
    )
}

export default LandingComp;