import { useState } from 'react'
import './App.css';

interface Producto {
  id: string;
  nombre: string;
  precio: number;
}

interface ItemCarrito extends Producto {
  cantidad: number;
}

// Productos disponibles
const productosDisponibles: Producto[] = [
  { id: '1', nombre: 'Martillo', precio: 25.50 },
  { id: '2', nombre: 'Destornillador', precio: 12.30 },
  { id: '3', nombre: 'Llave Inglesa', precio: 18.90 },
  { id: '4', nombre: 'Cinta Métrica', precio: 8.75 },
];

function App() {
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [pantalla, setPantalla] = useState<'productos' | 'carrito'>('productos');

  // Agregar al carrito
  const agregarAlCarrito = (producto: Producto) => {
    setCarrito(anterior => {
      const existe = anterior.find(item => item.id === producto.id);
      if (existe) {
        return anterior.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        return [...anterior, { ...producto, cantidad: 1 }];
      }
    });
  };

  // Cambiar cantidad
  const cambiarCantidad = (id: string, cambio: number) => {
    setCarrito(anterior => {
      return anterior
        .map(item => {
          if (item.id === id) {
            return { ...item, cantidad: item.cantidad + cambio };
          }
          return item;
        })
        .filter(item => item.cantidad > 0);
    });
  };

  // Eliminar un producto
  const eliminarProducto = (id: string) => {
    setCarrito(anterior => anterior.filter(item => item.id !== id));
  };

  const calcularTotal = () => {
    return carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">Ferretería Del Valle</h1>

      <nav className="navegacion">
        <button
          className={`boton-nav ${pantalla === 'productos' ? 'activo' : ''}`}
          onClick={() => setPantalla('productos')}
        >
          Productos
        </button>
        <button
          className={`boton-nav ${pantalla === 'carrito' ? 'activo' : ''}`}
          onClick={() => setPantalla('carrito')}
        >
          Carrito ({carrito.length})
        </button>
      </nav>

      {pantalla === 'productos' && (
        <div>
          <h2 className="titulo">Catálogo de Productos</h2>
          {productosDisponibles.map(producto => (
            <div key={producto.id} className="tarjeta">
              <p className="nombre">{producto.nombre}</p>
              <p className="precio">Precio: ${producto.precio.toFixed(2)}</p>
              <button
                className="boton"
                onClick={() => agregarAlCarrito(producto)}
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      )}

      {pantalla === 'carrito' && (
        <div>
          <h2 className="titulo">Mi Carrito</h2>
          {carrito.length === 0 ? (
            <p className="texto-vacio">Tu carrito está vacío</p>
          ) : (
            <>
              {carrito.map(item => (
                <div key={item.id} className="tarjeta">
                  <p className="nombre">{item.nombre}</p>
                  <p className="precio">Precio unitario: ${item.precio.toFixed(2)}</p>
                  <div className="fila">
                    <button
                      className="boton-cantidad"
                      onClick={() => cambiarCantidad(item.id, -1)}
                    >
                      -
                    </button>
                    <span className="cantidad">{item.cantidad}</span>
                    <button
                      className="boton-cantidad"
                      onClick={() => cambiarCantidad(item.id, 1)}
                    >
                      +
                    </button>
                    <button
                      className="boton-eliminar"
                      onClick={() => eliminarProducto(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                  <p className="subtotal">Subtotal: ${(item.precio * item.cantidad).toFixed(2)}</p>
                </div>
              ))}
              <p className="total">Total a pagar: ${calcularTotal().toFixed(2)}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;

