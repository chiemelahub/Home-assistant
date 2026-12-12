// Home Assistant: Appearance panel (theme and motion) and gentle reveal effects

(function () {
  var THEME_KEY = "ha-theme";
  var MOTION_KEY = "ha-motion";
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var COLORS = { light: "#FBF7F0", dark: "#16120E" };
  var phoneDark = window.matchMedia("(prefers-color-scheme: dark)");
  var phoneReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function read(key, allowed) {
    try {
      var v = localStorage.getItem(key);
      return allowed.indexOf(v) > -1 ? v : "auto";
    } catch (e) {
      return "auto";
    }
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  var theme = read(THEME_KEY, ["auto", "light", "dark"]);
  var motion = read(MOTION_KEY, ["auto", "reduce", "full"]);

  function motionOn() {
    if (motion === "reduce") return false;
    if (motion === "full") return true;
    return !phoneReduce.matches;
  }

  function applyTheme() {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    var isDark = theme === "dark" || (theme === "auto" && phoneDark.matches);
    if (meta) meta.setAttribute("content", isDark ? COLORS.dark : COLORS.light);
  }

  function applyMotion() {
    if (motion === "reduce" || motion === "full") {
      root.setAttribute("data-motion", motion);
    } else {
      root.removeAttribute("data-motion");
    }
  }

  var css =
    ".ha-fab{position:fixed;right:16px;bottom:16px;z-index:30;width:48px;height:48px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--text);display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(42,33,28,.18);transition:transform .15s}" +
    ".ha-fab:active{transform:scale(.94)}" +
    ".ha-fab svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}" +
    ".ha-panel{position:fixed;right:16px;bottom:76px;z-index:30;width:min(320px,calc(100vw - 32px));background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:22px;padding:18px;box-shadow:0 14px 40px rgba(42,33,28,.22);font-family:var(--font-body)}" +
    ".ha-panel[hidden]{display:none}" +
    ".ha-panel h2{font-size:20px;margin:0 0 4px}" +
    ".ha-panel h3{font:600 13px var(--font-body);color:var(--muted);margin:14px 0 8px}" +
    ".ha-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}" +
    ".ha-seg button{min-height:44px;border-radius:12px;border:1px solid var(--border);background:var(--bg);color:var(--text);font:500 13px var(--font-body);cursor:pointer}" +
    '.ha-seg button[aria-pressed="true"]{background:var(--button);color:var(--button-text);border-color:var(--button)}';

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var fab = document.createElement("button");
  fab.type = "button";
  fab.className = "ha-fab";
  fab.setAttribute("aria-label", "Appearance");
  fab.setAttribute("aria-expanded", "false");
  fab.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" style="fill:currentColor"/></svg>';

  var panel = document.createElement("div");
  panel.className = "ha-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Appearance");
  panel.innerHTML =
    "<h2>Appearance</h2>" +
    "<h3>Theme</h3>" +
    '<div class="ha-seg" data-group="theme">' +
    '<button type="button" data-v="auto">Auto</button>' +
    '<button type="button" data-v="light">Light</button>' +
    '<button type="button" data-v="dark">Dark</button></div>' +
    "<h3>Motion</h3>" +
    '<div class="ha-seg" data-group="motion">' +
    '<button type="button" data-v="auto">Follow phone</button>' +
    '<button type="button" data-v="reduce">Reduce</button>' +
    '<button type="button" data-v="full">Full</button></div>' +
    '<p style="color:var(--muted);margin:12px 0 0;font-size:12px">Reduce turns off most movement. Follow phone uses your phone setting.</p>';

  function sync() {
    var buttons = panel.querySelectorAll("button[data-v]");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var group = b.parentNode.getAttribute("data-group");
      var current = group === "theme" ? theme : motion;
      b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === current));
    }
  }

  function closePanel() {
    panel.hidden = true;
    fab.setAttribute("aria-expanded", "false");
  }

  fab.addEventListener("click", function () {
    panel.hidden = !panel.hidden;
    fab.setAttribute("aria-expanded", String(!panel.hidden));
  });

  panel.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-v]");
    if (!b) return;
    var group = b.parentNode.getAttribute("data-group");
    var value = b.getAttribute("data-v");
    if (group === "theme") {
      theme = value;
      write(THEME_KEY, value);
      applyTheme();
    } else {
      motion = value;
      write(MOTION_KEY, value);
      applyMotion();
      enhance();
    }
    sync();
  });

  document.addEventListener("click", function (e) {
    if (!panel.hidden && !panel.contains(e.target) && !fab.contains(e.target)) closePanel();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePanel();
  });

  phoneDark.addEventListener("change", applyTheme);

  var reveal = null;

  function swing() {
    var ill = document.querySelector("#app .illustration");
    if (!ill || !motionOn()) return;
    ill.classList.remove("ha-swing");
    void ill.offsetWidth;
    ill.classList.add("ha-swing");
    setTimeout(function () { ill.classList.remove("ha-swing"); }, 2600);
  }

  function enhance() {
    if (reveal) {
      reveal.disconnect();
      reveal = null;
    }
    var animate = motionOn() && "IntersectionObserver" in window;
    if (animate) {
      reveal = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("ha-in");
            reveal.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
    }
    var targets = document.querySelectorAll("#app .feature, #app .plan, #app .band h2, #app .section h2");
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      el.classList.add("ha-reveal");
      if (animate && !el.classList.contains("ha-in")) {
        reveal.observe(el);
      } else {
        el.classList.add("ha-in");
      }
    }
    var ill = document.querySelector("#app .illustration");
    if (ill && animate) {
      var once = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          swing();
          once.disconnect();
        }
      }, { threshold: 0.5 });
      once.observe(ill);
    }
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#app .illustration")) swing();
  });

  var app = document.getElementById("app");
  if (app) new MutationObserver(enhance).observe(app, { childList: true });

  document.body.appendChild(fab);
  document.body.appendChild(panel);
  applyTheme();
  applyMotion();
  sync();
  enhance();
})();
