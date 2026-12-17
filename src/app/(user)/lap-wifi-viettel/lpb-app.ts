import {
  home,
  message,
  money,
  quote,
  rows,
  start,
  type PlanState,
} from "./wifi-rates";

export function initLpb(): () => void {
  const ac = new AbortController();
  const { signal } = ac;

  const s = start();
  const $ = (id: string) => document.getElementById(id);
  const text = (id: string, v: string) => {
    const el = $(id);
    if (el) el.textContent = v;
  };
  const show = (id: string, on: boolean) => {
    const el = $(id);
    if (el) el.hidden = !on;
  };
  const menu = $("menu");
  const nav = $("navigation");
  const header = document.querySelector<HTMLElement>(".lpb .topbar, .topbar");
  const contactBar = $("mobile-contact");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];
  const sections = navLinks
    .map((a) => document.querySelector(a.hash))
    .filter((el): el is Element => Boolean(el));
  const copyBtnEl = $("copy") as HTMLButtonElement | null;
  const fallbackEl = $("copy-fallback") as HTMLTextAreaElement | null;
  const noteEl = $("copy-state");
  if (!copyBtnEl || !fallbackEl || !noteEl || !$("choices") || !$("tv-type")) {
    return () => ac.abort();
  }
  const copyBtn = copyBtnEl;
  const fallback = fallbackEl;
  const note = noteEl;
  const controls = Array.from(
    document.querySelectorAll<HTMLButtonElement>(".lpb button[data-choice]")
  );
  const events: Record<string, string> = {
    zalo: "click_zalo",
    hotline: "click_hotline",
    callback: "open_callback_form",
    plans: "view_other_plans",
  };
  const copyLabelEl = copyBtn.querySelector("span");
  const copyIconEl = copyBtn.querySelector("use");
  if (!copyLabelEl || !copyIconEl) return () => ac.abort();
  const copyLabel = copyLabelEl;
  const copyIcon = copyIconEl;
  const initialLabel = copyLabel.textContent ?? "";
  const initialHint = note.textContent ?? "";
  let revision = 0;
  let picked = false;
  const heroQuote = () => quote({ ...start(), zone: s.zone });

  function track(
    event: string,
    position: string,
    extra: Record<string, unknown> = {}
  ) {
    const hero = position === "hero" || (position === "header" && !picked);
    const q = hero ? heroQuote() : quote(s);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      lp_variant: "B",
      lp_plan: q.code,
      lp_group: hero ? "net" : s.group,
      lp_placement: position,
      lp_price_zone: q.area,
      lp_term: q.term || "monthly",
      lp_tv: !hero && s.group === "tv" ? q.extra : null,
      estimated_monthly_vnd: q.month,
      estimated_first_period_vnd: q.due,
      connection_fee_vnd: q.fee,
      ...extra,
    });
  }

  function toggleMenu(open: boolean) {
    if (!nav || !menu) return;
    nav.classList.toggle("shown", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute(
      "aria-label",
      open ? "Đóng trình đơn" : "Mở trình đơn"
    );
  }

  if (menu) {
    menu.addEventListener(
      "click",
      () => toggleMenu(!nav?.classList.contains("shown")),
      { signal }
    );
  }
  document.addEventListener(
    "keydown",
    (e) => {
      if (
        menu &&
        e.key === "Escape" &&
        nav &&
        nav.classList.contains("shown")
      ) {
        toggleMenu(false);
        menu.focus();
      }
    },
    { signal }
  );
  if (header) {
    header.addEventListener(
      "focusout",
      (e) => {
        const next = e.relatedTarget as Node | null;
        if (next && !header.contains(next)) toggleMenu(false);
      },
      { signal }
    );
  }

  function listPlans() {
    const choices = rows(s);
    if (!choices[s.index]) s.index = 0;
    const frag = document.createDocumentFragment();
    const make = (tag: string, cls: string, str?: string) => {
      const el = document.createElement(tag);
      el.className = cls;
      if (str !== undefined) el.textContent = str;
      return el;
    };
    const display = choices.map((p, i) => ({ p, i }));
    if (s.group === "net") {
      display.sort(
        (a, b) => Number(b.p.featured) - Number(a.p.featured)
      );
    }
    display.forEach(({ p, i }) => {
      const row = make("div", "plan-option");
      const label = make("label", "plan-row");
      const radio = make("input", "package-radio") as HTMLInputElement;
      radio.type = "radio";
      radio.name = "plan";
      radio.value = String(i);
      radio.checked = i === s.index;
      const desc = make("span", "offer-title");
      if (s.group === "net") {
        row.classList.add("wifi-card");
        const head = make("span", "offer-head");
        head.append(make("b", "offer-name", p.shortName));
        if (p.featured) {
          row.classList.add("featured-plan");
          head.append(make("span", "best-label", "Bán chạy"));
        }
        const details = make("span", "offer-info");
        const fit = (p.mesh ? p.mesh + " Mesh · " : "") + p.caption;
        details.append(
          make("span", "offer-speed", p.speed),
          make("span", "offer-fit", fit)
        );
        desc.append(head, details);
      } else {
        desc.append(make("b", "offer-name", p.title));
        const detail = home(s)
          ? p.code + " · " + p.caption
          : s.group === "camera"
            ? p.code + " · " + p.where
            : p.caption;
        desc.append(make("span", "offer-info", detail));
      }
      const cost = make("span", "offer-cost", money(p.month));
      cost.append(make("small", "", "/tháng"));
      label.append(radio, desc, cost);
      const review = make("a", "row-jump", "Xem chi phí gói này") as HTMLAnchorElement;
      review.href = "#bao-gia";
      row.append(label, review);
      frag.append(row);
    });
    $("choices")!.replaceChildren(frag);
  }

  function refreshQuote() {
    revision++;
    const q = quote(s);
    const prepaid = q.term > 0;
    text("plan-code", q.code);
    show("chosen-featured", Boolean(q.featured));
    text("plan-area", q.where);
    text("plan-desc", q.desc);
    text("extra", !home(s) ? q.extra : "");
    show("extra", !home(s) && Boolean(q.extra));
    show("term-filter", home(s));
    text("due-label", prepaid ? "Tổng trả trước" : "Khi lắp chỉ trả");
    text("total", money(q.due));
    text(
      "short-due",
      money(q.due) + (prepaid ? " trả trước" : " khi lắp")
    );
    show("charge-detail", prepaid);
    show("paid-row", prepaid);
    text("one-time", money(q.fee));
    text("paid-label", "Cước " + q.term + " tháng");
    text("paid", money(q.prepaid));
    text("next-label", prepaid ? "Sau " + q.months + " tháng" : "Từ tháng sau");
    text("monthly", money(q.month));
    text(
      "explain",
      prepaid
        ? q.term === 12
          ? "Tặng 1 tháng sử dụng. Bạn trả cước 12 tháng và dùng trọn 13 tháng."
          : "Bạn đã trả đủ cước 6 tháng. Cước hằng tháng bắt đầu lại từ tháng thứ 7."
        : q.fee === 299000
          ? "Lần đầu chỉ thu phí hòa mạng sau voucher online. Chưa thu cước tháng đầu."
          : "Phí hòa mạng thu một lần khi lắp. Chưa thu cước tháng đầu."
    );
    fallback.hidden = true;
    fallback.value = "";
    copyBtn.removeAttribute("data-copied");
    copyLabel.textContent = initialLabel;
    copyIcon.setAttribute("href", "#copy-icon");
    if (note.textContent !== initialHint) note.textContent = initialHint;
  }

  function draw(rebuild = true) {
    controls.forEach((btn) =>
      btn.setAttribute(
        "aria-pressed",
        String(
          btn.dataset.value ===
            String(s[btn.dataset.choice as keyof PlanState])
        )
      )
    );
    text("hero-number", heroQuote().month.toLocaleString("vi-VN"));
    ($("tv-type") as HTMLSelectElement).value = String(s.tv);
    show("area-filter", home(s));
    show("tv-filter", s.group === "tv");
    show("band-filter", s.group === "wifi7");
    show("ip-filter", s.group === "business");
    const notes: Record<string, string> = {
      net: "",
      tv: "Giá bên dưới đã gồm Internet và truyền hình. App dùng trên thiết bị tương thích, Box có thêm đầu thu.",
      camera:
        "Tặng 1 camera trong nhà hoặc ngoài trời và lưu trữ Cloud 1 ngày. Chọn gói đúng địa bàn bên dưới.",
      wifi7:
        "Chọn tốc độ 1 hoặc 2 Gbps. Phí hòa mạng sau voucher online là 299.000đ.",
      business:
        s.ip === "dynamic"
          ? "Bảng giá doanh nghiệp nhỏ tại TP.HCM. Nhắn địa chỉ để kiểm tra giá tại tỉnh, thành khác."
          : "Bảng giá IP tĩnh tại TP.HCM. Nhắn địa chỉ để kiểm tra giá tại tỉnh, thành khác.",
    };
    text("cat-info", notes[s.group] ?? "");
    show("cat-info", Boolean(notes[s.group]));
    if (rebuild) listPlans();
    refreshQuote();
    scheduleUpdate();
  }

  function choose(
    key: keyof PlanState,
    value: string | number,
    source: string
  ) {
    const fromHero = source === "hero";
    if (key === "group" && s.group !== value) {
      if (!home(s) || !["net", "tv"].includes(String(value))) {
        s.index = 0;
        s.term = 0;
      }
    }
    if (key === "gb" || key === "ip") s.index = 0;
    if (fromHero) Object.assign(s, start());
    (s as Record<string, string | number>)[key] = value;
    picked = true;
    draw(key !== "term" && key !== "index");
    track("estimate_wifi_cost", source, { lp_changed: key });
  }

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target as Element | null;
      if (!target) return;
      const btn = target.closest<HTMLButtonElement>("button[data-choice]");
      if (btn) {
        const key = btn.dataset.choice as keyof PlanState;
        const value = ["gb", "term"].includes(key)
          ? Number(btn.dataset.value)
          : (btn.dataset.value as string);
        const place = btn.closest<HTMLElement>("[data-place]");
        const source = place ? place.dataset.place! : "estimate";
        if (value !== s[key] || source === "hero") choose(key, value, source);
      }
      const link = target.closest<HTMLAnchorElement>("a[data-action]");
      if (link) {
        const owner = link.closest<HTMLElement>("[data-place]");
        const placement =
          owner &&
          owner === contactBar &&
          window.matchMedia("(min-width: 841px)").matches
            ? "desktop_bar"
            : owner
              ? owner.dataset.place!
              : "page";
        track(events[link.dataset.action!], placement);
      }
      if (menu && !menu.contains(target)) toggleMenu(false);
    },
    { signal }
  );

  $("tv-type")!.addEventListener(
    "change",
    (e) =>
      choose("tv", Number((e.target as HTMLSelectElement).value), "estimate"),
    { signal }
  );
  $("choices")!.addEventListener(
    "change",
    (e) => {
      const t = e.target as HTMLInputElement;
      if (t.name === "plan") choose("index", Number(t.value), "estimate");
    },
    { signal }
  );

  copyBtn.addEventListener(
    "click",
    async () => {
      const version = ++revision;
      const msg = message(quote(s));
      try {
        await navigator.clipboard.writeText(msg);
      } catch {
        if (version !== revision) return;
        copyBtn.removeAttribute("data-copied");
        copyLabel.textContent = initialLabel;
        copyIcon.setAttribute("href", "#copy-icon");
        note.textContent =
          "Sao chép tin nhắn bên dưới, rồi bấm “Nhắn Zalo” để dán và gửi.";
        fallback.value = msg;
        fallback.hidden = false;
        fallback.focus({ preventScroll: true });
        fallback.select();
        fallback.setSelectionRange(0, msg.length);
        $("copy-box")!.scrollIntoView({ block: "nearest" });
        return;
      }
      if (version !== revision) return;
      fallback.hidden = true;
      copyBtn.dataset.copied = "true";
      copyLabel.textContent = "Đã sao chép tin nhắn";
      copyIcon.setAttribute("href", "#ok");
      note.textContent =
        "Bấm “Nhắn Zalo”, dán tin nhắn, thêm địa chỉ rồi gửi.";
      $("copy-box")!.scrollIntoView({ block: "nearest" });
      track("copy_wifi_question", "estimate");
    },
    { signal }
  );

  function refreshPosition() {
    if (!header || !navLinks.length) return;
    const top = header.offsetHeight;
    const active = sections.reduce(
      (last, section, i) =>
        section.getBoundingClientRect().top <= top + 105 ? i : last,
      0
    );
    const bottom =
      window.scrollY > 40 &&
      window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 12;
    navLinks.forEach((link, i) => {
      if (i === (bottom ? sections.length - 1 : active)) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let pending = false;
  function scheduleUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      refreshPosition();
      pending = false;
    });
  }

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 940) toggleMenu(false);
      scheduleUpdate();
    },
    { signal, passive: true }
  );
  window.addEventListener("scroll", scheduleUpdate, {
    signal,
    passive: true,
  });
  window.addEventListener(
    "pageshow",
    () => {
      draw();
      refreshPosition();
    },
    { signal }
  );
  document
    .querySelectorAll(".lpb details")
    .forEach((el) =>
      el.addEventListener("toggle", scheduleUpdate, { signal })
    );
  draw();
  refreshPosition();

  return () => ac.abort();
}
