# Noche de Navidad · encuesta

Encuesta para las y los invitados de la Nochebuena del 24 de diciembre, con Santa Sofi de conductora.
Es un solo archivo, `index.html`, pensado para el celular.

## Cómo se ve en internet

1. En GitHub: Settings → Pages → "Deploy from a branch" → rama `main`, carpeta `/ (root)`.
2. A los pocos minutos queda en `https://sofitaps.github.io/navidad-sofi/`.

## Links personalizados

- `?n=Nombre` saluda a esa persona y le completa el nombre. Ejemplo: `.../navidad-sofi/?n=Tita`
- `?links` abre el panel de la producción para armar los links de todos.

## Dónde llegan las respuestas

La encuesta ya apunta a la planilla (`CONFIG.ENDPOINT`). Si ese valor se vacía, vuelve al **modo demo** y no guarda nada.
Para armarlo de cero o con otra planilla:

1. Abrí una planilla nueva de [Google Sheets](https://sheets.new).
2. Extensiones → Apps Script. Borrá lo que haya, pegá todo el contenido de `Code.gs` y guardá.
3. Implementar → Nueva implementación → tipo "Aplicación web", con "Ejecutar como: yo" y "Quién tiene acceso: cualquiera". Autorizá los permisos.
4. Copiá la URL que termina en `/exec`. Si la abrís en el navegador tiene que decir `"ok":true`.
5. Pegala en `CONFIG.ENDPOINT`, cerca del principio del script de `index.html`, y subí el cambio.
6. Hacé un envío de prueba y mirá que aparezca una fila nueva en la hoja "Respuestas".

Si más adelante cambiás `Code.gs`, hay que hacer Implementar → Administrar implementaciones → editar → "Nueva versión".

## Qué se cambia a mano

Todo está al principio del script: `CONFIG` (endpoint, WhatsApp, lista de invitados), `TEXTOS`,
`TITULARES` (el zócalo "ÚLTIMO MOMENTO") y `PREGUNTAS`.
