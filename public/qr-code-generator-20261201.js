/**
 * Local-only QR code generator for /tools/qr-code-generator/.
 * Bundled with the `qrcode` package via minify-assets.mjs.
 */
import QRCode from "qrcode";

(() => {
  const mount = document.getElementById("qr-code-generator-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Generated in your browser. Text is not uploaded to GetOpenInbox.",
      label: "Text or URL",
      placeholder: "https://getopeninbox.com/",
      generate: "Generate",
      download: "Download PNG",
      clear: "Clear",
      sample: "Load sample",
      empty: "Enter text or a URL.",
      error: "Could not generate QR code.",
      size: "Size (px)",
    },
    ja: {
      privacy: "ブラウザー内で生成。テキストはアップロードされません。",
      label: "テキストまたは URL",
      placeholder: "https://getopeninbox.com/",
      generate: "生成",
      download: "PNG をダウンロード",
      clear: "クリア",
      sample: "サンプル",
      empty: "テキストまたは URL を入力してください。",
      error: "QR を生成できません。",
      size: "サイズ (px)",
    },
    zh: {
      privacy: "在浏览器内生成，文本不会上传。",
      label: "文本或 URL",
      placeholder: "https://getopeninbox.com/",
      generate: "生成",
      download: "下载 PNG",
      clear: "清空",
      sample: "加载示例",
      empty: "请输入文本或 URL。",
      error: "无法生成二维码。",
      size: "尺寸 (px)",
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

  const label = el("label", "ut-field", t("label"));
  const input = el("textarea", "ha-input");
  input.placeholder = t("placeholder");
  input.rows = 4;
  label.append(input);

  const sizeLabel = el("label", "ut-field", t("size"));
  const size = document.createElement("input");
  size.type = "number";
  size.min = "128";
  size.max = "1024";
  size.value = "256";
  sizeLabel.append(size);

  const actions = el("div", "ha-actions");
  const genBtn = el("button", "ha-primary", t("generate"));
  genBtn.type = "button";
  const dlBtn = el("button", "ha-secondary", t("download"));
  dlBtn.type = "button";
  const sampleBtn = el("button", "ha-secondary", t("sample"));
  sampleBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  actions.append(genBtn, dlBtn, sampleBtn, clearBtn);

  const err = el("p", "ut-error");
  const wrap = el("div", "ut-canvas-wrap");
  const canvas = document.createElement("canvas");
  wrap.append(canvas);

  mount.append(el("p", "ha-privacy", t("privacy")), label, sizeLabel, actions, err, wrap);

  const draw = async () => {
    err.textContent = "";
    const text = input.value.trim();
    if (!text) {
      err.textContent = t("empty");
      return;
    }
    const dim = Math.min(1024, Math.max(128, Number(size.value) || 256));
    canvas.width = dim;
    canvas.height = dim;
    try {
      await QRCode.toCanvas(canvas, text, { width: dim, margin: 2, errorCorrectionLevel: "M" });
    } catch {
      err.textContent = t("error");
    }
  };

  genBtn.addEventListener("click", () => {
    void draw();
  });
  dlBtn.addEventListener("click", () => {
    if (!canvas.width) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    a.click();
  });
  sampleBtn.addEventListener("click", () => {
    input.value = "https://getopeninbox.com/";
    err.textContent = "";
    void draw();
  });
  clearBtn.addEventListener("click", () => {
    input.value = "";
    err.textContent = "";
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  input.value = "https://getopeninbox.com/";
  void draw();
})();
