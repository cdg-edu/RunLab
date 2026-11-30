# RunLab Strength

Aplicación local para gestionar rutinas de fuerza, registrar sesiones y consultar progresión. Requiere Node.js 20 o superior para Vite 6.

## Desarrollo

```sh
npm install
npm run dev
```

Para generar el paquete de producción: `npm run build`. Los datos se guardan en IndexedDB del navegador. La aplicación precarga sus recursos para funcionar sin conexión después de la primera carga. En Android se instala desde el menú del navegador («Instalar aplicación»); en iPhone/iPad, abre en Safari, toca Compartir y «Añadir a pantalla de inicio».

## Rutinas precargadas

Coloca archivos `.json` en `src/routines/` con el mismo formato que la exportación (`schemaVersion: 1`, `exercises` y `routines`). Al iniciar la aplicación, se eliminan las rutinas guardadas y se cargan únicamente las rutinas válidas de esta carpeta. Los ejercicios existentes se conservan y solo se añaden los ejercicios incluidos que falten. Usa IDs estables en estos archivos. El archivo `src/routines/ejemplo.json` muestra la estructura. Las rutinas creadas o importadas desde la interfaz se borrarán al volver a cargar la app.

## Formato de rutinas

Exporta una rutina desde Rutinas y usa el JSON como plantilla. El archivo contiene `schemaVersion: 1`, `routines` y `exercises`; cada rutina tiene nombre, descripción y una lista ordenada de ejercicios con `exerciseId`, `sets`, `reps`, `rest` y notas opcionales. Los identificadores de ejercicio deben existir en la biblioteca del dispositivo. Para crear rutinas externamente, exporta primero la biblioteca/rutinas de ejemplo y conserva los identificadores de ejercicio. La importación crea identificadores nuevos para las rutinas y nunca modifica el historial.

La copia completa («Copia completa») contiene `schemaVersion`, `exercises`, `routines` y `workouts`. Restaurarla mezcla los registros por ID con los que ya existen.

## Progresión

El peso de referencia se deriva del último entrenamiento completado con éxito, por ejercicio y lado. Una ejecución tiene éxito cuando todos los sets prescritos están marcados y cada uno cumple las repeticiones objetivo mínimas y tiene peso registrado. Los intentos fallidos permanecen en el historial y no cambian la referencia. Los registros del entrenamiento guardan una instantánea de la rutina, así que editarla no altera sesiones previas.

Los datos solo existen en este navegador. Exporta una copia completa antes de borrar los datos del navegador o cambiar de dispositivo.
