# Publicar en la Chrome Web Store

Los textos de la tienda están listos para copiar. Las imágenes están en `store/images/`.

## Orden

La tienda asigna a la extensión un ID propio, y PyroStudio solo acepta los ID de su lista. Por eso va en este orden:

1. **Ahora: subir el borrador.** Entra al [panel de desarrollador](https://chrome.google.com/webstore/devconsole), registra la cuenta (pago único) y pulsa **Add new item**. Sube el `.zip` que crea `python scripts/pack.py` en `dist/`. **No lo envíes a revisión todavía.**
2. **Copiar el ID** del borrador (32 letras; también está en la dirección de la página) y, en la pestaña **Package**, la clave de **View public key**.
3. **Antes de lanzar PyroStudio 2.0:** agregar ese ID a `EXTENSION_IDS` (`src-tauri/src/browser_link.rs`). Con la clave pública en `key` del `manifest.json`, la copia de desarrollo queda con el mismo ID que la tienda.
4. **Publicar PyroStudio 2.0.** Sin él, quien revise la extensión no puede probarla.
5. **Enviar a revisión.** Si quieres elegir el día, desmarca la publicación automática: hay 30 días para publicarla después de aprobada.

Para cada versión nueva: subir `version` en `manifest.json`, correr `python scripts/pack.py` y subir el `.zip`.

## Store listing

- **Category:** Developer Tools
- **Language:** English (los otros idiomas se agregan en la misma pestaña)
- **Store icon:** `images/icon-128.png`
- **Screenshots:** las cuatro de `images/en`, `images/es` y `images/pt-BR`, cada una en su idioma
- **Small promo tile:** `images/promo-small.png` · **Marquee:** `images/promo-marquee.png`
- **Homepage URL:** https://github.com/cgarciagl/pyrostudio-bridge
- **Support URL:** https://github.com/cgarciagl/pyrostudio-bridge/issues

El nombre y la descripción corta salen del paquete.

### Description: English

```
Send the SQL you select on any page to PyroStudio, the free and open source database client for your desktop.

Select a query, right-click it and choose "Send selection to PyroStudio". It opens in a new query tab with its line breaks and comments intact. PyroStudio starts if it is closed.

• Nothing runs on its own: you review the query and decide when to run it.
• The text goes straight to the application on your computer. The extension sends nothing over the Internet and stores nothing.
• When a page does not let the text be read faithfully, such as a PDF, the extension tells you instead of sending a query that could mean something else.
• In English, Spanish and Portuguese, following your browser.

Requires PyroStudio 2.0 or later, for Windows, macOS or Linux:
https://github.com/cgarciagl/PyroStudio/releases

To start, turn on Settings > SQL editor > Receive queries from the browser in PyroStudio.

PyroStudio works with MariaDB, MySQL, PostgreSQL, SQL Server, Oracle, Firebird, SQLite and DuckDB.
```

### Description: Spanish

```
Envía a PyroStudio, el cliente de bases de datos libre y gratuito para tu computadora, el SQL que selecciones en cualquier página.

Selecciona una consulta, haz clic derecho y elige «Enviar selección a PyroStudio». Se abre en una pestaña nueva con sus saltos de línea y comentarios intactos. Si PyroStudio está cerrado, se abre.

• Nada se ejecuta solo: revisas la consulta y decides cuándo ejecutarla.
• El texto va directo a la aplicación de tu computadora. La extensión no envía nada por Internet ni guarda nada.
• Si una página no permite leer el texto con fidelidad, como un PDF, la extensión te avisa en lugar de enviar una consulta que podría significar otra cosa.
• En español, inglés y portugués, según tu navegador.

Necesita PyroStudio 2.0 o posterior, para Windows, macOS o Linux:
https://github.com/cgarciagl/PyroStudio/releases

Para empezar, activa en PyroStudio Configuración > Editor SQL > Recibir consultas del navegador.

PyroStudio funciona con MariaDB, MySQL, PostgreSQL, SQL Server, Oracle, Firebird, SQLite y DuckDB.
```

### Description: Portuguese (Brazil)

```
Envie ao PyroStudio, o cliente de bancos de dados livre e gratuito para o seu computador, o SQL que você selecionar em qualquer página.

Selecione uma consulta, clique com o botão direito e escolha "Enviar seleção ao PyroStudio". Ela abre em uma nova aba com as quebras de linha e os comentários intactos. Se o PyroStudio estiver fechado, ele é aberto.

• Nada é executado sozinho: você revisa a consulta e decide quando executá-la.
• O texto vai direto para o aplicativo no seu computador. A extensão não envia nada pela Internet nem guarda nada.
• Quando uma página não permite ler o texto com fidelidade, como um PDF, a extensão avisa em vez de enviar uma consulta que poderia significar outra coisa.
• Em português, espanhol e inglês, conforme o navegador.

Requer o PyroStudio 2.0 ou posterior, para Windows, macOS ou Linux:
https://github.com/cgarciagl/PyroStudio/releases

Para começar, ative no PyroStudio Configurações > Editor SQL > Receber consultas do navegador.

O PyroStudio funciona com MariaDB, MySQL, PostgreSQL, SQL Server, Oracle, Firebird, SQLite e DuckDB.
```

## Privacy

- **Single purpose:**

```
Send the SQL text the user selects on a web page to the PyroStudio desktop application installed on the same computer.
```

- **contextMenus:**

```
Adds the "Send selection to PyroStudio" option to the menu shown over selected text.
```

- **activeTab:**

```
Gives access to the current tab only when the user chooses the menu option, so the selected text can be read. No access to other tabs or pages.
```

- **scripting:**

```
Reads the selected text in the active tab when the user chooses the menu option. The text Chrome gives to the menu loses its line breaks, which changes the meaning of SQL comments, so it has to be read from the page. The page is not modified.
```

- **nativeMessaging:**

```
Hands the selected text to PyroStudio, the desktop application installed by the user, which opens it in a query tab. It is the only application contacted.
```

- **notifications:**

```
Tells the user when the query could not be sent and what to do about it.
```

- **Remote code:** No, I am not using remote code.
- **Data usage:** marca solo **Website content**. La extensión lee el texto seleccionado y lo entrega a la aplicación local; declararlo es lo prudente aunque no salga de la computadora. Marca también las tres certificaciones.
- **Privacy policy:** https://github.com/cgarciagl/pyrostudio-bridge/blob/main/PRIVACY.md

## Distribution

Free, Public, todas las regiones.

## Test instructions

```
1. Install PyroStudio 2.0 or later: https://github.com/cgarciagl/PyroStudio/releases
2. Open it, choose "Try demo" (a local sample database; no account needed) and turn on Settings > SQL editor > Receive queries from the browser.
3. In Chrome, select any SQL text on a page, right-click it and choose "Send selection to PyroStudio".
4. PyroStudio comes to the front with the text in a new query tab. It is not run.

Without PyroStudio, the extension shows a notification explaining how to connect it.
```
