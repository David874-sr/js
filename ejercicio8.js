const catalogo = [
  { nombre: 'Mouse', precio: 45000 },
  { nombre: 'Teclado', precio: 120000 },
  { nombre: 'Monitor', precio: 800000 }
];

const productoCaro = catalogo.reduce((mayor, producto) => {
  return producto.precio > mayor.precio ? producto : mayor;
});

console.log(productoCaro);