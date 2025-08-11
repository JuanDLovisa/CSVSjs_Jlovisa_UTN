import { CSV } from './models.mjs';
import { input } from './utils.mjs';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
    await sleep(500)
    CSV.listarCSVs();
    let nombreArchivo = await input('Ingrese el nombre del archivo CSV (ej: productos.csv): ');

  const csv = new CSV(nombreArchivo);

  while (true) {
    const opcion = await input(`--> Opciones <-- 
    1 --> leer
    2 --> agregar
    3 --> borrar 
    4 --> salir
    Seleccione un numero --> `);

    await sleep(500)

    switch(opcion){
        case "1": csv.leer();
                  await sleep(500);
                  await input("Presione enter para volver al menu..."); break;

        case "2": const ID = await input('ID: ');
                  const Producto = await input('Producto: ');
                  const Stock = await input('Stock: ');
                  const Precio = await input('Precio: ');

                  csv.agregar({ ID, Producto, Stock, Precio }); 
                  await sleep(500)
                  await input("Presione enter para volver al menu..."); break;

        case "3": const id = await input('ID del producto a borrar: ');
                  csv.borrar(id); 
                  await sleep(500);
                  await input("Presione enter para volver al menu..."); break;
        
        case "4": await sleep(500);
                  await input('Saliendo, presione Enter...'); 
                  process.exit();

        default: console.log("Opcion invalida.")
            
    }
  }
}

main();