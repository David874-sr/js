const carrito = [
  { nombre: 'Vaso', precio: 2000, cantidad: 10 },
  { nombre: 'Plato', precio: 5000, cantidad: 3 }
];
const total= carrito.reduce((acumulador , producto) => {
    let subtotal = producto.precio * producto.cantidad;
    let descuento = subtotal * 0.15 * (producto.cantidad > 5 );
    return acumulador +(subtotal - descuento);
})
console.log(total);