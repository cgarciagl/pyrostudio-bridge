const MENU_QUERY = "pyrostudio-send-selection";
// PyroStudio se registra con este nombre al activar «Recibir consultas del navegador».
const HOST = "com.pyrostudio.bridge";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_QUERY,
      title: chrome.i18n.getMessage("menuSendSelection"),
      contexts: ["selection"],
    });
  });
});

// Se ejecuta en la página. Corre en su mundo (MAIN) para poder preguntarle a CodeMirror 5.
function selectedText() {
  let field = document.activeElement;
  while (field?.shadowRoot?.activeElement) field = field.shadowRoot.activeElement;

  // CodeMirror 5 (phpMyAdmin, Adminer…) escribe en un campo oculto que no siempre tiene
  // la selección completa.
  const editor = field?.closest?.(".CodeMirror")?.CodeMirror;
  if (editor) return editor.getSelection();

  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    // En algunos tipos de campo selectionStart es null y no se puede leer.
    const text = field.value.slice(field.selectionStart ?? 0, field.selectionEnd ?? 0);
    if (text) return text;
  }
  const root = field?.getRootNode();
  const inShadow = root instanceof ShadowRoot ? root.getSelection?.()?.toString() : "";
  return inShadow || (window.getSelection()?.toString() ?? "");
}

// Devuelve null si el texto original no se puede leer (PDF, marco de otro sitio…). No se
// recurre a info.selectionText: pierde los saltos de línea, y un comentario "--" se
// llevaría lo que sigue, por ejemplo el WHERE de un DELETE.
async function readSelection(tabId, frameId) {
  try {
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId, frameIds: [frameId] },
      world: "MAIN",
      func: selectedText,
    });
    return injection?.result || null;
  } catch {
    return null;
  }
}

// Las páginas usan espacios que se ven normales y el SQL no acepta.
function cleanSql(text) {
  return text
    .replace(/[\u200B\u2060\uFEFF]/g, "")
    .replace(/\r\n?|[\u2028\u2029]/g, "\n")
    .replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, " ")
    .trim();
}

function notify(messageKey) {
  chrome.notifications.create({
    type: "basic",
    iconUrl: chrome.runtime.getURL("icons/128.png"),
    title: chrome.i18n.getMessage("notSentTitle"),
    message: chrome.i18n.getMessage(messageKey),
  });
}

// Mensaje para el usuario según el código que responde PyroStudio.
const ANSWER_ERRORS = {
  too_large: "errorTooLarge",
  not_opened: "errorNotOpened",
};

async function sendToPyroStudio(sql) {
  let answer;
  try {
    answer = await chrome.runtime.sendNativeMessage(HOST, { type: "query", sql });
  } catch (error) {
    // PyroStudio no está instalado, no se ha activado la opción o se movió de carpeta.
    console.warn("PyroStudio Bridge:", error);
    return "errorNotLinked";
  }
  if (answer?.ok) return null;
  console.warn("PyroStudio Bridge:", answer);
  return ANSWER_ERRORS[answer?.error] ?? "errorUnexpected";
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_QUERY) return;
  const text = tab?.id === undefined ? null : await readSelection(tab.id, info.frameId ?? 0);
  if (text === null) {
    notify("errorUnreadable");
    return;
  }
  const sql = cleanSql(text);
  const problem = sql ? await sendToPyroStudio(sql) : "errorUnreadable";
  if (problem) notify(problem);
});
