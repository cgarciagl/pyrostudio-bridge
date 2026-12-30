# PyroStudio Bridge

[English](README.en.md)

Extensión de Chrome (Manifest V3) que envía a [PyroStudio](https://github.com/cgarciagl/PyroStudio) el SQL que selecciones en una página. La consulta se abre en una pestaña de PyroStudio, **sin ejecutarse**.

Está en español, inglés y portugués, según el idioma del navegador.

## Instalación

1. Clona el repositorio: `git clone https://github.com/cgarciagl/pyrostudio-bridge.git`
2. Abre `chrome://extensions` (en Edge, `edge://extensions`).
3. Activa el **Modo desarrollador**, pulsa **Cargar descomprimida** y elige la carpeta `pyrostudio-bridge`.
4. En PyroStudio 2.0 o posterior, activa **Configuración > Editor SQL > Recibir consultas del navegador**.

## Uso

Selecciona una consulta en cualquier página, haz clic derecho y elige **Enviar selección a PyroStudio**. Si PyroStudio está cerrado, se abre. Si no hay una conexión activa, la consulta espera a que te conectes.

Si algo falla, la extensión lo dice en una notificación.

## Cuándo no envía

- **PDF y marcos de otro sitio:** ahí Chrome solo entrega el texto sin saltos de línea. Un comentario `--` se llevaría lo que sigue, por ejemplo el `WHERE` de un `DELETE`, así que la extensión pide copiar la consulta a mano.
- **Páginas internas de Chrome (`chrome://`) y la Chrome Web Store:** Chrome no permite leerlas.
- **Consultas de más de 5 MB.**

## Cómo se conecta

Usa la [mensajería nativa de Chrome](https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging). Al activar la opción, PyroStudio se registra en los navegadores como `com.pyrostudio.bridge` y solo acepta a esta extensión: una página web no puede enviarle nada por su cuenta.

Mensaje y respuestas:

```json
{ "type": "query", "sql": "SELECT * FROM alumnos;" }
```

```json
{ "ok": true }
{ "ok": false, "error": "not_opened" }
```

`key` en `manifest.json` fija el identificador de la extensión (`hlbcnjiljnmlgdchmapjdnckejflabad`), que PyroStudio tiene en `EXTENSION_IDS` (`src-tauri/src/browser_link.rs`). En la Chrome Web Store el identificador es `edgcghimdkppfonkpfddgiellodfemle`, que también está en esa lista.

## Permisos

- `contextMenus`: agrega la opción del menú.
- `scripting` y `activeTab`: leen la selección de la pestaña activa, solo al elegir la opción.
- `nativeMessaging`: entrega la consulta a PyroStudio.
- `notifications`: avisa cuando no se pudo enviar.

[Política de privacidad](PRIVACY.md) · [Publicar en la Chrome Web Store](store/PUBLICAR.md)

## Licencia

[MIT](LICENSE)
