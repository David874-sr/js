const pagos = [
  { metodo: 'tarjeta', monto: 50000 },
  { metodo: 'efectivo', monto: 20000 },
  { metodo: 'tarjeta', monto: 75000 },
  { metodo: 'pse', monto: 100000 },
  { metodo: 'efectivo', monto: 15000 }
];

const totalPagos = pagos.reduce((acum, pago) => {
  return {
    ...acum,
    [pago.metodo]: (acum[pago.metodo] || 0) + pago.monto
  };
}, {});

console.log(totalPagos);