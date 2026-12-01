/**
 * Local-only URL encode/decode for /tools/url-encode-decode/.
 */
(() => {
  const mount = document.getElementById("url-codec-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Processed in your browser. Text is not uploaded to GetOpenInbox.",
      placeholder: "Paste a string or percent-encoded value…",
      encode: "Encode (encodeURIComponent)",
      decode: "Decode",
      clear: "Clear",
      sample: "Load sample",
      copyOut: "Copy output",
      empty: "Enter text, then Encode or Decode.",
      encoded: "Encoded with encodeURIComponent.",
      decoded: "Decoded with decodeURIComponent.",
      invalid: "Could not decode. Check for incomplete % sequences.",
      copied: "Copied.",
      copyFail: "Could not copy.",
    },
    ja: {
      privacy: "ブラウザー内で処理します。入力は GetOpenInbox にアップロードされません。",
      placeholder: "文字列またはパーセントエンコード値を貼り付け…",
      encode: "エンコード（encodeURIComponent）",
      decode: "デコード",
      clear: "クリア",
      sample: "サンプル",
      copyOut: "結果をコピー",
      empty: "入力してからエンコードまたはデコードを選んでください。",
      encoded: "encodeURIComponent でエンコードしました。",
      decoded: "decodeURIComponent でデコードしました。",
      invalid: "デコードできません。不完全な % 列を確認してください。",
      copied: "コピーしました。",
      copyFail: "コピーできませんでした。",
    },
    zh: {
      privacy: "在浏览器本地处理。输入不会上传到 GetOpenInbox。",
      placeholder: "粘贴字符串或百分号编码值…",
      encode: "编码（encodeURIComponent）",
      decode: "解码",
      clear: "清空",
      sample: "加载示例",
      copyOut: "复制结果",
      empty: "输入内容后选择编码或解码。",
      encoded: "已用 encodeURIComponent 编码。",
      decoded: "已用 decodeURIComponent 解码。",
      invalid: "无法解码。请检查不完整的 % 序列。",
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
    output.textContent = encodeURIComponent(input.value);
    setStatus(t("encoded"), true);
  });
  decodeBtn.addEventListener("click", () => {
    try {
      output.textContent = decodeURIComponent(input.value.trim().replace(/\+/g, " "));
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
    input.value = "hello world & 临时邮箱=ok";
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
