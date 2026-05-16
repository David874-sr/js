const clientes = [ { nombre: 'Ana', totalCompras: 1500000 },
     { nombre: 'Luis', totalCompras: 800000 }, { nombre: 'Marta', totalCompras: 2300000 } ]; 

     const saludisVip = clientess
      .filter(clientes.totalCompras > 1000000)
      .map(clientes => 'Hola ${clientes.nombre}, gracias por ser cliente VIPo')


      console.log(saludisVIP);