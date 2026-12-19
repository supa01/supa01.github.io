// ------------------------------------------------------------------ Offend chat replay
// Lines use Minecraft's & colour codes, exactly as they are written in Offend's messages.yml.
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
  { wait: 900 },
  { say: "&8[&b&lSTAFF&8] &bsupa&8: &fsorted, that's the second report today" },
  { wait: 3200 },
  { clear: true },
];

const COLOURS = "0123456789abcdef";
function render(line) {
  const p = document.createElement("p");
  let span = document.createElement("span");
  let classes = new Set();
  const flush = () => { if (span.textContent) p.appendChild(span); span = document.createElement("span"); span.className = [...classes].join(" "); };
  for (let i = 0; i < line.length; i++) {
    if (line[i] === "&" && i + 1 < line.length) {
      const code = line[i + 1].toLowerCase();
      if (COLOURS.includes(code)) { flush(); classes = new Set(["c" + code]); span.className = [...classes].join(" "); i++; continue; }
      if (code === "l") { flush(); classes.add("cl"); span.className = [...classes].join(" "); i++; continue; }
      if (code === "m") { flush(); classes.add("cm"); span.className = [...classes].join(" "); span.style.textDecoration = "line-through"; i++; continue; }
      if (code === "r") { flush(); classes = new Set(["cf"]); span.className = "cf"; span.style.textDecoration = ""; i++; continue; }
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
  if (!chat) return;
  if (reduced) {
    // No animation: show the whole replay at once.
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
        while (chat.children.length > 14) chat.firstChild.remove();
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

// ------------------------------------------------------------------ Discord cards
// Live status comes from Lanyard (https://github.com/Phineas/lanyard). It only works for accounts that
// have joined the Lanyard Discord server; otherwise the card just stays as written in the HTML.
const STATUS_TEXT = { online: "online", idle: "idle", dnd: "do not disturb", offline: "offline" };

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
    status.title = STATUS_TEXT[data.discord_status] || data.discord_status;

    if (user.avatar) {
      const img = card.querySelector(".dc-avatar img");
      const ext = user.avatar.startsWith("a_") ? "gif" : "png";
      img.src = `https://cdn.discordapp.com/avatars/${id}/${user.avatar}.${ext}?size=160`;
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
      card.querySelector(".dc-activity").textContent = `Listening to ${data.spotify.song} by ${data.spotify.artist}`;
    } else if (activity) {
      card.querySelector(".dc-activity").textContent = `Playing ${activity.name}${activity.details ? " — " + activity.details : ""}`;
    }
  } catch {
    // Offline or blocked: keep the static card.
  }
}
document.querySelectorAll(".dc").forEach(loadPresence);

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const before = button.textContent;
      button.textContent = "Copied";
      setTimeout(() => (button.textContent = before), 1400);
    } catch {
      prompt("Discord user ID:", button.dataset.copy);
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
