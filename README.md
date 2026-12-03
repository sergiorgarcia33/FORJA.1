# FORJA — instalación

App de entrenamiento para cualquier usuario: asistente inicial, biblioteca de ejercicios por grupo muscular, importación de rutinas desde PDF o texto, tonos de frases, registro por serie, hábitos, calendario, progreso y tarjeta para redes. Funciona sin internet y sin cuentas.

## Publicar (igual que PROJECT 75, en un repositorio aparte)
1. En GitHub crea un repositorio nuevo, por ejemplo `FORJA`. No uses el de PROJECT-75.
2. Add file → Upload files → sube **todos los archivos** del zip (22) → Commit changes.
3. Settings → Pages → Branch `main`, `/ (root)` → Save.
4. Abre `https://TU-USUARIO.github.io/FORJA/` en Safari y espera unos segundos.
5. Compartir → Agregar a pantalla de inicio.

FORJA y PROJECT 75 guardan sus datos por separado: puedes tener las dos instaladas.

## Primer uso
El asistente pide: nombre, unidad, fecha de inicio, peso (opcional), si vienes de una pausa, tono de frases, rutina (ejemplo, PDF/texto o desde cero), días, ejercicios, descansos y hábitos.

## Importar desde PDF o texto
- Funciona con PDFs con texto seleccionable (exportados de Word, Excel, Google Docs o apps). Fotos y escaneos no se pueden leer sin internet: copia el texto y pégalo.
- Formato que mejor reconoce: un día por bloque y un ejercicio por línea.
  ```
  Lunes - Pecho y tríceps
  Press banca 4x8-10 descanso 120s
  Aperturas en polea 3x12 60s
  ```
  También entiende tablas (Ejercicio · Series · Repeticiones · Descanso), "3 series de 10-12", "90 s", "2 min".
- Lo que no reconoce se agrega como ejercicio personalizado y te pide su grupo muscular. Siempre revisas antes de guardar.

## Limitaciones
- Sin servidor ni IA: el lector usa reglas y coincidencias con la biblioteca (unas 120 variantes y alias), no "entiende" cualquier formato.
- Los datos viven en el dispositivo; no se sincronizan entre teléfono y computadora (usa Exportar/Restaurar respaldo).
- En iPhone: sin notificaciones ni vibración; sonido solo con la app abierta; borrar el ícono borra los datos.

## Archivos
index.html, styles.css, data.js, db.js, logic.js, charts.js, share.js, tones.js, mobility.js, notify.js, import.js, ob.js, app.js, sw.js, manifest.webmanifest, 3 íconos, pdf.min.mjs y pdf.worker.min.mjs (pdf.js de Mozilla, licencia Apache 2.0; ver LICENCIAS.txt).
