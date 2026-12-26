// ULOAURA: screens and navigation

(function () {
  var app = document.getElementById("app");

  var LOGO = `<svg viewBox="0 0 24 24" fill="none" stroke="#9a7b3f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V10a6 6 0 0 1 12 0v11"/><path d="M9.5 21v-7a2.5 2.5 0 0 1 5 0v7"/></svg>`;

  var ICON_SUN = `<svg viewBox="0 0 24 24" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>`;
  var ICON_USERS = `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5a5 5 0 0 1 4.5 5.5"/></svg>`;
  var ICON_TREND = `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>`;

  var ART = `<svg viewBox="0 0 400 300" role="img" aria-label="An arched window with a hanging lamp and a small table">
    <rect x="30" y="10" width="340" height="280" rx="22" style="fill:var(--surface);stroke:var(--border)"/>
    <path d="M130 270V125a70 70 0 0 1 140 0V270Z" style="fill:var(--surface-soft);stroke:var(--gold);stroke-width:2"/>
    <path d="M152 270V128a48 48 0 0 1 96 0V270Z" style="fill:var(--bg);stroke:var(--border)"/>
    <line x1="200" y1="82" x2="200" y2="112" style="stroke:var(--gold);stroke-width:2"/>
    <path d="M184 128a16 16 0 0 1 32 0Z" style="fill:var(--gold)"/>
    <rect x="105" y="218" width="190" height="8" rx="4" style="fill:var(--gold);opacity:.7"/>
    <rect x="125" y="226" width="5" height="44" style="fill:var(--gold);opacity:.7"/>
    <rect x="270" y="226" width="5" height="44" style="fill:var(--gold);opacity:.7"/>
    <path d="M168 218c-6-16 0-26 8-26s14 10 8 26Z" style="fill:var(--surface);stroke:var(--gold)"/>
    <path d="M176 194c-8-14-14-18-20-20M176 194c4-14 10-20 18-24" style="stroke:var(--gold);fill:none"/>
    <rect x="215" y="208" width="50" height="10" rx="2" style="fill:var(--surface);stroke:var(--gold)"/>
  </svg>`;

  var TITLES = {
    signin: "Sign In",
    create: "Create Account",
    explore: "Preview Workspace",
    membership: "Membership",
    routines: "Routines",
    family: "Family",
    progress: "Progress",
    dashboard: "Dashboard"
  };

  function topbar(button) {
    return `<header class="topbar"><div class="brand"><span class="brand-mark">${LOGO}</span>ULOAURA</div>${button}</header>`;
  }

  function feature(icon, title, text, go, linkText) {
    return `<div class="card feature">
      <div class="feature-icon">${icon}</div>
      <h3>${title}</h3>
      <p class="muted">${text}</p>
      <a class="link" href="#" data-go="${go}">${linkText} &rarr;<a>
    </div>`;
  }

  function welcome() {
    return topbar(`<button class="btn btn-small" data-go="signin">Sign In</button>`) + `
    <section class="hero">
      <p class="eyebrow">Household Organization &amp; Daily Rhythm</p>
      <h1>A calm, welcoming system for your home.</h1>
      <p class="lead">ULOAURA helps individuals and families coordinate daily responsibilities, build steady morning and evening routines, and see household progress at a glance&mdash;designed to feel effortless from day one.</p>
      <div class="hero-actions">
        <button class="btn btn-block" data-go="create">Get Started &rarr;</button>
        <button class="btn btn-secondary btn-block" data-go="explore">Explore Preview Workspace</button>
      </div>
      <p class="hero-note">Mobile-first web experience &middot; Free &amp; Premium ready</p>
        </section>

    <div class="aura-welcome">
      <img src="/images/Aura.png" alt="Aura, your ULOAURA magical companion" data-aura-greet>
      <div class="aura-message">
        <strong>Hello, I'm Aura! 🦋</strong>
        <p>Let's make your home happier together.</p>
      </div>
    </div>

    <div class="illustration">${ART}</div>
    <section class="band"><div class="inner">
      <h2>Designed for real households, without technical clutter</h2>
      <p class="muted">Every view is built around clear typography, gentle warm tones, and straightforward actions anyone in the family can use comfortably.</p>
      ${feature(ICON_SUN, "Daily &amp; Weekly Routines", "Group morning resets, evening wind-downs, and weekend laundry rhythms into calm, repeatable steps.", "routines", "Preview routines")}
      ${feature(ICON_USERS, "Shared Family Coordination", "Organize rooms, assign household tasks fairly across members, and keep everyone aligned without constant reminders.", "family", "Preview family directory")}
      ${feature(ICON_TREND, "Gentle Progress Tracking", "Follow weekly consistency and completed tasks by room or member so your household rhythm feels rewarding.", "progress", "Preview progress")}
    </div></section>
    <section class="section"><div class="inner">
      <h2>Simple membership built to grow with your home</h2>
      <p class="muted">Start free for everyday essentials, with Premium Sanctuary planned for larger households and multi-home coordination via Paystack.</p>
      <div class="card plan">
        <p class="eyebrow small">For individuals &amp; small households getting started</p>
        <div class="plan-head"><h3>Free Home</h3><strong>$0</strong></div>
        <p class="muted small">Free forever</p>
        <ul>
          <li>1 household workspace</li>
          <li>Up to 3 family members</li>
          <li>Up to 5 active daily or weekly routines</li>
          <li>7-day household progress summary</li>
        </ul>
        <button class="btn btn-secondary btn-block" data-go="create">Start with Free Home</button>
      </div>
      <div class="card plan plan-premium">
        <p class="eyebrow small">For busy families &amp; multi-zone households</p>
        <div class="plan-head"><h3>Premium Sanctuary</h3><span class="small">Planned Subscription</span></div>
        <p class="muted small">Monthly or annual via Paystack</p>
        <ul>
          <li>Unlimited households &amp; guest spaces</li>
          <li>Unlimited family members &amp; role permissions</li>
          <li>Unlimited routines with custom seasonal cadences</li>
          <li>90-day consistency insights &amp; shared templates</li>
        </ul>
        <button class="btn btn-block" data-go="membership">View Membership Structure</button>
      </div>
    </div></section>
    <footer class="footer">
      <div class="brand"><span class="brand-mark">${LOGO}</span>ULOAURA </div>
      <a class="link" href="#" data-go="signin">Sign In</a>
      <a class="link" href="#" data-go="dashboard">Preview Dashboard</a>
      <a class="link" href="#" data-go="membership">Membership Plans</a>
    </footer>`;
  }

  function placeholder(route) {
    var title = TITLES[route] || "This screen";
    return topbar("") + `<main class="page">
      <p class="eyebrow">Coming next</p>
      <h1 style="font-size:32px;margin:6px 0 12px;">${title}</h1>
      <p class="muted">We will build this screen soon.</p>
      <p style="margin-top:20px;"><button class="btn btn-secondary" data-go="welcome">&larr; Back to Welcome</button></p>
    </main>`;
  }
function dashboard() {
  return topbar("") + `<main class="page">

    <section class="card card-soft">
      <p class="eyebrow">YOUR HOME, IN HARMONY</p>
      <h1 style="font-size:32px;margin:8px 0;">
        Welcome home! 💛
      </h1>
      <p class="muted">
        Let's make today a beautiful and productive day.
      </p>
    </section>

    <div class="aura-welcome">
      <img src="/images/Aura.png"
           alt="Aura, your ULOAURA magical companion"
           data-aura-greet>
      <div class="aura-message">
        <strong>Hello, lovely! 🦋</strong>
        <p>I'm here to help make your home happier.</p>
      </div>
    </div>

    <section style="margin-top:28px;">
      <p class="eyebrow">YOUR HOUSEHOLD</p>
      <h2 style="font-size:26px;margin:6px 0 16px;">
        Today's Overview
      </h2>

      <div class="card">
        <h3>Today's Tasks</h3>
        <p class="muted">Your household tasks will appear here.</p>
      </div>

      <div class="card" style="margin-top:12px;">
        <h3>Daily Routines</h3>
        <p class="muted">Your morning, afternoon and evening routines.</p>
      </div>

      <div class="card" style="margin-top:12px;">
        <h3>Family Activity</h3>
        <p class="muted">See how everyone is contributing.</p>
      </div>
    </section>

    <section style="margin-top:28px;">
      <p class="eyebrow">YOUR PROGRESS</p>
      <div class="card card-soft">
        <h3>Every little step counts! ✨</h3>
        <p class="muted">
          Your household progress will appear here.
        </p>
      </div>
    </section>

  </main>`;
}
  var screens = {
  welcome: welcome,
  dashboard: dashboard
};

  function render() {
    var route = (location.hash || "#/welcome").replace("#/", "");
    app.innerHTML = screens[route] ? screens[route]() : placeholder(route);
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-go]");
    if (!el) return;
    e.preventDefault();
    location.hash = "#/" + el.getAttribute("data-go");
  });
// Aura's greetings
var auraGreetings = [
  "Hello again, lovely! Ready to make your home happier? 💛",
  "You're doing amazing! I'm right here to help. 🦋",
  "A little progress every day makes a beautiful home! ✨",
  "Shall we make today a lovely and productive day? 🌸",
  "Welcome home! Let's make magic happen together! 💕"
];

var auraGreetingIndex = 0;

document.addEventListener("click", function (e) {
  var aura = e.target.closest("[data-aura-greet]");
  if (!aura) return;

  var message = document.querySelector(".aura-message p");
  if (!message) return;

  message.textContent = auraGreetings[auraGreetingIndex];

  auraGreetingIndex =
    (auraGreetingIndex + 1) % auraGreetings.length;
});
  window.addEventListener("hashchange", render);
  render();
})();
