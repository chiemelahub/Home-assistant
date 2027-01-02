// ULOAURA — corrected mobile interface
// Front-end demo only. Real accounts, payments, cloud sync and notifications
// require secure backend services before launch.

(function () {
  "use strict";

  var app = document.getElementById("app");
  if (!app) {
    console.error("ULOAURA: Could not find an element with id='app'.");
    return;
  }

  var STORAGE_KEY = "uloaura-demo-data-v1";
  var DEFAULT_DATA = {
    tasks: [
      { id: 1, title: "Make the beds", area: "Bedrooms", done: false },
      { id: 2, title: "Tidy the living room", area: "Living room", done: false },
      { id: 3, title: "Wash the dishes", area: "Kitchen", done: false }
    ],
    routines: [
      { id: 1, title: "Morning reset", time: "Morning", done: false },
      { id: 2, title: "Afternoon tidy-up", time: "Afternoon", done: false },
      { id: 3, title: "Evening wind-down", time: "Evening", done: false }
    ],
    family: [
      { id: 1, name: "Household member", role: "Family member" }
    ]
  };

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z"/></svg>',
    routines: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    family: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5a5 5 0 0 1 4.5 5.5"/></svg>',
    progress: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V10h5v10M10 20V4h5v16M17 20v-7h5v7"/></svg>',
    profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
  };

  var data = loadData();

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function loadData() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.tasks) &&
          Array.isArray(saved.routines) && Array.isArray(saved.family)) {
        return saved;
      }
    } catch (error) {
      console.warn("ULOAURA: Saved demo data could not be read.", error);
    }
    return cloneDefaults();
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn("ULOAURA: Changes could not be saved on this device.", error);
    }
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function addStyles() {
    if (document.getElementById("uloaura-interface-styles")) return;

    var style = document.createElement("style");
    style.id = "uloaura-interface-styles";
    style.textContent = `
      :root {
        --ua-bg: var(--bg, #fbf8f2);
        --ua-surface: var(--surface, #fffdf9);
        --ua-soft: var(--surface-soft, #f3ecdf);
        --ua-text: var(--text, #29251f);
        --ua-muted: var(--muted, #81796d);
        --ua-gold: var(--gold, #ad8950);
        --ua-border: var(--border, #e8dfd1);
        --ua-shadow: var(--shadow, 0 8px 24px rgba(55,42,25,.06));
      }
      #app { color:var(--ua-text); min-height:100vh; background:var(--ua-bg); }
      #app * { box-sizing:border-box; }
      .ua-shell { max-width:760px; margin:0 auto; padding-bottom:100px; }
      .ua-top { position:sticky; top:0; z-index:20; display:flex; align-items:center; 
      justify-content:space-between; padding:12px 18px; background:var(--ua-bg);
        border-bottom:1px solid var(--ua-border); }
      .ua-brand { display:flex; align-items:center; gap:9px; font-size:21px;
        font-weight:700; letter-spacing:.04em; }
      .ua-brand-mark { width:36px; height:36px; display:grid; place-items:center;
        border-radius:12px; background:var(--ua-soft); color:var(--ua-gold); }
      .ua-brand-mark svg { width:22px; height:22px; fill:none; stroke:currentColor;
        stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
      .ua-content { padding:20px 18px 28px; }
      .ua-page-intro { margin:4px 0 22px; }
      .ua-eyebrow { color:var(--ua-gold); font-size:10px; font-weight:800;
        letter-spacing:.14em; text-transform:uppercase; }
       
      .ua-page-intro h1, .ua-welcome-hero h1 { font-size:clamp(29px,7vw,39px);
              line-height:1.12; margin:8px 0 10px; }
      .ua-page-intro p, .ua-muted { color:var(--ua-muted); line-height:1.6; }
      .ua-card { padding:17px; margin:0 0 12px; border:1px solid var(--ua-border);
        border-radius:20px; background:var(--ua-surface); box-shadow:var(--ua-shadow); }
      .ua-card h2, .ua-card h3 { margin-top:0; }
      .ua-row { display:flex; align-items:center; justify-content:space-between; gap:12px; }
      .ua-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:11px; }
      .ua-stat span { display:block; color:var(--ua-muted); font-size:12px; }
      .ua-stat strong { display:block; margin:7px 0 2px; font-size:28px; }
      .ua-stat small { color:var(--ua-muted); }
      .ua-pill { display:inline-block; padding:6px 10px; border-radius:99px;
        background:var(--ua-soft); color:var(--ua-gold); font-size:11px; font-weight:800; }
      .ua-btn { display:inline-flex; justify-content:center; align-items:center; gap:7px;
        min-height:42px; padding:10px 15px; border:1px solid var(--ua-gold);
        border-radius:12px; background:var(--ua-gold); color:#fff; font-weight:700;
        font-size:13px; text-decoration:none; cursor:pointer; }
      .ua-btn.secondary { background:var(--ua-surface); color:var(--ua-text);
        border-color:var(--ua-border); }
      .ua-btn.small { min-height:34px; padding:7px 11px; font-size:12px; }
      .ua-btn.full { width:100%; }
      .ua-section-head { display:flex; align-items:center; justify-content:space-between;
        gap:10px; margin:24px 0 12px; }
      .ua-section-head h2 { margin:0; font-size:21px; }
      .ua-greeting { padding:22px; border-radius:24px; background:linear-gradient(135deg,var(--ua-soft),var(--ua-surface));
        border:1px solid var(--ua-border); }
      .ua-greeting h1 { margin:8px 0; font-size:31px; line-height:1.12; }
      .ua-aura { display:flex; align-items:center; gap:12px; margin:15px 0; }
      .ua-aura img { width:96px; height:96px; object-fit:contain; animation:ua-float 3s ease-in-out infinite; }
      .ua-aura-fallback { width:82px; height:82px; display:grid; place-items:center;
        flex:0 0 82px; border-radius:50%; background:var(--ua-soft); font-size:38px; }
      .ua-bubble { flex:1; min-width:0; padding:13px; border:1px solid var(--ua-border);
        border-radius:17px; background:var(--ua-surface); box-shadow:var(--ua-shadow); }
      .ua-bubble strong { color:var(--ua-gold); }
      .ua-bubble p { margin:5px 0 0; color:var(--ua-muted); font-size:13px; line-height:1.5; }
      @keyframes ua-float {
  0%, 100% {
    transform: translateY(0) rotate(-2deg);
  }
  50% {
    transform: translateY(-10px) rotate(2deg) scale(1.03);
  }
}
      .ua-progress { height:10px; margin:12px 0; overflow:hidden; border-radius:99px; background:var(--ua-soft); }
      .ua-progress span { display:block; height:100%; border-radius:99px; background:var(--ua-gold); transition:width .3s; }
      .ua-task { display:flex; align-items:center; gap:10px; padding:12px 0; border-bottom:1px solid var(--ua-border); }
      .ua-task:last-child { border-bottom:0; }
      .ua-task input { width:20px; height:20px; accent-color:var(--ua-gold); flex:0 0 auto; }
      .ua-task-text { flex:1; min-width:0; }
      .ua-task-text small { display:block; margin-top:3px; color:var(--ua-muted); }
      .ua-done { text-decoration:line-through; color:var(--ua-muted); }
      .ua-form { display:grid; gap:10px; margin-top:12px; }
      .ua-input { width:100%; min-height:44px; padding:11px 12px; border:1px solid var(--ua-border);
        border-radius:11px; background:var(--ua-surface); color:var(--ua-text); font:inherit; }
      .ua-delete { border:0; background:transparent; color:#a45e50; font-size:22px; cursor:pointer; }
      .ua-avatar { width:46px; height:46px; display:grid; place-items:center; flex:0 0 auto;
        border-radius:50%; background:var(--ua-soft); color:var(--ua-gold); font-size:20px; font-weight:700; }
      .ua-routine-time { color:var(--ua-gold); font-size:11px; font-weight:800; text-transform:uppercase; }
      .ua-bottom { position:fixed; z-index:30; bottom:0; left:0; right:0; display:flex;
        justify-content:center; padding:8px 5px max(8px,env(safe-area-inset-bottom));
        background:var(--ua-surface); border-top:1px solid var(--ua-border); }
      .ua-nav { width:min(760px,100%); display:grid; grid-template-columns:repeat(5,1fr); gap:2px; }
      .ua-nav button { display:flex; flex-direction:column; align-items:center; gap:4px;
        padding:5px 2px; border:0; background:transparent; color:var(--ua-muted);
        font:11px inherit; cursor:pointer; }
      .ua-nav button.active { color:var(--ua-gold); font-weight:800; }
      .ua-nav svg { width:21px; height:21px; fill:none; stroke:currentColor; stroke-width:1.7;
        stroke-linecap:round; stroke-linejoin:round; }
      .ua-welcome-hero { padding:25px 5px 12px; }
      .ua-welcome-art { margin:18px 0; padding:18px; border:1px solid var(--ua-border);
        border-radius:22px; background:var(--ua-soft); text-align:center; font-size:54px; }
      .ua-feature-list { display:grid; gap:10px; }
      .ua-feature-item { padding:15px; border:1px solid var(--ua-border); border-radius:16px; background:var(--ua-surface); }
      .ua-empty { padding:18px; text-align:center; color:var(--ua-muted); }
      .ua-note { padding:12px; border-radius:13px; background:var(--ua-soft); color:var(--ua-muted); font-size:12px; line-height:1.5; }
      @media (min-width:600px) { .ua-content { padding:26px; } .ua-grid.ua-four { grid-template-columns:repeat(4,minmax(0,1fr)); } }
      @media (prefers-reduced-motion:reduce) { .ua-aura img { animation:none; } }
    `;
    document.head.appendChild(style);
  }

  function topbar(action) {
    return '<header class="ua-top"><div class="ua-brand"><span class="ua-brand-mark">' +
      '<svg viewBox="0 0 24 24"><path d="M6 21V10a6 6 0 0 1 12 0v11M9.5 21v-7a2.5 2.5 0 0 1 5 0v7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '</span>ULOAURA</div>' + (action || '<span class="ua-pill">Your happy home</span>') + '</header>';
  }

  function aura(message) {
  if (!window.uaAuraTapReady) {
    window.uaAuraTapReady = true;

    document.addEventListener('click', function(event) {
      var companion = event.target.closest('.ua-aura');

      if (!companion) return;

      var bubble = companion.querySelector('.ua-bubble p');
      if (!bubble) return;

      var messages = [
        "I'm Aura! Let's make today feel a little lighter.",
        "You're doing wonderfully. Remember, little steps count!",
        "Welcome home! I'm happy you're here.",
        "Need a little help? I'm right here beside you.",
        "Every little effort makes your home more beautiful.",
        "Let's make something lovely happen today!",
        "Don't forget to celebrate your small victories!"
      ];

      var current = Number(
        companion.getAttribute('data-aura-message') || 0
      );

      var next = (current + 1) % messages.length;

      companion.setAttribute('data-aura-message', next);
      bubble.textContent = messages[next];
    });
  }

  return '<div class="ua-aura" style="cursor:pointer" data-aura-message="0">' +
    '<img src="/images/Aura.png" alt="Aura, your ULOAURA companion" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\';">' +
    '<span class="ua-aura-fallback" style="display:none" aria-hidden="true">🦋</span>' +
    '<div class="ua-bubble"><strong>Hello, lovely!</strong><p>' + escapeHTML(message) + '</p></div>' +
    '</div>';
  }

  function nav(active) {
    var items = [
      ["dashboard", "Home", "home"],
      ["routines", "Routines", "routines"],
      ["family", "Family", "family"],
      ["progress", "Progress", "progress"],
      ["profile", "Profile", "profile"]
    ];
    return '<div class="ua-bottom"><nav class="ua-nav" aria-label="Main navigation">' +
      items.map(function (item) {
        return '<button type="button" class="' + (active === item[0] ? "active" : "") +
          '" data-go="' + item[0] + '">' + ICONS[item[2]] + '<span>' + item[1] + '</span></button>';
      }).join("") + '</nav></div>';
  }

  function shell(content, active, action) {
    return topbar(action) + '<div class="ua-shell"><main class="ua-content">' +
      content + '</main></div>' + (active === "welcome" ? "" : nav(active));
  }
    function welcome() {
    return '<section class="ua-welcome-hero">' +
      '<div class="ua-eyebrow">HOUSEHOLD ORGANISATION & DAILY RHYTHM</div>' +
      '<h1>A calmer, happier home starts with little steps.</h1>' +
      '<p class="ua-muted">Bring family routines, household tasks and everyday responsibilities together in one welcoming space.</p>' +
      '<div class="ua-welcome-art" aria-hidden="true">⌂ ✧ 🦋</div>' +
      '<button class="ua-btn full" data-go="dashboard">Enter ULOAURA →</button>' +
      '<p class="ua-note" style="margin-top:14px">A thoughtful home for all. Start with the free preview workspace.</p>' +
      '</section>' +
      aura("I'm Aura! I'll be cheering you on as you create a happier home.") +
      '<div class="ua-section-head"><h2>A little more harmony, every day</h2></div>' +
      '<div class="ua-feature-list">' +
        '<div class="ua-feature-item"><h3>♡ Daily & weekly routines</h3><p class="ua-muted">Build gentle morning, afternoon and evening rhythms.</p></div>' +
        '<div class="ua-feature-item"><h3>✧ Shared family coordination</h3><p class="ua-muted">Organise responsibilities and keep everyone in sync.</p></div>' +
        '<div class="ua-feature-item"><h3>⌂ Household progress</h3><p class="ua-muted">Celebrate completed tasks and little wins.</p></div>' +
      '</div>' +
      '<div class="ua-section-head"><h2>Membership</h2></div>' +
      '<div class="ua-card"><span class="ua-pill">FREE PREVIEW</span><h3>Free Home · $0</h3><p class="ua-muted">Explore household organisation, tasks and routines in this local demo.</p></div>' +
      '<div class="ua-card"><span class="ua-pill">PLANNED PREMIUM</span><h3>Premium Sanctuary</h3><p class="ua-muted">Expanded household features may be introduced after secure subscriptions are built.</p></div>';
  }

  function dashboard() {
    var completed = data.tasks.filter(function (task) { return task.done; }).length;
    var total = data.tasks.length;
    var percent = total ? Math.round(completed / total * 100) : 0;
    return '<div class="ua-greeting"><div class="ua-eyebrow">YOUR HOME, IN HARMONY</div>' +
      '<h1>Little steps.<br>Beautiful progress.</h1>' +
      '<p class="ua-muted">Every small thing you do helps make home feel more like home.</p>' +
      '<button class="ua-btn" data-go="routines">Explore routines</button></div>' +
      aura("Hello, lovely! I'm Aura. Let's make today feel a little lighter.") +
      '<div class="ua-section-head"><h2>Today at home</h2><span class="ua-pill">' + percent + '% complete</span></div>' +
      '<div class="ua-grid ua-four">' +
        '<div class="ua-card ua-stat"><span>Tasks completed</span><strong>' + completed + '</strong><small>of ' + total + '</small></div>' +
        '<div class="ua-card ua-stat"><span>Family members</span><strong>' + data.family.length + '</strong><small>in your home</small></div>' +
        '<div class="ua-card ua-stat"><span>Routines</span><strong>' + data.routines.length + '</strong><small>daily rhythms</small></div>' +
        '<div class="ua-card ua-stat"><span>To do</span><strong>' + (total - completed) + '</strong><small>little steps</small></div>' +
      '</div>' +
      '<div class="ua-card"><div class="ua-row"><strong>Your household progress</strong><strong>' + percent + '%</strong></div>' +
      '<div class="ua-progress"><span style="width:' + percent + '%"></span></div><p class="ua-muted">Every completed task counts. Keep going at your own pace.</p></div>' +
      '<div class="ua-section-head"><h2>Today&#39;s tasks</h2><button class="ua-btn secondary small" data-go="routines">See all</button></div>' +
      '<div class="ua-card">' + (total ? data.tasks.slice(0, 5).map(taskRow).join("") : '<p class="ua-empty">No tasks yet. Add your first task in Routines.</p>') + '</div>';
  }

    function taskRow(task) {
    var assignedMember = data.family.find(function (member) {
      return String(member.id) === String(task.assignedTo);
    });

    var responsibility = assignedMember
      ? "Assigned to " + assignedMember.name
      : "Not assigned yet";

    return '<label class="ua-task">' +
      '<input type="checkbox" data-task="' + escapeHTML(task.id) + '"' +
      (task.done ? ' checked' : '') + '>' +
      '<span class="ua-task-text ' + (task.done ? 'ua-done' : '') + '">' +
      escapeHTML(task.title) +
      '<small>' + escapeHTML(task.area || "Household") +
      ' · ' + escapeHTML(responsibility) + '</small></span></label>';
    }

  function routines() {
    return '<div class="ua-page-intro"><div class="ua-eyebrow">A CALMER WAY TO ORGANISE</div>' +
      '<h1>Routines & tasks</h1><p>Break household responsibilities into simple, manageable steps.</p></div>' +
      '<div class="ua-card"><h3>Add a household task</h3><form id="task-form" class="ua-form">' +
      '<input class="ua-input" name="title" required maxlength="80" placeholder="What needs to be done?">' +
      '<input class="ua-input" name="area" maxlength="40" placeholder="Room or area (e.g. Kitchen)">' +
      '<select class="ua-input" name="assignedTo">' +
      '<option value="">Assign to a family member (optional)</option>' +
      data.family.map(function (member) {
        return '<option value="' + escapeHTML(member.id) + '">' +
          escapeHTML(member.name) + '</option>';
      }).join("") +
      '</select>' +
      '<button class="ua-btn" type="submit">+ Add task</button></form></div>' +
      '<div class="ua-section-head"><h2>All tasks</h2><span class="ua-pill">' + data.tasks.length + ' tasks</span></div>' +
      '<div class="ua-card">' + (data.tasks.length ? data.tasks.map(function (task) {
        return '<div class="ua-row"><div style="flex:1">' + taskRow(task) + '</div>' +
          '<button class="ua-delete" type="button" data-delete-task="' + escapeHTML(task.id) + '" aria-label="Delete task">×</button></div>';
      }).join("") : '<p class="ua-empty">Your task list is empty. Add a task above to get started.</p>') + '</div>' +
      '<div class="ua-section-head"><h2>Your daily routines</h2></div>' +
      '<div class="ua-grid">' + data.routines.map(function (routine) {
        return '<div class="ua-card"><span class="ua-routine-time">' + escapeHTML(routine.time) +
          '</span><h3>' + escapeHTML(routine.title) + '</h3><label class="ua-task"><input type="checkbox" data-routine="' +
          escapeHTML(routine.id) + '"' + (routine.done ? ' checked' : '') + '> Completed</label></div>'
      }).join("") + '</div>';
  }
    function family() {
    return '<div class="ua-page-intro">' +
      '<div class="ua-eyebrow">YOUR PEOPLE, YOUR HOME</div>' +
      '<h1>Family & household</h1>' +
      '<p>Bring everyone together and celebrate the little things you do as a family.</p></div>' +
      '<div class="ua-card"><h3>Add a family member</h3>' +
      '<form id="family-form" class="ua-form">' +
      '<input class="ua-input" name="name" required maxlength="50" placeholder="Family member name">' +
      '<input class="ua-input" name="role" maxlength="40" placeholder="Role (e.g. Mum, Dad, Child)">' +
      '<button class="ua-btn" type="submit">+ Add family member</button></form></div>' +
      '<div class="ua-section-head"><h2>Your household</h2>' +
      '<span class="ua-pill">' + data.family.length + ' members</span></div>' +
      '<div class="ua-card">' +
      (data.family.length ? data.family.map(function (member) {
        return '<div class="ua-row" style="padding:10px 0;border-bottom:1px solid var(--ua-border)">' +
          '<div class="ua-row" style="justify-content:flex-start">' +
          '<div class="ua-avatar">' + escapeHTML(member.name.charAt(0).toUpperCase()) + '</div>' +
          '<div><strong>' + escapeHTML(member.name) + '</strong>' +
          '<div class="ua-muted">' + escapeHTML(member.role) + '</div></div></div>' +
          '<button class="ua-delete" type="button" data-delete-family="' +
          escapeHTML(member.id) + '" aria-label="Remove family member">×</button></div>';
      }).join("") : '<p class="ua-empty">Add your first household member above.</p>') +
      '</div>' +
      '<div class="ua-note">Family profiles in this preview are saved locally on this device.</div>';
  }

    function progress() {
    var completedTasks = data.tasks.filter(function (task) {
      return task.done;
    }).length;

    var completedRoutines = data.routines.filter(function (routine) {
      return routine.done;
    }).length;

    var total = data.tasks.length + data.routines.length;
    var completed = completedTasks + completedRoutines;
    var percent = total ? Math.round(completed / total * 100) : 0;

    var memberProgress = data.family.map(function (member) {
      var assigned = data.tasks.filter(function (task) {
        return String(task.assignedTo) === String(member.id);
      });

      var finished = assigned.filter(function (task) {
        return task.done;
      }).length;

      var memberPercent = assigned.length
        ? Math.round(finished / assigned.length * 100)
        : 0;

      return '<div class="ua-card">' +
        '<div class="ua-row" style="justify-content:flex-start">' +
        '<div class="ua-avatar">' +
        escapeHTML(member.name.charAt(0).toUpperCase()) +
        '</div><div><strong>' + escapeHTML(member.name) +
        '</strong><div class="ua-muted">' +
        escapeHTML(member.role) + '</div></div></div>' +
        '<div class="ua-row" style="margin-top:14px">' +
        '<span class="ua-muted">Assigned tasks: ' + assigned.length +
        '</span><strong>' + memberPercent + '%</strong></div>' +
        '<div class="ua-progress"><span style="width:' +
        memberPercent + '%"></span></div>' +
        '<p class="ua-muted">' + finished + ' of ' +
        assigned.length + ' assigned tasks completed.</p>' +
        '</div>';
    }).join("");

    var achievements = [];

    if (completed >= 1) achievements.push("🌟 First little win");
    if (completed >= 5) achievements.push("🏅 Five steps forward");
    if (completed >= 10) achievements.push("🏆 Household superstar");
    if (percent === 100 && total > 0) achievements.push("✨ Harmony champion");

    return '<div class="ua-page-intro">' +
      '<div class="ua-eyebrow">CELEBRATE YOUR LITTLE WINS</div>' +
      '<h1>Household progress</h1>' +
      '<p>Every little step makes a difference. Look how far you have come!</p></div>' +

      '<div class="ua-card">' +
      '<div class="ua-eyebrow">YOUR HOUSEHOLD PROGRESS</div>' +
      '<div class="ua-row"><h2>' + percent + '%</h2>' +
      '<span class="ua-pill">Keep going!</span></div>' +
      '<div class="ua-progress"><span style="width:' + percent + '%"></span></div>' +
      '<p class="ua-muted">' + completed + ' of ' + total +
      ' activities completed.</p></div>' +

      '<div class="ua-grid">' +
      '<div class="ua-card ua-stat"><span>Tasks completed</span><strong>' +
      completedTasks + '</strong></div>' +
      '<div class="ua-card ua-stat"><span>Routines completed</span><strong>' +
      completedRoutines + '</strong></div></div>' +

      '<div class="ua-section-head"><h2>Everyone\'s progress</h2></div>' +
      (memberProgress || '<div class="ua-card ua-empty">Add family members to start tracking individual progress.</div>') +

      '<div class="ua-section-head"><h2>Achievements & rewards</h2></div>' +
      '<div class="ua-card">' +
      (achievements.length
        ? achievements.map(function (achievement) {
            return '<div class="ua-task">' + escapeHTML(achievement) + '</div>';
          }).join("")
        : '<p class="ua-muted">Your first achievement is waiting. Complete a task to earn it!</p>') +
      '</div>' +

      aura("Every contribution matters. Let's celebrate what your family accomplishes together!");
    }

  function profile() {
    return '<div class="ua-page-intro">' +
      '<div class="ua-eyebrow">YOUR HOUSEHOLD SPACE</div>' +
      '<h1>Profile & settings</h1>' +
      '<p>Manage your ULOAURA experience.</p></div>' +
      '<div class="ua-card">' +
      '<div class="ua-row" style="justify-content:flex-start">' +
      '<div class="ua-avatar">U</div>' +
      '<div><strong>My household</strong>' +
      '<div class="ua-muted">Your ULOAURA space</div></div></div></div>' +
      '<div class="ua-card"><h3>Your membership</h3>' +
      '<span class="ua-pill">FREE PREVIEW</span>' +
      '<p class="ua-muted">You are exploring the free ULOAURA demonstration. Premium membership is planned for a future release.</p></div>' +
      '<div class="ua-card"><h3>About ULOAURA</h3>' +
      '<p class="ua-muted">Where Home Finds Harmony.</p>' +
      '<p class="ua-muted">A little more organisation, a little more joy, and a happier home for all.</p></div>' +
      '<div class="ua-card"><h3>Demo data</h3>' +
      '<p class="ua-muted">You can restore the original demonstration tasks and routines.</p>' +
      '<button class="ua-btn secondary full" type="button" data-reset>Reset demo data</button></div>' +
      '<div class="ua-note">This is a front-end preview. Secure accounts, subscriptions and cloud synchronisation have not yet been connected.</div>';
  }
    var currentPage = "welcome";

  function render() {
    var pages = {
      welcome: welcome,
      dashboard: dashboard,
      routines: routines,
      family: family,
      progress: progress,
      profile: profile
    };

    var page = pages[currentPage] || dashboard;

    app.innerHTML = shell(
      page(),
      currentPage
    );
  }

  function navigate(page) {
    var allowedPages = [
      "welcome",
      "dashboard",
      "routines",
      "family",
      "progress",
      "profile"
    ];

    if (allowedPages.indexOf(page) === -1) {
      return;
    }

    currentPage = page;
    render();
    window.scrollTo(0, 0);
  }

  app.addEventListener("click", function (event) {
    var goButton = event.target.closest("[data-go]");

    if (goButton) {
      navigate(goButton.getAttribute("data-go"));
      return;
    }

    var deleteTask = event.target.closest("[data-delete-task]");

    if (deleteTask) {
      var taskId = deleteTask.getAttribute("data-delete-task");

      data.tasks = data.tasks.filter(function (task) {
        return String(task.id) !== taskId;
      });

      saveData();
      render();
      return;
    }

    var deleteFamily = event.target.closest("[data-delete-family]");

    if (deleteFamily) {
      var familyId = deleteFamily.getAttribute("data-delete-family");

      data.family = data.family.filter(function (member) {
        return String(member.id) !== familyId;
      });

      saveData();
      render();
      return;
    }

    if (event.target.closest("[data-reset]")) {
      data = cloneDefaults();
      saveData();
      navigate("dashboard");
    }
  });

  app.addEventListener("change", function (event) {
    var taskCheckbox = event.target.closest("[data-task]");

    if (taskCheckbox) {
      var taskId = taskCheckbox.getAttribute("data-task");

      data.tasks.forEach(function (task) {
        if (String(task.id) === taskId) {
          task.done = taskCheckbox.checked;
        }
      });

      saveData();
      render();
      return;
    }

    var routineCheckbox = event.target.closest("[data-routine]");

    if (routineCheckbox) {
      var routineId = routineCheckbox.getAttribute("data-routine");

      data.routines.forEach(function (routine) {
        if (String(routine.id) === routineId) {
          routine.done = routineCheckbox.checked;
        }
      });

      saveData();
      render();
    }
  });

  app.addEventListener("submit", function (event) {
    if (event.target.id === "task-form") {
      event.preventDefault();

      var taskTitle = event.target.elements.title.value.trim();
      var taskArea = event.target.elements.area.value.trim();
var assignedTo = event.target.elements.assignedTo.value;
      if (!taskTitle) return;

      data.tasks.push({
  id: Date.now(),
  title: taskTitle,
  area: taskArea || "Household",
  assignedTo: assignedTo || "",
  done: false
});

      saveData();
      render();
      return;
    }

    if (event.target.id === "family-form") {
      event.preventDefault();

      var memberName = event.target.elements.name.value.trim();
      var memberRole = event.target.elements.role.value.trim();

      if (!memberName) return;

      data.family.push({
        id: Date.now(),
        name: memberName,
        role: memberRole || "Family member"
      });

      saveData();
      render();
    }
  });

  addStyles();
  render();

})();
