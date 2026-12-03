/**
 * Local JSON format / validate / compress / YAML convert for /tools/json-formatter/.
 * Bundled with js-yaml via minify-assets.mjs.
 */
import yaml from "js-yaml";

(() => {
  const mount = document.getElementById("json-formatter-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copyText = {
    en: {
      privacy: "Processed in your browser. Pasted text is not uploaded to GetOpenInbox.",
      placeholder: "Paste JSON or YAML here…",
      format: "Format",
      minify: "Compress",
      validate: "Validate",
      toYaml: "JSON → YAML",
      toJson: "YAML → JSON",
      copy: "Copy",
      clear: "Clear",
      sample: "Sample",
      empty: "Paste JSON or YAML, then choose an action.",
      ok: "Valid JSON.",
      okYaml: "Converted.",
      result: "Result",
      copied: "Copied to clipboard.",
      copyFail: "Could not copy to clipboard.",
      copyEmpty: "Nothing to copy yet.",
      yamlError: "Could not parse YAML.",
    },
    ja: {
      privacy: "ブラウザー内で処理します。貼り付けたテキストは GetOpenInbox にアップロードされません。",
      placeholder: "JSON または YAML を貼り付け…",
      format: "整形",
      minify: "圧縮",
      validate: "検証",
      toYaml: "JSON → YAML",
      toJson: "YAML → JSON",
      copy: "コピー",
      clear: "クリア",
      sample: "サンプル",
      empty: "JSON または YAML を貼り付けてから操作を選んでください。",
      ok: "有効な JSON です。",
      okYaml: "変換しました。",
      result: "結果",
      copied: "クリップボードにコピーしました。",
      copyFail: "コピーできませんでした。",
      copyEmpty: "コピーする内容がありません。",
      yamlError: "YAML を解析できません。",
    },
    zh: {
      privacy: "在浏览器内处理。粘贴内容不会上传到 GetOpenInbox。",
      placeholder: "在此粘贴 JSON 或 YAML…",
      format: "格式化",
      minify: "压缩",
      validate: "校验",
      toYaml: "JSON → YAML",
      toJson: "YAML → JSON",
      copy: "复制",
      clear: "清空",
      sample: "示例",
      empty: "请粘贴 JSON 或 YAML，再选择操作。",
      ok: "JSON 有效。",
      okYaml: "已转换。",
      result: "结果",
      copied: "已复制到剪贴板。",
      copyFail: "无法复制到剪贴板。",
      copyEmpty: "暂无可复制内容。",
      yamlError: "无法解析 YAML。",
    },
  };

  const t = (key) => copyText[locale]?.[key] ?? copyText.en[key] ?? key;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };
  const btn = (label, primary = false) => {
    const node = el("button", primary ? "ha-primary" : "ha-secondary", label);
    node.type = "button";
    return node;
  };

  mount.className = "header-analyzer";
  mount.replaceChildren();

  const input = el("textarea", "ha-input");
  input.placeholder = t("placeholder");
  input.spellcheck = false;

  const primaryBar = el("div", "ha-actions jf-toolbar");
  const formatBtn = btn(t("format"), true);
  const minifyBtn = btn(t("minify"));
  const validateBtn = btn(t("validate"));
  const toYamlBtn = btn(t("toYaml"));
  const toJsonBtn = btn(t("toJson"));
  primaryBar.append(formatBtn, minifyBtn, validateBtn, toYamlBtn, toJsonBtn);

  const utilBar = el("div", "ha-actions jf-toolbar");
  const copyBtn = btn(t("copy"));
  const sampleBtn = btn(t("sample"));
  const clearBtn = btn(t("clear"));
  utilBar.append(copyBtn, sampleBtn, clearBtn);

  const err = el("p", "ut-error");
  const meta = el("p", "ut-meta");
  const outLabel = el("h3", null, t("result"));
  const output = el("pre", "ut-output");

  mount.append(
    el("p", "ha-privacy", t("privacy")),
    input,
    primaryBar,
    utilBar,
    err,
    meta,
    outLabel,
    output,
  );

  const sample = {
    name: "GetOpenInbox",
    tools: ["json", "yaml", "base64"],
    local: true,
  };

  const setResult = (text, status) => {
    output.textContent = text;
    meta.textContent = status || "";
  };

  const parseJson = () => {
    err.textContent = "";
    meta.textContent = "";
    const raw = input.value.trim();
    if (!raw) {
      err.textContent = t("empty");
      setResult("");
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      err.textContent = String(e.message || e);
      setResult("");
      return null;
    }
  };

  formatBtn.addEventListener("click", () => {
    const value = parseJson();
    if (value == null) return;
    setResult(JSON.stringify(value, null, 2), t("ok"));
  });

  minifyBtn.addEventListener("click", () => {
    const value = parseJson();
    if (value == null) return;
    setResult(JSON.stringify(value), t("ok"));
  });

  validateBtn.addEventListener("click", () => {
    const value = parseJson();
    if (value == null) return;
    setResult("", t("ok"));
  });

  toYamlBtn.addEventListener("click", () => {
    const value = parseJson();
    if (value == null) return;
    try {
      setResult(yaml.dump(value, { lineWidth: 100, noRefs: true }), t("okYaml"));
    } catch (e) {
      err.textContent = String(e.message || e);
      setResult("");
    }
  });

  toJsonBtn.addEventListener("click", () => {
    err.textContent = "";
    meta.textContent = "";
    const raw = input.value.trim();
    if (!raw) {
      err.textContent = t("empty");
      setResult("");
      return;
    }
    try {
      const value = yaml.load(raw);
      if (value === undefined) {
        err.textContent = t("yamlError");
        setResult("");
        return;
      }
      setResult(JSON.stringify(value, null, 2), t("okYaml"));
    } catch (e) {
      err.textContent = `${t("yamlError")} ${String(e.message || e)}`;
      setResult("");
    }
  });

  copyBtn.addEventListener("click", async () => {
    err.textContent = "";
    const text = (output.textContent || "").trim() || input.value;
    if (!text) {
      err.textContent = t("copyEmpty");
      return;
    }
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.append(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      meta.textContent = t("copied");
    } catch {
      err.textContent = t("copyFail");
    }
  });

  sampleBtn.addEventListener("click", () => {
    input.value = JSON.stringify(sample, null, 2);
    err.textContent = "";
    meta.textContent = "";
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    setResult("");
    err.textContent = "";
    meta.textContent = "";
  });
})();
