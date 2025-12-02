
import React, { useState, useEffect } from 'react';

import IconoFormasDePago from '../../assets/IMG/ICONOS/formas-de-pago.png';

function CarritoCompraComp() {

  const imagePrefix = '/src/assets/IMG/PRODUCTOS/';

  const [carrito, setCarrito] = useState([]);

  // Cargar el carrito desde localStorage al montar el componente
  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem('cartPasteleria')) || [];
    setCarrito(carritoGuardado);
  }, []);

  // Calcular el total por producto
  const calcularTotalProducto = (precio, cantidad, descuento) => parseFloat(((precio * cantidad * ( 1 - descuento)).toFixed(2)));

  // Calcular el total general del carrito
  const calcularTotalCarrito = () => {
    return carrito.reduce((total, producto) => total + calcularTotalProducto(producto.precio, producto.cantidad, producto.descuento), 0);
  };

  
  const calcularOpGravada = () => {
    return calcularTotalCarrito() - calcularMontoIgv();
  }
  
  const calcularMontoIgv = () => {
    return 0.18 * calcularTotalCarrito();
  }

  // Manejar el cambio en la cantidad de un producto
  const handleCantidadChange = (id, nuevaCantidad) => {


    // Convertir a número y asegurarse de que sea válido
    const cantidadNumerica = parseInt(nuevaCantidad);
    // Si el valor no es un número o es menor a 1, no hacemos nada
    if (isNaN(cantidadNumerica) || cantidadNumerica < 1) nuevaCantidad = 1;

    
    if (cantidadNumerica > 5) nuevaCantidad = 5;

    const carritoActualizado = carrito.map((producto) => {
      if (producto.id === id) {
        return { ...producto, cantidad: nuevaCantidad };
      }
      return producto;
    });

    setCarrito(carritoActualizado);
    localStorage.setItem('cartPasteleria', JSON.stringify(carritoActualizado));
  };

  return (
    <>


      <div className="carrito">
        <div className="contenedor">
            <div className="titulo-cabecera-simple">Tu resumen de pedido:</div>
            <div className="content">
              <div className="productos">
                  <div className="lista">


                      {carrito.length === 0 && <p>No hay productos seleccionados</p>}
                  
                      {carrito.map((item) => (

                          <div key={item.id} className="itemProducto">
                                <div>
                                    <img src={imagePrefix + item.imagen} alt="" width="100px" height="100px"/>
                                </div>
                                <div className='itemDescripcion'>
                                    <span>{item.nombre}</span>
                                    <br/>
                                    <span>{item.textoCorto}</span>
                                </div>
                                <div>
                                    <span>S/. {item.precio}</span>
                                    <br/>
                                    {item.descuento > 0 &&  <span style={{ color: 'red', fontSize: '15px' }}>-{item.descuento * 100}%</span>}
                                </div>
                                <div>
                                    Cantidad
                                    <input type="number" value={item.cantidad} name="cantidad"   
                                        min="1"
                                        max="5"
                                        onChange={(e) => handleCantidadChange(item.id, parseInt(e.target.value))}
                                        style={{ marginLeft: '10px', width: '50px' , fontSize: '18px' ,  color: 'blue',}}
                                    />
                                    <br/>
                                    <span style={{ color: 'green',}} > Total: S/. {calcularTotalProducto(item.precio, item.cantidad, item.descuento)}</span>
                                </div>
                          </div>

                      ))}
                  
                  </div>
              </div>
              <div className="resumen-totales">
                      <div className="resumenInfo">
                          <div>
                              <div className='titulo-cabecera-small'>Resumen del Pedido (con igv)</div>
                          </div>
                          <div className='datos'>
                              <div>
                                <div>Op. Gravada</div>
                                <div>S/. <span id="campo1">{calcularOpGravada().toFixed(2)}</span></div>
                              </div>
                              <div>
                                <div>Igv</div>
                                <div>S/. <span id="campo2">{calcularMontoIgv().toFixed(2)}</span></div>
                              </div>
                              <div>
                                <div>Total a Pagar</div>
                                <div>S/. <span id="campo3">{calcularTotalCarrito().toFixed(2)}</span></div>
                              </div>
                          </div>
                          <div className="contendorBotones">
                              { carrito.length > 0 && 
                                <a href="/compra-resumen.html">
                                    <button className="boton-comprar">Comprar Ahora</button>
                                </a>
                              }
                          </div>
                          <div><span id="campo4"/></div>
                      </div>

                      <div className="FormasPago">
                          <div className='titulo-cabecera-small'>ACEPTAMOS</div>
                          <div>
                              <img src={IconoFormasDePago} alt="" width="250px" height="40px" /> 
                          </div>
                      </div>
              </div>
            </div>

        </div>
      </div>

    </>
  )
}

export default CarritoCompraComp
