/**
 * Domain SPF / DKIM / DMARC / MX checker for /tools/spf-dkim-dmarc-checker/.
 * DNS lookups use Cloudflare DNS-over-HTTPS from the browser (domain names are visible to that resolver).
 */
(() => {
  const mount = document.getElementById("domain-auth-checker-app");
  if (!mount) return;

  const locale = document.documentElement.lang === "ja"
    ? "ja"
    : document.documentElement.lang.startsWith("zh")
      ? "zh"
      : "en";

  const DOH = "https://cloudflare-dns.com/dns-query";
  const COMMON_SELECTORS = ["google", "default", "selector1", "selector2", "k1", "s1", "s2", "mail", "dkim", "cm"];

  const copy = {
    en: {
      privacy: "DNS lookups run in your browser via Cloudflare DNS-over-HTTPS. The checked domain is visible to that resolver; GetOpenInbox does not store your queries.",
      domainLabel: "Domain",
      domainPlaceholder: "example.com",
      selectorLabel: "DKIM selector (optional)",
      selectorPlaceholder: "e.g. google, selector1, default",
      selectorHint: "Leave blank to try common selectors. For a specific key, use the s= value from DKIM-Signature.",
      check: "Check records",
      clear: "Clear",
      sample: "Load sample domain",
      empty: "Enter a domain, then select Check records.",
      invalid: "Enter a valid domain name (for example example.com).",
      loading: "Looking up MX, SPF, DKIM, and DMARC…",
      error: "DNS lookup failed. Try again in a moment.",
      mx: "MX records",
      spf: "SPF (TXT)",
      dkim: "DKIM (TXT)",
      dmarc: "DMARC (TXT)",
      missing: "No record found",
      found: "Found",
      lookups: "Lookup-costing mechanisms in this SPF record",
      lookupsNote: "RFC 7208 limits SPF evaluation to 10 DNS-causing lookups. This count is for the published record only and does not fully recurse every include.",
      overLimit: "This record alone already references many DNS-causing mechanisms—flatten or simplify before receivers hit the 10-lookup limit.",
      dkimTried: "Selectors checked",
      dkimFound: "Published selectors",
      dmarcPolicy: "Policy (p=)",
      caution: "Published DNS records are configuration signals only. They do not prove a message is safe, and they are not a substitute for Authentication-Results on a real received message.",
      next: "Next: paste headers or receive a test message in the email header analyzer to see how receivers scored a real delivery.",
      nextCta: "Open header analyzer",
      priority: "Priority",
      exchange: "Exchange",
      raw: "Raw record",
    },
    ja: {
      privacy: "DNS照会はブラウザーから Cloudflare DNS-over-HTTPS へ行います。照会ドメインはそのリゾルバに見えます。GetOpenInbox は照会内容を保存しません。",
      domainLabel: "ドメイン",
      domainPlaceholder: "example.com",
      selectorLabel: "DKIM セレクタ（任意）",
      selectorPlaceholder: "例: google, selector1, default",
      selectorHint: "空欄なら一般的なセレクタを試します。特定鍵なら DKIM-Signature の s= を入力してください。",
      check: "レコードを確認",
      clear: "クリア",
      sample: "サンプルドメイン",
      empty: "ドメインを入力してから「レコードを確認」を選んでください。",
      invalid: "有効なドメイン名を入力してください（例: example.com）。",
      loading: "MX・SPF・DKIM・DMARC を照会しています…",
      error: "DNS 照会に失敗しました。しばらくして再試行してください。",
      mx: "MX レコード",
      spf: "SPF（TXT）",
      dkim: "DKIM（TXT）",
      dmarc: "DMARC（TXT）",
      missing: "レコードなし",
      found: "検出",
      lookups: "この SPF レコード内の DNS 照会コスト機構",
      lookupsNote: "RFC 7208 は SPF 評価の DNS 照会を 10 回までに制限します。ここは公開レコード上の件数で、すべての include を完全再帰しません。",
      overLimit: "このレコードだけでも DNS 照会機構が多く、受信側が 10 回制限に達する前にフラット化や簡略化を検討してください。",
      dkimTried: "試したセレクタ",
      dkimFound: "公開されているセレクタ",
      dmarcPolicy: "ポリシー（p=）",
      caution: "DNS 公開レコードは設定の信号に過ぎません。メールの安全性の証明ではなく、実受信の Authentication-Results の代わりにもなりません。",
      next: "次のステップ: ヘッダー解析ツールで貼り付け、またはテストメールを受信し、実配信の評価を確認してください。",
      nextCta: "ヘッダー解析を開く",
      priority: "優先度",
      exchange: "交換ホスト",
      raw: "生レコード",
    },
    zh: {
      privacy: "DNS 查询在浏览器内通过 Cloudflare DNS-over-HTTPS 发起。被查域名对该解析器可见；GetOpenInbox 不保存你的查询。",
      domainLabel: "域名",
      domainPlaceholder: "example.com",
      selectorLabel: "DKIM selector（可选）",
      selectorPlaceholder: "例如 google、selector1、default",
      selectorHint: "留空则尝试常见 selector。若查特定密钥，请填 DKIM-Signature 中的 s= 值。",
      check: "检查记录",
      clear: "清空",
      sample: "加载示例域名",
      empty: "请输入域名，再选择「检查记录」。",
      invalid: "请输入有效域名（例如 example.com）。",
      loading: "正在查询 MX、SPF、DKIM、DMARC…",
      error: "DNS 查询失败，请稍后重试。",
      mx: "MX 记录",
      spf: "SPF（TXT）",
      dkim: "DKIM（TXT）",
      dmarc: "DMARC（TXT）",
      missing: "未找到记录",
      found: "已找到",
      lookups: "本条 SPF 中会产生 DNS 查询的机制",
      lookupsNote: "RFC 7208 将 SPF 评估的 DNS 查询限制为 10 次。此处仅统计已发布记录，不会完整递归每一个 include。",
      overLimit: "单条记录已引用较多 DNS 机制——在接收方触达 10 次上限前，可考虑扁平化或简化。",
      dkimTried: "已尝试的 selector",
      dkimFound: "已发布的 selector",
      dmarcPolicy: "策略（p=）",
      caution: "DNS 公开记录只是配置信号，不能证明邮件安全，也不能替代真实收信中的 Authentication-Results。",
      next: "下一步：在邮件头分析器中粘贴 headers，或接收测试邮件，查看真实投递的评分结果。",
      nextCta: "打开邮件头分析器",
      priority: "优先级",
      exchange: "交换主机",
      raw: "原始记录",
    },
  }[locale];

  const t = (key) => copy[key] ?? key;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function normalizeDomain(input) {
    let value = String(input || "").trim().toLowerCase();
    value = value.replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
    if (value.includes("@")) value = value.split("@").pop() || "";
    value = value.replace(/\.$/, "");
    if (!/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value)) return null;
    return value;
  }

  async function dohQuery(name, type) {
    const url = `${DOH}?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`;
    const response = await fetch(url, { headers: { accept: "application/dns-json" } });
    if (!response.ok) throw new Error(`DoH ${response.status}`);
    return response.json();
  }

  function txtRecords(answer) {
    const records = [];
    for (const item of answer?.Answer || []) {
      if (item.type !== 16) continue;
      let data = String(item.data || "").trim();
      if (data.startsWith('"')) {
        data = data.replace(/"\s*"/g, "").replace(/^"|"$/g, "");
      }
      records.push(data.replace(/\\"/g, '"'));
    }
    return records;
  }

  function mxRecords(answer) {
    return (answer?.Answer || [])
      .filter((item) => item.type === 15)
      .map((item) => {
        const parts = String(item.data || "").trim().split(/\s+/);
        const priority = Number(parts[0]);
        const exchange = (parts.slice(1).join(" ") || "").replace(/\.$/, "");
        return { priority: Number.isFinite(priority) ? priority : item.priority ?? 0, exchange };
      })
      .sort((a, b) => a.priority - b.priority);
  }

  function spfLookups(record) {
    const mechanisms = [];
    for (const token of record.split(/\s+/).slice(1)) {
      const lower = token.toLowerCase();
      if (
        lower.startsWith("include:")
        || lower.startsWith("a:")
        || lower.startsWith("mx:")
        || lower.startsWith("ptr:")
        || lower.startsWith("exists:")
        || lower.startsWith("redirect=")
        || lower === "a"
        || lower === "mx"
        || lower === "ptr"
      ) {
        mechanisms.push(token);
      }
    }
    return mechanisms;
  }

  function dmarcPolicy(record) {
    const match = record.match(/(?:^|;)\s*p\s*=\s*([a-z]+)/i);
    return match?.[1]?.toLowerCase() ?? null;
  }

  async function lookupDkim(domain, selectorInput) {
    const selectors = selectorInput
      ? [selectorInput]
      : COMMON_SELECTORS;
    const found = [];
    const tried = [];
    for (const selector of selectors) {
      const clean = selector.trim().toLowerCase().replace(/[^a-z0-9._-]/gi, "");
      if (!clean) continue;
      tried.push(clean);
      const name = `${clean}._domainkey.${domain}`;
      const answer = await dohQuery(name, "TXT");
      const records = txtRecords(answer).filter((item) => /v=DKIM1/i.test(item) || /p=/i.test(item));
      if (records.length) found.push({ selector: clean, records });
    }
    return { tried, found };
  }

  function panel(title, statusText, bodyNodes) {
    const section = el("section", "ha-panel");
    const heading = el("h3", null, title);
    const status = el("p", "ha-hint", statusText);
    section.append(heading, status);
    for (const node of bodyNodes) section.append(node);
    return section;
  }

  function rawBlock(text) {
    return el("pre", "ha-auth-raw", text);
  }

  function renderReport(domain, data) {
    const results = el("div", "ha-results");

    const mxBody = [];
    if (!data.mx.length) {
      mxBody.push(el("p", "ha-empty", t("missing")));
    } else {
      const list = el("ul", "dac-list");
      for (const row of data.mx) {
        const item = el("li", null, `${t("priority")} ${row.priority} — ${t("exchange")} ${row.exchange}`);
        list.append(item);
      }
      mxBody.push(list);
    }
    results.append(panel(t("mx"), data.mx.length ? t("found") : t("missing"), mxBody));

    const spfBody = [];
    if (!data.spf) {
      spfBody.push(el("p", "ha-empty", t("missing")));
    } else {
      spfBody.push(el("p", "ha-hint", `${t("lookups")}: ${data.spfLookups.length}`));
      if (data.spfLookups.length) spfBody.push(el("p", "ha-note", data.spfLookups.join(", ")));
      spfBody.push(el("p", "ha-note", t("lookupsNote")));
      if (data.spfLookups.length >= 8) spfBody.push(el("p", "ha-note", t("overLimit")));
      spfBody.push(rawBlock(data.spf));
    }
    results.append(panel(t("spf"), data.spf ? t("found") : t("missing"), spfBody));

    const dkimBody = [];
    dkimBody.push(el("p", "ha-hint", `${t("dkimTried")}: ${data.dkim.tried.join(", ") || "—"}`));
    if (!data.dkim.found.length) {
      dkimBody.push(el("p", "ha-empty", t("missing")));
    } else {
      dkimBody.push(el("p", "ha-hint", `${t("dkimFound")}: ${data.dkim.found.map((item) => item.selector).join(", ")}`));
      for (const item of data.dkim.found) {
        dkimBody.push(el("p", "ha-hint", `${item.selector}._domainkey.${domain}`));
        for (const record of item.records) dkimBody.push(rawBlock(record));
      }
    }
    results.append(panel(t("dkim"), data.dkim.found.length ? t("found") : t("missing"), dkimBody));

    const dmarcBody = [];
    if (!data.dmarc) {
      dmarcBody.push(el("p", "ha-empty", t("missing")));
    } else {
      if (data.dmarcPolicy) dmarcBody.push(el("p", "ha-hint", `${t("dmarcPolicy")}: ${data.dmarcPolicy}`));
      dmarcBody.push(rawBlock(data.dmarc));
    }
    results.append(panel(t("dmarc"), data.dmarc ? t("found") : t("missing"), dmarcBody));

    results.append(el("p", "ha-note", t("caution")));
    const next = el("p", "ha-hint", t("next"));
    const prefix = locale === "en" ? "" : `/${locale}`;
    const cta = el("a", "ha-inbox-cta", t("nextCta"));
    cta.href = `${prefix}/tools/email-header-analyzer/`;
    results.append(next, cta);
    return results;
  }

  mount.className = "header-analyzer";
  const privacy = el("p", "ha-privacy", t("privacy"));
  const domainLabel = el("label", "dac-label", t("domainLabel"));
  const domainInput = el("input", "dac-input");
  domainInput.type = "text";
  domainInput.autocomplete = "off";
  domainInput.spellcheck = false;
  domainInput.placeholder = t("domainPlaceholder");
  domainLabel.append(domainInput);

  const selectorLabel = el("label", "dac-label", t("selectorLabel"));
  const selectorInput = el("input", "dac-input");
  selectorInput.type = "text";
  selectorInput.autocomplete = "off";
  selectorInput.spellcheck = false;
  selectorInput.placeholder = t("selectorPlaceholder");
  selectorLabel.append(selectorInput);
  const selectorHint = el("p", "ha-hint", t("selectorHint"));

  const actions = el("div", "ha-actions");
  const checkBtn = el("button", "ha-primary", t("check"));
  checkBtn.type = "button";
  const clearBtn = el("button", "ha-secondary", t("clear"));
  clearBtn.type = "button";
  const sampleBtn = el("button", "ha-secondary", t("sample"));
  sampleBtn.type = "button";
  actions.append(checkBtn, clearBtn, sampleBtn);

  const status = el("p", "ha-empty", t("empty"));
  const output = el("div", null);

  mount.replaceChildren(privacy, domainLabel, selectorLabel, selectorHint, actions, status, output);

  async function runCheck() {
    const domain = normalizeDomain(domainInput.value);
    if (!domain) {
      status.textContent = t("invalid");
      status.className = "ha-empty";
      output.replaceChildren();
      return;
    }
    domainInput.value = domain;
    checkBtn.disabled = true;
    status.textContent = t("loading");
    status.className = "ha-hint";
    output.replaceChildren();
    try {
      const [mxAnswer, txtAnswer, dmarcAnswer, dkim] = await Promise.all([
        dohQuery(domain, "MX"),
        dohQuery(domain, "TXT"),
        dohQuery(`_dmarc.${domain}`, "TXT"),
        lookupDkim(domain, selectorInput.value.trim()),
      ]);
      const spf = txtRecords(txtAnswer).find((item) => /^v=spf1\b/i.test(item)) || null;
      const dmarc = txtRecords(dmarcAnswer).find((item) => /^v=DMARC1\b/i.test(item)) || null;
      const report = {
        mx: mxRecords(mxAnswer),
        spf,
        spfLookups: spf ? spfLookups(spf) : [],
        dkim,
        dmarc,
        dmarcPolicy: dmarc ? dmarcPolicy(dmarc) : null,
      };
      status.textContent = domain;
      status.className = "ha-hint";
      output.replaceChildren(renderReport(domain, report));
    } catch {
      status.textContent = t("error");
      status.className = "ha-empty";
      output.replaceChildren();
    } finally {
      checkBtn.disabled = false;
    }
  }

  checkBtn.addEventListener("click", () => {
    void runCheck();
  });
  domainInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void runCheck();
    }
  });
  clearBtn.addEventListener("click", () => {
    domainInput.value = "";
    selectorInput.value = "";
    status.textContent = t("empty");
    status.className = "ha-empty";
    output.replaceChildren();
  });
  sampleBtn.addEventListener("click", () => {
    domainInput.value = "cloudflare.com";
    selectorInput.value = "";
    void runCheck();
  });
})();
