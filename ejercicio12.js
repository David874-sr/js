[12:57 p.m., 7/5/2026] Julián: 11
[12:57 p.m, 7/5/2026] Julián: const carrito = [
  { nombre: 'Pan', precio: 3000, cantidad: 2 },
  { nombre: 'Queso', precio: 8500, cantidad: 1 }
];

const factura = carrito.map(producto =>
  ${producto.nombre} x ${producto.cantidad} = ${producto.precio * producto.cantidad}
);

console.log(factura);