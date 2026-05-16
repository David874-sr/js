const clientes = [
  { nombre: 'Ana', correo: 'ana@mail.com' },
  { nombre: 'Luis', correo: 'luis@mail.com' }
];

const buscarCliente = (clientes, correo) =>
  clientes.find(cliente => cliente.correo === correo) ||
  'Cliente no encontrado';

console.log(buscarCliente(clientes, 'ana@mail.com'));
console.log(buscarCliente(clientes, 'juan@mail.com'));