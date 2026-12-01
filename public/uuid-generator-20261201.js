/**
 * Local-only UUID v4 / random token generator for /tools/uuid-generator/.
 */
(() => {
  const mount = document.getElementById("uuid-generator-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Generated in your browser with Web Crypto. Values are not uploaded.",
      modeLabel: "Type",
      modeUuid: "UUID v4",
      modeToken: "Random token",
      countLabel: "Count",
      lengthLabel: "Token length",
      generate: "Generate",
      clear: "Clear",
      result: "Result",
      unsupported: "Web Crypto is unavailable in this browser.",
    },
    ja: {
      privacy: "Web Crypto でブラウザー内生成。値はアップロードされません。",
      modeLabel: "種類",
      modeUuid: "UUID v4",
      modeToken: "ランダムトークン",
      countLabel: "件数",
      lengthLabel: "トークン長",
      generate: "生成",
      clear: "クリア",
      result: "結果",
      unsupported: "このブラウザーでは Web Crypto を利用できません。",
    },
    zh: {
      privacy: "使用 Web Crypto 在浏览器内生成，不会上传。",
      modeLabel: "类型",
      modeUuid: "UUID v4",
      modeToken: "随机 Token",
      countLabel: "数量",
      lengthLabel: "Token 长度",
      generate: "生成",
      clear: "清空",
      result: "结果",
      unsupported: "当前浏览器不可用 Web Crypto。",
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

  const modeLabel = el("label", "ut-field", t("modeLabel"));
  const mode = document.createElement("select");
  mode.append(new Option(t("modeUuid"), "uuid"), new Option(t("modeToken"), "token"));
  modeLabel.append(mode);

  const countLabel = el("label", "ut-field", t("countLabel"));
  const count = document.createElement("input");
  count.type = "number";
  count.min = "1";
  count.max = "50";
  count.value = "5";
  countLabel.append(count);

  const lengthLabel = el("label", "ut-field", t("lengthLabel"));
  const length = document.createElement("input");
  length.type = "number";
  length.min = "8";
  length.max = "128";
  length.value = "32";
  lengthLabel.append(length);

  const actions = el("div", "ha-actions");
  const genBtn = el("button", "ha-primary", t("generate"));
  genBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  actions.append(genBtn, clearBtn);

  const err = el("p", "ut-error");
  const outLabel = el("h3", null, t("result"));
  const output = el("pre", "ut-output");

  mount.append(el("p", "ha-privacy", t("privacy")), modeLabel, countLabel, lengthLabel, actions, err, outLabel, output);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const token = (n) => {
    const bytes = new Uint8Array(n);
    crypto.getRandomValues(bytes);
    let s = "";
    for (let i = 0; i < n; i++) s += alphabet[bytes[i] % alphabet.length];
    return s;
  };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : token(36));

  genBtn.addEventListener("click", () => {
    err.textContent = "";
    if (!globalThis.crypto?.getRandomValues) {
      err.textContent = t("unsupported");
      return;
    }
    const n = Math.min(50, Math.max(1, Number(count.value) || 1));
    const len = Math.min(128, Math.max(8, Number(length.value) || 32));
    const lines = [];
    for (let i = 0; i < n; i++) lines.push(mode.value === "token" ? token(len) : uuid());
    output.textContent = lines.join("\n");
  });

  clearBtn.addEventListener("click", () => {
    output.textContent = "";
    err.textContent = "";
  });

  genBtn.click();
})();
