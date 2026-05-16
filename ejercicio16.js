const vendedores = [
    { nombre: 'camila', precio: 4500000},
    { nombre: 'Andres', precio: 2800000},
    { nombre: 'sofia', precio: 6200000 }
]; 

const conComicion = vendedores.map(vendedor => ({ vendedor, comicion: vendedor.totalventidos * 0.08 }));

const totalcomiciones = conComicion.reduce((acumulador, vendedor) => (acumulador + vendedor.comicion, 0));

console.log(conComicion);
console.log(totalcomiciones);