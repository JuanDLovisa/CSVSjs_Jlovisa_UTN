import fs from 'fs';
import {funcionCentrar} from "./funcionCentrar.mjs"

const carpeta = "./csvs"


export class CSV {
  constructor(nombreArchivo) {
    const fecha = new Date()
    const anio = fecha.getFullYear()
    const mes = fecha.getMonth() + 1
    const dia = fecha.getDate()
    this.archivo = `./csvs/${dia}-${mes}-${anio} ${nombreArchivo}`;

    if (!fs.existsSync(carpeta)) {
      fs.mkdirSync(carpeta);
    }

    if (!fs.existsSync(this.archivo)) {
      fs.writeFileSync(this.archivo, 'ID,Producto,Stock,Precio\n', 'utf8');
    }
  }

leer() {
  const datos = fs.readFileSync(this.archivo, 'utf8');
  const lineas = datos.trim().split('\n');
  const encabezados = lineas[0].split(',');
  const filas = lineas.slice(1).map(linea => linea.split(','));

  const anchos = encabezados.map((_, colIndex) => {
    return Math.max(
      encabezados[colIndex].length,
      ...filas.map(f => f[colIndex].length)
    );
  });

  console.log('\nTabla de productos:\n');
  console.log(
    encabezados
      .map((txt, i) => funcionCentrar(txt, anchos[i]))
      .join(' | ')
  );
  console.log('-'.repeat(anchos.reduce((a, b) => a + b + 3, -3)));

  filas.forEach(fila => {
    console.log(
      fila
        .map((txt, i) => funcionCentrar(txt, anchos[i]))
        .join(' | ')
    );
  });
}

  agregar(producto) {
    const datos = fs.readFileSync(this.archivo, 'utf8');
    const lineas = datos.trim().split('\n').slice(1);
    const ids = lineas.map(l => l.split(',')[0]);
    if (ids.includes(producto.ID)) {
      console.log(`--> Error: El ID ${producto.ID} ya existe <--`);
      return;
    }

    const nuevaLinea = `${producto.ID},${producto.Producto},${producto.Stock},${producto.Precio}\n`;
    fs.appendFileSync(this.archivo, nuevaLinea, 'utf8');
    console.log('--> Producto agregado correctamente <--\n ');
  }

  borrar(id) {
    const datos = fs.readFileSync(this.archivo, 'utf8');
    const lineas = datos.trim().split('\n');
    const encabezados = lineas[0];
    const columna = lineas.slice(1);

    const filasFiltradas = columna.filter(linea => linea.split(',')[0] !== id);

    if (filasFiltradas.length === columna.length) {
      console.log(`--> No se encontró producto con ID ${id}<-- \n`);
      return;
    }

    const contenidoNuevo = [encabezados, ...filasFiltradas].join('\n') + '\n';
    fs.writeFileSync(this.archivo, contenidoNuevo, 'utf8');
    console.log(`--> Producto con ID ${id} borrado <--\n`);
  }

  static listarCSVs() {
    if (!fs.existsSync(carpeta)) {
      console.log('--> No existe la carpeta csvs <--');
      return;
    }
    const archivos = fs.readdirSync(carpeta).filter(f => f.endsWith('.csv'));
    if (archivos.length === 0) {
      console.log('--> No hay archivos CSV en la carpeta csvs <--');
      return;
    }
    console.log('--> Archivos CSV disponibles <--');
    archivos.forEach(archivo => console.log(`- ${archivo}`));
  }
}