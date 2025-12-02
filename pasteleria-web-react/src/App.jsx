import React from "react";
import { Routes, Route } from "react-router-dom";  // Importamos Routes y Route
import './App.css'

import HeaderComp from './WEB/UTIL/HeaderComp.jsx'
import FooterComp from './WEB/UTIL/FooterComp.jsx'

import LandingComp from './WEB/LANDING/LandingComp.jsx'

import CatalogoProductoComp from './WEB/PEDIDO/CatalogoProductoComp.jsx'
import CarritoCompraComp from './WEB/PEDIDO/CarritoCompraComp.jsx'
import CompraResumenComp from './WEB/PEDIDO/CompraResumenComp.jsx'

import ContactanosComp from './WEB/INFORMACION/ContactanosComp.jsx'
import EventosComp from './WEB/INFORMACION/EventosComp.jsx'
import TrabajaConNostrosComp from './WEB/INFORMACION/TrabajaConNostrosComp.jsx'

function App() {

  return (
    <>
        <HeaderComp/>
        <main>
            <Routes>
                <Route path="/" element={<LandingComp />} />  {/* Ruta predeterminada que carga Landing */}

                {/* Otras rutas */}
                <Route path="/catalogo-produtos.html" element={<CatalogoProductoComp />} /> 
                <Route path="/carrito-compras.html" element={<CarritoCompraComp />} /> 
                <Route path="/compra-resumen.html" element={<CompraResumenComp />} /> 
                <Route path="/trabaja-con-nosotros.html" element={<TrabajaConNostrosComp />} /> 
                <Route path="/eventos.html" element={<EventosComp />} /> 
                <Route path="/contactanos.html" element={<ContactanosComp />} /> 
            </Routes>
        </main>
        <FooterComp />
    </>
  )
}

export default App
