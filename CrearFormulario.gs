/**
 * Noche de Navidad · crea un formulario de Google con las mismas preguntas de la encuesta web.
 * Sirve de plan B para quien no pueda abrir la página.
 *
 * Cómo se usa:
 *  1. Con la planilla abierta: Extensiones → Apps Script.
 *  2. A la izquierda, al lado de "Archivos", tocá el + → Secuencia de comandos y llamala "CrearFormulario".
 *     Pegá todo este archivo.
 *  3. Arriba elegí la función "crearFormulario" y tocá Ejecutar. Aceptá los permisos que pida Google.
 *  4. Cuando termine, mirá la pestaña nueva "Formulario" de la planilla: ahí quedan el link para
 *     compartir y el link para editarlo. Las respuestas del formulario caen en otra pestaña de la misma planilla.
 *
 * No hace falta volver a implementar la aplicación web: el envío de la encuesta sigue igual.
 * Si lo ejecutás dos veces se crea un segundo formulario; con uno alcanza.
 */

const FORM_TITULO = 'Noche de Navidad · encuesta';
const FORM_DESCRIPCION = 'Contestá en unos 5 minutos para armar la noche. Las preguntas con asterisco (*) son obligatorias.';
const FORM_CONFIRMACION = '¡Recibido! Gracias, ya tenemos todo para armar la noche.';

const SEGMENTOS = {"ficha": "Segmento 1 · El elenco", "bote": "Segmento 2 · Votación del precio", "playlist": "Segmento 3 · Radio Polo Norte FM", "regalo": "Segmento 4 · Taller de regalos", "expediente": "Segmento 5 · Carta a Papá Noel"};

const PREGUNTAS_FORM = [
  { sec: "ficha", tipo: "texto", titulo: "¿Cómo te llamás?", ayuda: "Tu nombre o apodo.", req: true, opc: null, otro: false, et: null },
  { sec: "ficha", tipo: "opcion", titulo: "¿Venís el 24, el 25 o los dos?", ayuda: "", req: true, opc: ["El 24 a la noche", "El 25", "Los dos, no me pierdo nada", "Todavía no sé, dame tiempo", "No llego, pero los quiero igual"], otro: false, et: null },
  { sec: "ficha", tipo: "texto", titulo: "¿Hay algo que no puedas comer o tomar?", ayuda: "Alergias, celiaquía, diabetes, lo que sea. Si no hay nada, escribí “nada”.", req: false, opc: null, otro: false, et: null },
  { sec: "ficha", tipo: "escala", titulo: "¿Cuánto te gusta ganar?", ayuda: "", req: false, opc: null, otro: false, et: ["Vengo a participar y a comer", "Vengo a ganar o a romper todo"] },
  { sec: "ficha", tipo: "escala", titulo: "¿Cuánto aguante tenés para el papelón?", ayuda: "", req: false, opc: null, otro: false, et: ["Prefiero mirar desde el sillón", "Sacame a bailar sin avisar"] },
  { sec: "ficha", tipo: "casillas", titulo: "¿En qué sos imbatible?", ayuda: "Podés marcar varias.", req: false, opc: ["Trivia", "Palabras", "Música", "Mímica", "Tele y cine", "Solo carisma"], otro: true, et: null },
  { sec: "bote", tipo: "opcion", titulo: "Votemos el precio: ¿cuánto te parece bien?", ayuda: "Gana el monto más votado. Después te aviso cuál quedó.", req: true, opc: ["$15.000", "$25.000", "$35.000", "$45.000", "$55.000", "Lo que decida el grupo"], otro: true, et: null },
  { sec: "bote", tipo: "casillas", titulo: "¿Querés sumar algo simbólico?", ayuda: "Aparte del precio. Se agradece hasta el cariño.", req: false, opc: ["Una bebida", "Algo dulce", "Algo para picar", "Un adorno", "Un premio sorpresa", "Mi talento"], otro: true, et: null },
  { sec: "playlist", tipo: "parrafo", titulo: "Armá tu lista de canciones para esta noche", ayuda: "Una por línea: título y artista. Sumá de 1 a 5.", req: true, opc: null, otro: false, et: null },
  { sec: "playlist", tipo: "texto", titulo: "Tu canción de memoria", ayuda: "La que cantás entera. Título y artista.", req: false, opc: null, otro: false, et: null },
  { sec: "playlist", tipo: "texto", titulo: "Tu canción VETADA", ayuda: "La que te manda a la cocina. Título y artista (opcional).", req: false, opc: null, otro: false, et: null },
  { sec: "regalo", tipo: "opcion", titulo: "Talle de remera", ayuda: "Solo lo ve Santa Sofi, para armar tu regalo.", req: false, opc: ["XS", "S", "M", "L", "XL", "XXL", "No quiero ropa"], otro: false, et: null },
  { sec: "regalo", tipo: "lista", titulo: "Número de calzado", ayuda: "", req: false, opc: ["34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47"], otro: false, et: null },
  { sec: "regalo", tipo: "opcion", titulo: "Dulce favorito", ayuda: "Elegí uno (o escribí el tuyo).", req: false, opc: ["Turrón duro", "Turrón blando", "Mantecol", "Garrapiñadas", "Pan dulce", "Alfajores", "Budín"], otro: true, et: null },
  { sec: "regalo", tipo: "opcion", titulo: "Bebida favorita", ayuda: "", req: false, opc: ["Vino", "Fernet", "Espumante o sidra", "Cerveza", "Gaseosa", "Sin alcohol"], otro: true, et: null },
  { sec: "regalo", tipo: "texto", titulo: "Algo que te guste hacer o coleccionar", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "regalo", tipo: "texto", titulo: "Algo que NO querés que te regalen", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "parrafo", titulo: "Mi mayor sueño es…", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "texto", titulo: "Si pudieras ser un animal, ¿cuál serías y por qué?", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "texto", titulo: "Mi talento oculto es…", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "opcion", titulo: "El superpoder que te pido este año es…", ayuda: "", req: false, opc: ["Volar", "Hacerme invisible", "Parar el tiempo", "Leer mentes", "Teletransporte", "Un día de 30 horas"], otro: true, et: null },
  { sec: "expediente", tipo: "parrafo", titulo: "Si me ganara la lotería…", ayuda: "Repartí 10 billetes entre: Viajar, Comer rico, Fiesta, Regalos, Ahorrar, Cosas secretas, Otro. Por ejemplo: Viajar 4, Fiesta 3, Regalos 3.", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "parrafo", titulo: "Mi primer recuerdo de una Navidad es…", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "parrafo", titulo: "Te confieso una anécdota vergonzosa…", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "texto", titulo: "Mi programa o película favorita de siempre es…", ayuda: "", req: false, opc: null, otro: false, et: null },
  { sec: "expediente", tipo: "opcion", titulo: "P.D.: ¿me ayudás a conducir un bloque?", ayuda: "", req: false, opc: ["Sí, ya mismo", "Depende del bloque", "No, prefiero jugar"], otro: false, et: null }
];

function crearFormulario() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const form = FormApp.create(FORM_TITULO);
  form.setDescription(FORM_DESCRIPCION);
  form.setConfirmationMessage(FORM_CONFIRMACION);
  form.setShowLinkToRespondAgain(false);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);

  let segmento = null;
  PREGUNTAS_FORM.forEach(function (q) {
    if (segmento !== null && q.sec !== segmento) {
      const salto = form.addPageBreakItem().setTitle(SEGMENTOS[q.sec]);
      if (q.sec === 'expediente') salto.setHelpText('Esta parte es opcional: si no querés escribir, mandá el formulario así.');
    }
    segmento = q.sec;
    agregarPregunta_(form, q);
  });

  if (libro) form.setDestination(FormApp.DestinationType.SPREADSHEET, libro.getId());

  // Los links quedan anotados en una pestaña de la planilla para no depender del registro de ejecución.
  if (libro) {
    let hoja = libro.getSheetByName('Formulario');
    if (!hoja) hoja = libro.insertSheet('Formulario');
    hoja.getRange(1, 1, 2, 2).setValues([
      ['Link para compartir', form.getPublishedUrl()],
      ['Link para editar', form.getEditUrl()]
    ]);
    hoja.getRange(1, 1, 2, 1).setFontWeight('bold');
    hoja.autoResizeColumns(1, 2);
  }
  Logger.log('Para compartir: ' + form.getPublishedUrl());
  Logger.log('Para editar: ' + form.getEditUrl());
  return form.getPublishedUrl();
}

function agregarPregunta_(form, q) {
  let item;
  if (q.tipo === 'texto') {
    item = form.addTextItem();
  } else if (q.tipo === 'parrafo') {
    item = form.addParagraphTextItem();
  } else if (q.tipo === 'escala') {
    item = form.addScaleItem().setBounds(1, 5).setLabels(q.et[0], q.et[1]);
  } else if (q.tipo === 'casillas') {
    item = form.addCheckboxItem().setChoiceValues(q.opc);
    if (q.otro) item.showOtherOption(true);
  } else if (q.tipo === 'opcion') {
    item = form.addMultipleChoiceItem().setChoiceValues(q.opc);
    if (q.otro) item.showOtherOption(true);
  } else if (q.tipo === 'lista') {
    item = form.addListItem().setChoiceValues(q.opc);
  } else {
    return;
  }
  item.setTitle(q.titulo);
  if (q.ayuda) item.setHelpText(q.ayuda);
  item.setRequired(!!q.req);
}
