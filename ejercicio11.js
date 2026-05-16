const catalogo = [
  { nombre: 'Mouse', precio: 45000 },
  { nombre: 'Teclado', precio: 120000 },
  { nombre: 'Monitor', precio: 800000 }
];

const filtrarPorRango = (catalogo, min, max) =>
  catalogo
    .filter(producto =>
      producto.precio >= min &&
      producto.precio <= max
    )
    .sort((a, b) => a.precio - b.precio);

console.log(filtrarPorRango(catalogo, 40000, 200000));