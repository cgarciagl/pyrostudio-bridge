# PyroStudio Bridge

Extensión de Chrome (Manifest V3) que envía consultas SQL y enlaces de datos (CSV/JSON) a [PyroStudio](https://github.com/cgarciagl/PyroStudio) desde el menú contextual.

> **Requisito:** el sistema debe tener registrado el protocolo `pyrostudio://`. PyroStudio todavía no lo registra; hasta que lo haga, la extensión genera la URI pero no se abrirá ninguna aplicación.

## Instalación

1. Clona el repositorio: `git clone https://github.com/cgarciagl/pyrostudio-bridge.git`
2. Abre `chrome://extensions`.
3. Activa el **Modo desarrollador**.
4. Pulsa **Cargar descomprimida** y elige la carpeta `pyrostudio-bridge`.

## Uso

- **Enviar selección a PyroStudio:** selecciona una consulta SQL en cualquier página y haz clic derecho.
- **Abrir enlace de datos en PyroStudio:** haz clic derecho sobre un enlace a un archivo CSV o JSON.

Chrome puede pedir confirmación antes de abrir la aplicación.

## Formato de la URI

```
pyrostudio://import?type=<tipo>&payload=<contenido>
```

| `type`  | `payload`                                     |
| ------- | --------------------------------------------- |
| `query` | Texto SQL seleccionado                        |
| `url`   | URL `http` o `https` del recurso (CSV o JSON) |

`payload` va codificado con `encodeURIComponent`. Ejemplos:

```
pyrostudio://import?type=query&payload=SELECT%20*%20FROM%20alumnos%3B
pyrostudio://import?type=url&payload=https%3A%2F%2Fejemplo.com%2Fdatos.csv
```

## Seguridad para quien reciba la URI

Cualquier página web puede abrir un enlace `pyrostudio://`, no solo esta extensión. La aplicación debe tratar `payload` como contenido no confiable: mostrar la consulta en el editor **sin ejecutarla** y pedir confirmación antes de descargar una URL.

## Limitaciones

- No funciona en páginas internas de Chrome (`chrome://`) ni en la Chrome Web Store.
- El sistema operativo limita la longitud de las URI, por lo que una consulta muy larga puede no llegar.
- La extensión no comprueba que el enlace sea realmente CSV o JSON.

## Permisos

- `contextMenus`: agrega las dos opciones del menú.
- `scripting` y `activeTab`: leen la selección y abren la URI en la pestaña activa, solo al hacer clic en una opción.
