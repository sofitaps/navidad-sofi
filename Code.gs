/**
 * Noche de Navidad · guarda las respuestas de la encuesta en esta planilla de Google.
 *
 * Cómo se usa (los pasos están también en el README):
 *  1. Abrí una planilla nueva de Google Sheets.
 *  2. Extensiones → Apps Script. Borrá lo que haya y pegá todo este archivo.
 *  3. Implementar → Nueva implementación → tipo "Aplicación web".
 *       - Ejecutar como: yo
 *       - Quién tiene acceso: cualquiera
 *  4. Autorizá los permisos que te pida Google.
 *  5. Copiá la URL que termina en /exec y mandásela a Claude (o pegala en CONFIG.ENDPOINT del index.html).
 *
 * Si después cambiás este código, hay que hacer Implementar → Administrar implementaciones →
 * editar → "Nueva versión"; si no, la URL sigue usando el código viejo.
 */

const HOJA = 'Respuestas';

// Las columnas son fijas: lo que mande la página que no esté en esta lista se ignora.
const COLUMNAS = [
  'nombre', 'asistencia', 'restricciones', 'competitividad', 'papelon', 'imbatible',
  'monto', 'simbolico', 'canciones', 'cancion_memoria', 'cancion_vetada',
  'remera', 'calzado', 'dulce', 'bebida', 'hobby', 'no_regalar', 'seguir',
  'sueno', 'animal', 'talento', 'superpoder', 'millon', 'recuerdo_navidad',
  'anecdota', 'programa_fav', 'ayuda_conducir'
];
const ENCABEZADO = ['fecha', 'link', 'envio_n', 'idioma'].concat(COLUMNAS);

function texto_(v) {
  if (v === null || v === undefined) return '';
  return String(v).slice(0, 2000);   // siempre como texto: así "$15.000" no se lee como número
}

function responder_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function hoja_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) hoja = libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.getRange(1, 1, 1, ENCABEZADO.length).setValues([ENCABEZADO]).setFontWeight('bold');
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const datos = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const meta = datos.meta || {}, resp = datos.answers || {};
    const fecha = Utilities.formatDate(new Date(), 'America/Argentina/Buenos_Aires', 'dd/MM/yyyy HH:mm');
    const fila = [fecha, texto_(meta.invitadx_link), texto_(meta.envio_n), texto_(meta.idioma)]
      .concat(COLUMNAS.map(k => texto_(resp[k])));
    const hoja = hoja_(), n = hoja.getLastRow() + 1;
    const rango = hoja.getRange(n, 1, 1, ENCABEZADO.length);
    rango.setNumberFormat('@');                  // formato "texto simple": nada se interpreta como fórmula
    rango.setValues([fila]);
    return responder_({ ok: true });
  } catch (err) {
    return responder_({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Sirve para comprobar que el despliegue anda: abrí la URL /exec en el navegador y tiene que decir ok.
function doGet() {
  return responder_({ ok: true, mensaje: 'La encuesta de Navidad está lista para recibir respuestas.' });
}
