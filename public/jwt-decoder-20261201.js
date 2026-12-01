/**
 * Local-only JWT header/payload decoder for /tools/jwt-decoder/.
 * Does NOT verify signatures.
 */
(() => {
  const mount = document.getElementById("jwt-decoder-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Processed in your browser. Tokens are not uploaded. Signature is NOT verified.",
      placeholder: "Paste JWT (header.payload.signature)…",
      decode: "Decode",
      clear: "Clear",
      sample: "Load sample",
      empty: "Paste a JWT, then Decode.",
      invalid: "Not a valid JWT structure.",
      header: "Header",
      payload: "Payload",
      caution: "Decode only. Signature verification is not performed—do not trust this as authentication.",
    },
    ja: {
      privacy: "ブラウザー内で処理。トークンはアップロードされません。署名は検証しません。",
      placeholder: "JWT（header.payload.signature）を貼り付け…",
      decode: "デコード",
      clear: "クリア",
      sample: "サンプル",
      empty: "JWT を貼り付けてからデコードしてください。",
      invalid: "JWT 構造として無効です。",
      header: "ヘッダー",
      payload: "ペイロード",
      caution: "デコードのみ。署名検証は行いません。認証判断には使わないでください。",
    },
    zh: {
      privacy: "在浏览器内处理，令牌不会上传。不验证签名。",
      placeholder: "粘贴 JWT（header.payload.signature）…",
      decode: "解码",
      clear: "清空",
      sample: "加载示例",
      empty: "请粘贴 JWT，再解码。",
      invalid: "不是有效的 JWT 结构。",
      header: "Header",
      payload: "Payload",
      caution: "仅解码，不验签——不能当作认证通过。",
    },
  };

  const t = (key) => copy[locale]?.[key] ?? copy.en[key] ?? key;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  const b64urlJson = (seg) => {
    const pad = seg + "=".repeat((4 - (seg.length % 4)) % 4);
    const bin = atob(pad.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  };

  const toB64url = (obj) =>
    btoa(JSON.stringify(obj)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

  mount.className = "header-analyzer";
  mount.replaceChildren();

  const input = el("textarea", "ha-input");
  input.placeholder = t("placeholder");
  input.spellcheck = false;

  const actions = el("div", "ha-actions");
  const decodeBtn = el("button", "ha-primary", t("decode"));
  decodeBtn.type = "button";
  const sampleBtn = el("button", "ha-secondary", t("sample"));
  sampleBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  actions.append(decodeBtn, sampleBtn, clearBtn);

  const err = el("p", "ut-error");
  const caution = el("p", "ha-note", t("caution"));
  const results = el("div", "ha-results");

  mount.append(el("p", "ha-privacy", t("privacy")), input, actions, err, caution, results);

  decodeBtn.addEventListener("click", () => {
    err.textContent = "";
    results.replaceChildren();
    const raw = input.value.trim();
    if (!raw) {
      err.textContent = t("empty");
      return;
    }
    const parts = raw.split(".");
    if (parts.length < 2) {
      err.textContent = t("invalid");
      return;
    }
    try {
      const header = b64urlJson(parts[0]);
      const payload = b64urlJson(parts[1]);
      const hPanel = el("section", "ha-panel");
      hPanel.append(el("h3", null, t("header")), el("pre", "ut-output", JSON.stringify(header, null, 2)));
      const pPanel = el("section", "ha-panel");
      pPanel.append(el("h3", null, t("payload")), el("pre", "ut-output", JSON.stringify(payload, null, 2)));
      results.append(hPanel, pPanel);
    } catch {
      err.textContent = t("invalid");
    }
  });

  sampleBtn.addEventListener("click", () => {
    const header = toB64url({ alg: "none", typ: "JWT" });
    const payload = toB64url({ sub: "demo", name: "GetOpenInbox", iat: 1516239022 });
    input.value = `${header}.${payload}.signature-not-verified`;
    err.textContent = "";
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    results.replaceChildren();
    err.textContent = "";
  });
})();
