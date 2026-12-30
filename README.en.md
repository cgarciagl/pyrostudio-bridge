# PyroStudio Bridge

[Español](README.md)

Chrome extension (Manifest V3) that sends the SQL you select on a page to [PyroStudio](https://github.com/cgarciagl/PyroStudio). The query opens in a PyroStudio tab, **without running**.

It is available in Spanish, English and Portuguese, following the browser's language.

## Installation

1. Clone the repository: `git clone https://github.com/cgarciagl/pyrostudio-bridge.git`
2. Open `chrome://extensions` (`edge://extensions` in Edge).
3. Turn on **Developer mode**, press **Load unpacked** and choose the `pyrostudio-bridge` folder.
4. In PyroStudio 2.0 or later, turn on **Settings > SQL editor > Receive queries from the browser**.

## Use

Select a query on any page, right-click it and choose **Send selection to PyroStudio**. PyroStudio starts if it is closed. Without an active connection, the query waits until you connect.

If something fails, the extension says so in a notification.

## When it does not send

- **PDFs and frames from another site:** there Chrome only hands over the text without line breaks. A `--` comment would swallow what follows, such as the `WHERE` of a `DELETE`, so the extension asks you to copy the query yourself.
- **Chrome's own pages (`chrome://`) and the Chrome Web Store:** Chrome does not allow reading them.
- **Queries over 5 MB.**

## How it connects

It uses [Chrome native messaging](https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging). Turning the setting on registers PyroStudio with the browsers as `com.pyrostudio.bridge`, and it only accepts this extension: a web page cannot send it anything on its own.

Message and answers:

```json
{ "type": "query", "sql": "SELECT * FROM students;" }
```

```json
{ "ok": true }
{ "ok": false, "error": "not_opened" }
```

`key` in `manifest.json` fixes the extension's ID (`hlbcnjiljnmlgdchmapjdnckejflabad`), which PyroStudio keeps in `EXTENSION_IDS` (`src-tauri/src/browser_link.rs`). In the Chrome Web Store the ID is `edgcghimdkppfonkpfddgiellodfemle`, which is also in that list.

## Permissions

- `contextMenus`: adds the menu option.
- `scripting` and `activeTab`: read the selection of the active tab, only when you choose the option.
- `nativeMessaging`: hands the query to PyroStudio.
- `notifications`: tells you when it could not be sent.

[Privacy policy](PRIVACY.md)

## License

[MIT](LICENSE)
