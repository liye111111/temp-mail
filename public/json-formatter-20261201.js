/**
 * Local-only JSON format / validate / minify for /tools/json-formatter/.
 */
(() => {
  const mount = document.getElementById("json-formatter-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Processed in your browser. Pasted JSON is not uploaded to GetOpenInbox.",
      placeholder: "Paste JSON here…",
      format: "Format",
      minify: "Compress",
      validate: "Validate",
      clear: "Clear",
      sample: "Load sample",
      empty: "Paste JSON, then choose an action.",
      ok: "Valid JSON.",
      result: "Result",
    },
    ja: {
      privacy: "ブラウザー内で処理します。貼り付けた JSON は GetOpenInbox にアップロードされません。",
      placeholder: "JSON をここに貼り付け…",
      format: "整形",
      minify: "圧縮",
      validate: "検証",
      clear: "クリア",
      sample: "サンプル",
      empty: "JSON を貼り付けてから操作を選んでください。",
      ok: "有効な JSON です。",
      result: "結果",
    },
    zh: {
      privacy: "在浏览器内处理。粘贴的 JSON 不会上传到 GetOpenInbox。",
      placeholder: "在此粘贴 JSON…",
      format: "格式化",
      minify: "压缩",
      validate: "校验",
      clear: "清空",
      sample: "加载示例",
      empty: "请粘贴 JSON，再选择操作。",
      ok: "JSON 有效。",
      result: "结果",
    },
  };

  const t = (key) => copy[locale]?.[key] ?? copy.en[key] ?? key;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  mount.className = "header-analyzer";
  mount.replaceChildren();

  const input = el("textarea", "ha-input");
  input.placeholder = t("placeholder");
  input.spellcheck = false;

  const actions = el("div", "ha-actions");
  const formatBtn = el("button", "ha-primary", t("format"));
  formatBtn.type = "button";
  const minifyBtn = el("button", "ha-secondary", t("minify"));
  minifyBtn.type = "button";
  const validateBtn = el("button", "ha-secondary", t("validate"));
  validateBtn.type = "button";
  const sampleBtn = el("button", "ha-secondary", t("sample"));
  sampleBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  actions.append(formatBtn, minifyBtn, validateBtn, sampleBtn, clearBtn);

  const err = el("p", "ut-error");
  const meta = el("p", "ut-meta");
  const outLabel = el("h3", null, t("result"));
  const output = el("pre", "ut-output");

  mount.append(el("p", "ha-privacy", t("privacy")), input, actions, err, meta, outLabel, output);

  const sample = { name: "GetOpenInbox", tools: ["json", "base64"], ok: true };

  const parse = () => {
    err.textContent = "";
    meta.textContent = "";
    const raw = input.value.trim();
    if (!raw) {
      err.textContent = t("empty");
      output.textContent = "";
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      err.textContent = String(e.message || e);
      output.textContent = "";
      return null;
    }
  };

  formatBtn.addEventListener("click", () => {
    const value = parse();
    if (value == null) return;
    output.textContent = JSON.stringify(value, null, 2);
    meta.textContent = t("ok");
  });
  minifyBtn.addEventListener("click", () => {
    const value = parse();
    if (value == null) return;
    output.textContent = JSON.stringify(value);
    meta.textContent = t("ok");
  });
  validateBtn.addEventListener("click", () => {
    const value = parse();
    if (value == null) return;
    output.textContent = "";
    meta.textContent = t("ok");
  });
  sampleBtn.addEventListener("click", () => {
    input.value = JSON.stringify(sample, null, 2);
    err.textContent = "";
  });
  clearBtn.addEventListener("click", () => {
    input.value = "";
    output.textContent = "";
    err.textContent = "";
    meta.textContent = "";
  });
})();
