const compras = [50000, 125000, 250000, 450000, 180000];

const puntos = compras.map(compra => {
  const factor = 1 + (compra > 200000);

  return (compra / 1000) * factor;
});

console.log(puntos);