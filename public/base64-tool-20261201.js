/**
 * Local-only Base64 encode/decode for /tools/base64-encode-decode/.
 */
(() => {
  const mount = document.getElementById("base64-tool-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Processed in your browser. Text is not uploaded to GetOpenInbox.",
      placeholder: "Paste text or Base64…",
      encode: "Encode",
      decode: "Decode",
      clear: "Clear",
      sample: "Load sample",
      copyOut: "Copy output",
      empty: "Enter text, then Encode or Decode.",
      decoded: "Decoded as UTF-8 text.",
      encoded: "Encoded as Base64 (UTF-8 bytes).",
      invalid: "Could not decode as Base64.",
      copied: "Copied.",
      copyFail: "Could not copy.",
    },
    ja: {
      privacy: "ブラウザー内で処理します。入力は GetOpenInbox にアップロードされません。",
      placeholder: "テキストまたは Base64 を貼り付け…",
      encode: "エンコード",
      decode: "デコード",
      clear: "クリア",
      sample: "サンプル",
      copyOut: "結果をコピー",
      empty: "入力してからエンコードまたはデコードを選んでください。",
      decoded: "UTF-8 テキストとしてデコードしました。",
      encoded: "UTF-8 バイトを Base64 にエンコードしました。",
      invalid: "Base64 としてデコードできません。",
      copied: "コピーしました。",
      copyFail: "コピーできませんでした。",
    },
    zh: {
      privacy: "在浏览器本地处理。输入不会上传到 GetOpenInbox。",
      placeholder: "粘贴文本或 Base64…",
      encode: "编码",
      decode: "解码",
      clear: "清空",
      sample: "加载示例",
      copyOut: "复制结果",
      empty: "输入内容后选择编码或解码。",
      decoded: "已按 UTF-8 文本解码。",
      encoded: "已按 UTF-8 字节编码为 Base64。",
      invalid: "无法按 Base64 解码。",
      copied: "已复制。",
      copyFail: "无法复制。",
    },
  }[locale];

  const t = (key) => copy[key] ?? key;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function bytesToBase64(bytes) {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }

  function base64ToBytes(value) {
    const cleaned = String(value).replace(/\s+/g, "");
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  mount.className = "header-analyzer";
  const privacy = el("p", "ha-privacy", t("privacy"));
  const input = el("textarea", "ha-input");
  input.spellcheck = false;
  input.placeholder = t("placeholder");
  const actions = el("div", "ha-actions");
  const encodeBtn = el("button", "ha-primary", t("encode"));
  encodeBtn.type = "button";
  const decodeBtn = el("button", "ha-secondary", t("decode"));
  decodeBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  const sampleBtn = el("button", "ha-secondary", t("sample"));
  sampleBtn.type = "button";
  const copyBtn = el("button", "ha-secondary", t("copyOut"));
  copyBtn.type = "button";
  actions.append(encodeBtn, decodeBtn, clearBtn, sampleBtn, copyBtn);
  const status = el("p", "ha-empty", t("empty"));
  const output = el("pre", "ha-auth-raw", "");
  mount.replaceChildren(privacy, input, actions, status, output);

  function setStatus(message, ok) {
    status.textContent = message;
    status.className = ok ? "ha-hint" : "ha-empty";
  }

  encodeBtn.addEventListener("click", () => {
    const bytes = new TextEncoder().encode(input.value);
    output.textContent = bytesToBase64(bytes);
    setStatus(t("encoded"), true);
  });
  decodeBtn.addEventListener("click", () => {
    try {
      const bytes = base64ToBytes(input.value.trim());
      output.textContent = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
      setStatus(t("decoded"), true);
    } catch {
      output.textContent = "";
      setStatus(t("invalid"), false);
    }
  });
  clearBtn.addEventListener("click", () => {
    input.value = "";
    output.textContent = "";
    setStatus(t("empty"), false);
  });
  sampleBtn.addEventListener("click", () => {
    input.value = "GetOpenInbox local Base64 sample";
    encodeBtn.click();
  });
  copyBtn.addEventListener("click", async () => {
    const text = output.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setStatus(t("copied"), true);
    } catch {
      setStatus(t("copyFail"), false);
    }
  });
})();
