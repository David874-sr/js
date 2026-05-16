const pedidos = [
  { idPedido: 10, productos: [{ nombre: 'A' }, { nombre: 'B' }] },
  { idPedido: 11, productos: [{ nombre: 'C' }] }
];

const productos = pedidos.flatMap(pedido => pedido.productos);

console.log(productos);