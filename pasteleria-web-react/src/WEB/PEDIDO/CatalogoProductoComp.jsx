
import IconoBtnAgregarItem from '../../assets/IMG/ICONOS/icono-agregar.png';
import IconoBtnDescuentoItem from '../../assets/IMG/ICONOS/icono-descuento.png';

import productosListDataImport from '../../DATA/productos-abc.js'; // Importamos los productos desde el archivo

function CatalogoProducto() {

  const imagePrefix = '/src/assets/IMG/PRODUCTOS/';


  // Función para obtener el carrito del localStorage
  const getCartFromLocalStorage = () => {
    const cart = JSON.parse(localStorage.getItem('cartPasteleria'));
    return cart ? cart : []; // Si no hay carrito, devolver un arreglo vacío
  };

  // Función para agregar un producto al carrito
  const addToCart = (product) => {

    const cart = getCartFromLocalStorage();
    const productIndex = cart.findIndex((item) => item.id === product.id);  // Verificar si el producto ya está en el carrito
    
    if (productIndex === -1) {
      product.cantidad = 1;
      cart.push(product);
      document.getElementById(`mensaje-${product.id}`).innerHTML = '¡Agregado!'; //Si el producto no está en el carrito, agregarlo
    } else {
      document.getElementById(`mensaje-${product.id}`).innerHTML = '¡Agregado!';//el prod ya existe en el carrito
    }

    // Guardar el carrito actualizado en localStorage
    localStorage.setItem('cartPasteleria', JSON.stringify(cart));

  };

  return (
    <>
          <div className="catalogo">
            <div className="contenedor">
                <div className="titulo-cabecera-simple">Te presentamos, nuestro catálogo de productos </div>
                <div className="lista">


                    {/* Usamos map para renderizar un div por cada item en el arreglo */}
                    {productosListDataImport.map((item) => (

                        <div key={item.id} className="cad-producto-sm">
                          <div className="eventos">
                              <div>
                                <img src={IconoBtnAgregarItem} alt=""
                                  onClick={() => addToCart(item)} // Agregar al hacer clic
                                />
                                <span id={`mensaje-${item.id}`} className='titulo-mini'></span>
                                </div>
                              {item.descuento >0 &&
                                <div className="descuento">
                                      <div>{item.descuento * 100} %</div>
                                      <img src={IconoBtnDescuentoItem} alt=""/>
                                </div>
                              }
                          </div>
                          <div className="imagen center">
                              <img src={imagePrefix + item.imagen} alt=""/>
                          </div>
                          <div className="informacion">
                              <div>{item.nombre}</div>
                              <div>{item.textoCorto}</div>
                              <div>S/. {item.precio}</div>
                          </div>
                        </div>

                    ))}


                </div>
                <div className="eventos">
                    <a href="carrito-compras.html">
                        <button  type="button" className="boton-principal">Ir al Carrito de Compras</button>
                    </a>
                </div>


            </div>
        </div>

    </>
  )
}

export default CatalogoProducto
