/**
 * Local-only Unix timestamp converter for /tools/unix-timestamp-converter/.
 */
(() => {
  const mount = document.getElementById("unix-timestamp-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const copy = {
    en: {
      privacy: "Processed in your browser. Values are not uploaded to GetOpenInbox.",
      now: "Use current time",
      fromUnix: "Unix → date",
      fromDate: "Date → Unix",
      clear: "Clear",
      unixLabel: "Unix timestamp (seconds or milliseconds)",
      dateLabel: "ISO / local datetime string",
      unixPlaceholder: "1733020800 or 1733020800000",
      datePlaceholder: "2026-12-01T00:00:00Z",
      empty: "Enter a timestamp or datetime, then convert.",
      invalidUnix: "Enter a numeric Unix timestamp.",
      invalidDate: "Could not parse that datetime.",
      seconds: "Seconds",
      millis: "Milliseconds",
      utc: "UTC",
      local: "Local",
      iso: "ISO-8601",
    },
    ja: {
      privacy: "ブラウザー内で処理します。値は GetOpenInbox にアップロードされません。",
      now: "現在時刻",
      fromUnix: "Unix → 日時",
      fromDate: "日時 → Unix",
      clear: "クリア",
      unixLabel: "Unix タイムスタンプ（秒またはミリ秒）",
      dateLabel: "ISO / ローカル日時文字列",
      unixPlaceholder: "1733020800 または 1733020800000",
      datePlaceholder: "2026-12-01T00:00:00Z",
      empty: "タイムスタンプまたは日時を入力して変換してください。",
      invalidUnix: "数値の Unix タイムスタンプを入力してください。",
      invalidDate: "日時を解析できません。",
      seconds: "秒",
      millis: "ミリ秒",
      utc: "UTC",
      local: "ローカル",
      iso: "ISO-8601",
    },
    zh: {
      privacy: "在浏览器本地处理。数值不会上传到 GetOpenInbox。",
      now: "使用当前时间",
      fromUnix: "Unix → 日期",
      fromDate: "日期 → Unix",
      clear: "清空",
      unixLabel: "Unix 时间戳（秒或毫秒）",
      dateLabel: "ISO / 本地日期时间字符串",
      unixPlaceholder: "1733020800 或 1733020800000",
      datePlaceholder: "2026-12-01T00:00:00Z",
      empty: "输入时间戳或日期时间后转换。",
      invalidUnix: "请输入数字 Unix 时间戳。",
      invalidDate: "无法解析该日期时间。",
      seconds: "秒",
      millis: "毫秒",
      utc: "UTC",
      local: "本地",
      iso: "ISO-8601",
    },
  }[locale];

  const t = (key) => copy[key] ?? key;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function toMillis(value) {
    const num = Number(String(value).trim());
    if (!Number.isFinite(num)) return null;
    return Math.abs(num) >= 1e12 ? num : num * 1000;
  }

  mount.className = "header-analyzer";
  const privacy = el("p", "ha-privacy", t("privacy"));
  const unixLabel = el("label", "dac-label", t("unixLabel"));
  const unixInput = el("input", "dac-input");
  unixInput.type = "text";
  unixInput.autocomplete = "off";
  unixInput.placeholder = t("unixPlaceholder");
  unixLabel.append(unixInput);
  const dateLabel = el("label", "dac-label", t("dateLabel"));
  const dateInput = el("input", "dac-input");
  dateInput.type = "text";
  dateInput.autocomplete = "off";
  dateInput.placeholder = t("datePlaceholder");
  dateLabel.append(dateInput);
  const actions = el("div", "ha-actions");
  const fromUnixBtn = el("button", "ha-primary", t("fromUnix"));
  fromUnixBtn.type = "button";
  const fromDateBtn = el("button", "ha-secondary", t("fromDate"));
  fromDateBtn.type = "button";
  const nowBtn = el("button", "ha-secondary", t("now"));
  nowBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  actions.append(fromUnixBtn, fromDateBtn, nowBtn, clearBtn);
  const status = el("p", "ha-empty", t("empty"));
  const output = el("div", null);
  mount.replaceChildren(privacy, unixLabel, dateLabel, actions, status, output);

  function render(date) {
    const seconds = Math.floor(date.getTime() / 1000);
    const results = el("div", "ha-results");
    const panel = el("section", "ha-panel");
    const list = el("dl", "ha-identity");
    const rows = [
      [t("seconds"), String(seconds)],
      [t("millis"), String(date.getTime())],
      [t("iso"), date.toISOString()],
      [t("utc"), date.toUTCString()],
      [t("local"), date.toString()],
    ];
    for (const [label, value] of rows) {
      list.append(el("dt", null, label), el("dd", null, value));
    }
    panel.append(el("h3", null, t("iso")), list);
    results.append(panel);
    unixInput.value = String(seconds);
    dateInput.value = date.toISOString();
    status.textContent = date.toISOString();
    status.className = "ha-hint";
    output.replaceChildren(results);
  }

  fromUnixBtn.addEventListener("click", () => {
    const millis = toMillis(unixInput.value);
    if (millis == null) {
      status.textContent = t("invalidUnix");
      status.className = "ha-empty";
      output.replaceChildren();
      return;
    }
    render(new Date(millis));
  });
  fromDateBtn.addEventListener("click", () => {
    const date = new Date(dateInput.value.trim());
    if (Number.isNaN(date.getTime())) {
      status.textContent = t("invalidDate");
      status.className = "ha-empty";
      output.replaceChildren();
      return;
    }
    render(date);
  });
  nowBtn.addEventListener("click", () => render(new Date()));
  clearBtn.addEventListener("click", () => {
    unixInput.value = "";
    dateInput.value = "";
    status.textContent = t("empty");
    status.className = "ha-empty";
    output.replaceChildren();
  });
  nowBtn.click();
})();
