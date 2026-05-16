const ventas = [450000, 620000, 300000, 510000, 790000, 680000, 400000];
const suma = ventas. reduce((acumulador , valor) => acumulador + valor, 0);
const promedio = Math.round(suma/ventas . length);

console.log(promedio);