/* =====================================================
   GREENHAND · 全站公共脚本
   包含：导航、询价单状态管理（localStorage）、
   Toast、滚动渐显、页脚注入、表单处理
   ===================================================== */
(function() {
  "use strict";

  /* ---------- 工具 ---------- */
  function $ (sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$ (sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /* ---------- 询价单（localStorage 持久化） ---------- */
  const QUOTE_KEY = "greenhand_quote_v1";
  const Quote = {
    get() {
      try {
        return JSON.parse(localStorage.getItem(QUOTE_KEY)) || [];
      } catch(e) { return []; }
    },
    save(items) {
      localStorage.setItem(QUOTE_KEY, JSON.stringify(items));
      this.updateBadge();
      window.dispatchEvent(new CustomEvent("quote:changed", { detail: items }));
    },
    add(item) {
      const items = this.get();
      // 相同产品 + 相同配置合并数量
      const key = item.id + "|" + JSON.stringify(item.config || {});
      const existing = items.find(i => i.key === key);
      if (existing) {
        existing.qty += item.qty || 1;
      } else {
        items.push(Object.assign({ key }, item));
      }
      this.save(items);
      return items;
    },
    updateQty(key, qty) {
      const items = this.get();
      const it = items.find(i => i.key === key);
      if (it) {
        it.qty = Math.max(1, qty);
        this.save(items);
      }
    },
    remove(key) {
      this.save(this.get().filter(i => i.key !== key));
    },
    clear() {
      this.save([]);
    },
    count() {
      return this.get().reduce((s, i) => s + i.qty, 0);
    },
    total() {
      return this.get().reduce((s, i) => s + i.qty * (i.price || 0), 0);
    },
    updateBadge() {
      const badge = $("#cartBadge");
      if (!badge) return;
      const n = this.count();
      if (n > 0) {
        badge.textContent = "询价单 " + n;
        badge.classList.add("show");
      } else {
        badge.classList.remove("show");
      }
    }
  };
  window.GHQuote = Quote;

  /* ---------- 初始化：导航状态 ---------- */
  function initNav() {
    const nav = $("#nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 移动端汉堡菜单
    const burger = $(".nav-burger");
    const links = $(".nav-links");
    if (burger && links) {
      burger.addEventListener("click", () => {
        burger.classList.toggle("open");
        links.classList.toggle("open");
      });
      $$("a", links).forEach(a => a.addEventListener("click", () => {
        burger.classList.remove("open");
        links.classList.remove("open");
      }));
    }

    // 高亮当前页导航
    const current = location.pathname.split("/").pop() || "index.html";
    const map = {
      "index.html": "home",
      "products.html": "products",
      "configurator.html": "configurator",
      "about.html": "about",
      "contact.html": "contact",
      "quote.html": "quote"
    };
    const activeKey = map[current];
    $$(".nav-links a").forEach(a => {
      if (a.dataset.page === activeKey) a.classList.add("active");
    });
  }

  /* ---------- Toast ---------- */
  function showToast(msg, duration) {
    let toast = $("#toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.id = "toast";
      toast.innerHTML = '<span class="tick">✓</span><span class="toast-msg"></span>';
      document.body.appendChild(toast);
    }
    $(".toast-msg", toast).textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), duration || 3000);
  }
  window.GHToast = showToast;

  /* ---------- 滚动渐显 ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("in"));
      return;
    }
    const ob = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          ob.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => ob.observe(el));
  }

  /* ---------- 页脚注入（统一多页页脚） ---------- */
  function injectFooter() {
    if (document.getElementById("siteFooter")) return;
    const footer = document.createElement("footer");
    footer.id = "siteFooter";
    footer.innerHTML = `
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo"><span class="dot"></span>GREENHAND</div>
          <p>独立硬件设计工作室，专注嵌入式与电子产品的设计、制造与定制。</p>
        </div>
        <div class="footer-col">
          <h4>产品</h4>
          <ul>
            <li><a href="products.html?cat=env">环境监测</a></li>
            <li><a href="products.html?cat=daq">数据采集</a></li>
            <li><a href="configurator.html">产品选型器</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>支持</h4>
          <ul>
            <li><a href="contact.html">联系我们</a></li>
            <li><a href="about.html">关于我</a></li>
            <li><a href="contact.html#faq">常见问题</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>联系</h4>
          <ul>
            <li><a href="mailto:2437276194@qq.com">2437276194@qq.com</a></li>
            <li><a href="quote.html">我的询价单</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-inner">
          <div class="footer-copy">© 2026 GREENHAND · <span class="mono">MADE WITH CARE IN WORKSHOP</span></div>
          <div class="footer-links" style="display:flex;gap:16px">
            <a href="products.html" style="font-size:12px;color:var(--muted);text-decoration:none">产品</a>
            <a href="about.html" style="font-size:12px;color:var(--muted);text-decoration:none">关于</a>
            <a href="contact.html" style="font-size:12px;color:var(--muted);text-decoration:none">联系</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(footer);
  }

  /* ---------- 产品卡片渲染 ---------- */
  function renderProductCards(products, container, opts) {
    opts = opts || {};
    const grid = typeof container === "string" ? $(container) : container;
    if (!grid) return;
    if (!products.length) {
      grid.innerHTML = `<div class="empty"><div class="e-icon">🔍</div><p>没有找到匹配的产品，试试调整筛选条件。</p></div>`;
      return;
    }
    grid.innerHTML = products.map(p => `
      <a href="product.html?slug=${p.slug}" class="product-card reveal">
        <div class="pc-img ${p.imageClass}">
          <div class="pc-chip ${p.chipClass}"></div>
        </div>
        <div class="pc-body">
          <div class="pc-tag-row">${p.tags.map((t, i) => `<span class="tag ${p.tagsClass[i] || 'green'}">${t}</span>`).join("")}</div>
          <div class="pc-name">${p.name}</div>
          <div class="pc-desc">${p.desc}</div>
          <div class="pc-foot">
            <span class="pc-price"><span class="unit">¥</span>${p.price} <span class="unit">起</span></span>
            <span class="pc-link">查看详情 <span class="arrow">→</span></span>
          </div>
        </div>
      </a>
    `).join("");
    // 重新触发渐显
    initReveal();
  }
  window.GHRenderCards = renderProductCards;

  /* ---------- 通用表单处理（联系 / 询价提交 → Web3Forms） ---------- */
  function handleForm(form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      // 蜜罐防垃圾：机器人填了隐藏字段则静默丢弃
      const botcheck = form.querySelector("input[name='botcheck']");
      if (botcheck && botcheck.checked) return;

      const btn = form.querySelector("button[type='submit']");
      const success = form.querySelector(".form-success");
      const originalText = btn ? btn.textContent : "";

      function setLoading(loading) {
        if (!btn) return;
        btn.disabled = loading;
        btn.textContent = loading ? "提交中…" : originalText;
      }

      setLoading(true);

      const data = new FormData(form);

      // 若带出询价单内容，追加到 message 末尾
      try {
        const items = JSON.parse(localStorage.getItem("greenhand_quote_v1")) || [];
        if (items.length) {
          const list = items.map(it => {
            const cfg = Object.keys(it.config || {}).map(k => `${k}：${it.config[k]}`).join("，");
            return `【${it.name}】${cfg} × ${it.qty}（估算 ¥${it.price * it.qty}）`;
          }).join("\n");
          const msg = (data.get("message") || "").trim();
          data.set("message", msg ? msg + "\n\n—— 询价单 ——\n" + list : "—— 询价单 ——\n" + list);
        }
      } catch(e) {}

      fetch(form.action, {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" }
      })
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(result => {
        if (result && result.success === false) throw new Error(result.message || "发送失败");
        // 发送成功：显示成功界面，清空询价单
        if (success) {
          form.style.display = "none";
          success.classList.add("show");
          try {
            localStorage.removeItem("greenhand_quote_v1");
            localStorage.removeItem("greenhand_pending_submit");
          } catch(e2) {}
          Quote.updateBadge();
        } else {
          showToast("提交成功，24 小时内回复您！");
          form.reset();
        }
      })
      .catch(err => {
        // 发送失败：保留表单内容，提示重试
        showToast("发送失败，请稍后重试或直接发邮件到 2437276194@qq.com", 5000);
      })
      .finally(() => {
        setLoading(false);
      });
    });
  }

  /* ---------- 首页产品卡片（若存在） ---------- */
  function initHomeProducts() {
    const grid = $("#homeProductGrid");
    if (!grid) return;
    renderProductCards(window.PRODUCTS.slice(0, 3), grid);
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    Quote.updateBadge();
    initNav();
    initReveal();
    injectFooter();
    initHomeProducts();
    $$("form[data-ajax]").forEach(handleForm);
    window.addEventListener("quote:changed", () => {});
  });
})();