const pedidoA = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }]; const pedidoB = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 0 }]

function validarperiodo(periodo) {
    return periodo.every(producto => producto.cantidad > 0);
}
console.log(validarperiodo(pedidoA));
console.log(validarperiodo(pedidoB))