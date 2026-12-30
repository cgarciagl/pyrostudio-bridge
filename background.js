const MENU_QUERY = "pyrostudio-send-selection";
const MENU_URL = "pyrostudio-open-link";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_QUERY,
      title: "Enviar selección a PyroStudio",
      contexts: ["selection"],
    });
    chrome.contextMenus.create({
      id: MENU_URL,
      title: "Abrir enlace de datos en PyroStudio",
      contexts: ["link"],
    });
  });
});

function buildImportUri(type, payload) {
  return `pyrostudio://import?type=${encodeURIComponent(type)}&payload=${encodeURIComponent(payload)}`;
}

// info.selectionText puede perder los saltos de línea, y en SQL eso cambia el
// significado de los comentarios "--". Se lee la selección original del frame.
async function readSelection(tabId, info) {
  try {
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId, frameIds: [info.frameId ?? 0] },
      func: () => {
        const field = document.activeElement;
        if (field instanceof HTMLTextAreaElement) {
          const text = field.value.slice(field.selectionStart, field.selectionEnd);
          if (text) return text;
        }
        return window.getSelection()?.toString() ?? "";
      },
    });
    if (injection?.result) return injection.result;
  } catch {
    // Frame no accesible (por ejemplo, un iframe de otro origen).
  }
  return info.selectionText ?? "";
}

async function openInPyroStudio(tabId, targetUri) {
  await chrome.scripting.executeScript({
    target: { tabId },
    func: (uri) => {
      window.open(uri, "_self");
    },
    args: [targetUri],
  });
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (tab?.id === undefined) return;

  try {
    if (info.menuItemId === MENU_QUERY) {
      const sql = (await readSelection(tab.id, info)).trim();
      if (sql) await openInPyroStudio(tab.id, buildImportUri("query", sql));
    } else if (info.menuItemId === MENU_URL && /^https?:/i.test(info.linkUrl ?? "")) {
      await openInPyroStudio(tab.id, buildImportUri("url", info.linkUrl));
    }
  } catch (error) {
    // Chrome no permite inyectar scripts en chrome://, la Web Store, etc.
    console.warn("PyroStudio Bridge: no se pudo abrir el enlace.", error);
  }
});
