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

Por ahora la encuesta está en **modo demo**: no guarda nada. Para que guarde en una planilla de Google,
hay que pegar la URL de la app web de Apps Script en `CONFIG.ENDPOINT`, cerca del principio del script
de `index.html`. El despliegue tiene que quedar con acceso "Cualquiera".
Antes de mandar los links, hacé un envío de prueba y mirá la planilla.

## Qué se cambia a mano

Todo está al principio del script: `CONFIG` (endpoint, WhatsApp, lista de invitados), `TEXTOS`,
`TITULARES` (el zócalo "ÚLTIMO MOMENTO") y `PREGUNTAS`.
