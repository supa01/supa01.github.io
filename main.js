// supa01.github.io: a fake Roblox Studio. Explorer picks a page, Properties describes it,
// Output logs what happens.

// ------------------------------------------------------------------ properties per page
const ALT = "https://discord.com/users/1550231504309719190";
const PROPS = {
  supa: {
    name: "supa",
    rows: [
      ["Data"],
      ["ClassName", "Player"],
      ["Name", "supa"],
      ["StartedIn", "2022"],
      ["AgeWhenStarted", "10"],
      ["FirstLanguage", "Luau"],
      ["AlsoWrites", "Java, JavaScript"],
      ["Makes", "plugins, extensions"],
      ["Behavior"],
      ["DMs", `<a href="${ALT}" target="_blank" rel="noopener">open</a>`],
    ],
  },
  offend: {
    name: "Offend",
    rows: [
      ["Data"],
      ["ClassName", "Plugin"],
      ["Version", "4.1.0"],
      ["Language", "Java"],
      ["Server", "Paper 1.21.11"],
      ["Needs", "Simple Voice Chat"],
      ["Optional", "DiscordSRV"],
      ["Licence"],
      ["1 month", "£20"],
      ["2 months", "£30"],
      ["Forever", "£50"],
      ["BuyFrom", `<a href="${ALT}" target="_blank" rel="noopener">discord dm</a>`],
    ],
  },
  kerosene: {
    name: "Kerosene",
    rows: [
      ["Data"],
      ["ClassName", "Extension"],
      ["Version", "0.9.2"],
      ["Language", "JavaScript"],
      ["Site", "octane.wtf"],
      ["Browsers", "6"],
      ["Price", "free"],
      ["Source", `<a href="https://github.com/supa01/kerosene" target="_blank" rel="noopener">github</a>`],
    ],
  },
  contact: {
    name: "Contact",
    rows: [
      ["Data"],
      ["ClassName", "RemoteEvent"],
      ["Platform", "Discord"],
      ["Alt", `<a href="${ALT}" target="_blank" rel="noopener">dm here</a>`],
      ["Main", `<a href="https://discord.com/users/1384242757987471492" target="_blank" rel="noopener">busy</a>`],
      ["GitHub", `<a href="https://github.com/supa01" target="_blank" rel="noopener">supa01</a>`],
    ],
  },
};
const PATHS = { supa: "Workspace.supa", offend: "Workspace.Offend", kerosene: "Workspace.Kerosene", contact: "ReplicatedStorage.Contact" };

// ------------------------------------------------------------------ output window
const log = document.getElementById("log");
function stamp() {
  const d = new Date();
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
}
function print(text, kind = "", from = "") {
  const li = document.createElement("li");
  const time = document.createElement("time");
  time.textContent = stamp();
  const msg = document.createElement("span");
  msg.className = kind;
  msg.textContent = text;
  li.append(time, msg);
  if (from) {
    const f = document.createElement("span");
    f.className = "from";
    f.textContent = from;
    li.append(f);
  }
  log.append(li);
  while (log.children.length > 60) log.firstChild.remove();
  log.parentElement.scrollTop = log.parentElement.scrollHeight;
}

// ------------------------------------------------------------------ switching pages
const views = [...document.querySelectorAll(".view")];
const viewport = document.getElementById("viewport");
let current = null;

function show(name, jump, quiet) {
  if (!PROPS[name]) name = "supa";
  if (name !== current) {
    views.forEach((v) => (v.hidden = v.dataset.view !== name));
    current = name;

    document.getElementById("prop-name").textContent = PROPS[name].name;
    const dl = document.getElementById("props");
    dl.replaceChildren();
    for (const [key, value] of PROPS[name].rows) {
      if (value === undefined) {
        const g = document.createElement("div");
        g.className = "group";
        g.textContent = key;
        dl.append(g);
        continue;
      }
      const dt = document.createElement("dt");
      dt.textContent = key;
      const dd = document.createElement("dd");
      dd.innerHTML = value; // values are fixed strings from PROPS above
      dl.append(dt, dd);
    }
    if (!quiet) print(`selected ${PATHS[name]}`, "", "Studio");
  }

  document.querySelectorAll("[data-go]").forEach((el) => {
    const isRow = el.classList.contains("row");
    const on = el.dataset.go === name && (isRow ? (el.dataset.jump || "") === (jump || "") : true);
    el.classList.toggle("on", on);
  });

  if (jump) {
    document.getElementById(`${name}-${jump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    viewport.scrollTop = 0;
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-go]");
  if (!link) return;
  e.preventDefault();
  const name = link.dataset.go;
  const jump = link.dataset.jump;
  history.replaceState(null, "", "#" + (jump ? `${name}-${jump}` : name));
  show(name, jump);
});

function fromHash() {
  const hash = location.hash.slice(1);
  const [name, jump] = hash.split("-");
  show(name || "supa", jump, true);
}
window.addEventListener("hashchange", fromHash);

// boot messages, like Studio opening a place
print("supa01.rbxl opened", "info", "Studio");
print("Offend 4.1.0 loaded", "", "Server - Offend:1");
print("Kerosene 0.9.2 ready", "", "Client - Kerosene:1");
print("click stuff in the explorer", "warn");
fromHash();

// ------------------------------------------------------------------ offend chat replay
// & colour codes exactly as Offend writes them in messages.yml.
const script = [
  { type: "/offend help" },
  { say: "&8&m        &r &c&l[OFFEND]&r &fHelp &7(page 1/4)" },
  { say: "&6&lPunishing" },
  { say: " &e/offend <player> &8- &7Open the player menu." },
  { say: " &e/offend warn <player> <reason> &8- &7Warn a player." },
  { say: " &e/unoffend <id> &8- &7Undo a punishment by its ID." },
  { say: "&e&l[Next »]  &b&l[Open help menu]" },
  { wait: 1400 },
  { say: "&8[&9REPORT &f#7&8] &fdummy &7reported &cgriefer42 &7for &fGriefing &8(&7reported &f2x &7today&8)" },
  { wait: 900 },
  { type: "/offend freeze griefer42" },
  { say: "&aFroze &fgriefer42&a. Run it again to unfreeze." },
  { wait: 700 },
  { type: "/offend griefer42 griefing broadcast" },
  { say: "&fBanned griefer42 for griefing (7d). ID: #12. Issued by: supa." },
  { wait: 3200 },
  { clear: true },
];

const COLOURS = "0123456789abcdef";
function render(line) {
  const p = document.createElement("p");
  let span = document.createElement("span");
  let classes = [];
  let strike = false;
  const flush = () => {
    if (span.textContent) p.appendChild(span);
    span = document.createElement("span");
    span.className = classes.join(" ");
    if (strike) span.style.textDecoration = "line-through";
  };
  for (let i = 0; i < line.length; i++) {
    if (line[i] === "&" && i + 1 < line.length) {
      const code = line[i + 1].toLowerCase();
      if (COLOURS.includes(code)) { classes = ["c" + code]; strike = false; flush(); i++; continue; }
      if (code === "l") { classes.push("cl"); flush(); i++; continue; }
      if (code === "m") { strike = true; flush(); i++; continue; }
      if (code === "r") { classes = ["cf"]; strike = false; flush(); i++; continue; }
    }
    span.textContent += line[i];
  }
  flush();
  return p;
}

const chat = document.getElementById("mc-chat");
const input = document.getElementById("mc-input");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

async function play() {
  if (reduced) {
    for (const step of script) {
      if (step.type) chat.appendChild(render("&7> &f" + step.type));
      if (step.say) chat.appendChild(render(step.say));
    }
    return;
  }
  for (;;) {
    for (const step of script) {
      if (step.type) {
        for (const ch of step.type) { input.textContent += ch; await sleep(45 + Math.random() * 40); }
        await sleep(350);
        input.textContent = "";
      } else if (step.say) {
        chat.appendChild(render(step.say));
        while (chat.children.length > 12) chat.firstChild.remove();
        await sleep(230);
      } else if (step.wait) {
        await sleep(step.wait);
      } else if (step.clear) {
        chat.replaceChildren();
        await sleep(600);
      }
    }
  }
}
play();

// ------------------------------------------------------------------ discord cards
// Live avatar/status via Lanyard. Only works once the account joins discord.gg/lanyard;
// until then the card keeps the text written in index.html.
async function loadPresence(card) {
  const id = card.dataset.id;
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${id}`);
    if (!res.ok) return;
    const { success, data } = await res.json();
    if (!success || !data) return;
    const user = data.discord_user;
    const status = card.querySelector(".dc-status");
    status.dataset.s = data.discord_status;
    status.title = data.discord_status;
    if (user.avatar) {
      const img = card.querySelector(".dc-avatar img");
      img.src = `https://cdn.discordapp.com/avatars/${id}/${user.avatar}.${user.avatar.startsWith("a_") ? "gif" : "png"}?size=160`;
      img.hidden = false;
      card.querySelector(".dc-initial").hidden = true;
    }
    const name = card.querySelector(".dc-name");
    name.textContent = user.global_name || user.username;
    const handle = document.createElement("small");
    handle.textContent = "@" + user.username;
    name.appendChild(handle);
    const activity = (data.activities || []).find((a) => a.type !== 4);
    if (data.listening_to_spotify && data.spotify) {
      card.querySelector(".dc-activity").textContent = `listening to ${data.spotify.song}`;
    } else if (activity) {
      card.querySelector(".dc-activity").textContent = `playing ${activity.name}`;
    }
    if (data.discord_status !== "offline") print(`${user.username} is ${data.discord_status} on discord`, "info", "Contact");
  } catch {
    // offline or blocked: keep the static card
  }
}
document.querySelectorAll(".dc").forEach(loadPresence);

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const before = button.textContent;
      button.textContent = "copied";
      print(`copied ${button.dataset.copy}`, "", "Contact");
      setTimeout(() => (button.textContent = before), 1400);
    } catch {
      prompt("discord user id:", button.dataset.copy);
    }
  });
});
