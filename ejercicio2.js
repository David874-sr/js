const catalogo = [
  { id: 1, nombre: 'Silla', precio: 150000 },
  { id: 2, nombre: 'Mesa', precio: 350000 }];

  const nuevoCatalogo = catalogo.map(producto => ({producto, precioconiva: producto.precio * 1.19}));

  console.log(nuevoCatalogo);