const inventario = [
 { nombre: 'Pan', stock: 12 },
 { nombre: 'Café', stock: 0 },
 { nombre: 'Azúcar', stock: 5 }
];
function alertaStock(productos) {
    return productos.some(producto => producto.stock === 0);
}
console.log(alertaStock(inventario));