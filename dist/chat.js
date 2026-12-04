"use strict";

// Chat dock in the bottom-left corner. See docs/chat.md.
const chatText = {
  th: {
    chat: "แชท", chatSend: "ส่ง", chatPlaceholder: "กด Enter เพื่อพิมพ์แชท...", chatEmpty: "ยังไม่มีข้อความ",
    chatAll: "ทั้งหมด", chatParty: "ปาร์ตี้", chatGuild: "กิลด์", chatSystem: "ระบบ", chatNotice: "แจ้งเตือน",
    chatExpand: "ขยายแชทเต็ม", chatRestore: "ย่อแชทกลับ", chatMinimize: "ย่อแชท", chatTabs: "ช่องแชท",
    chatBytes: "ได้รับ {n} Bytes.", chatItem: "ได้รับ {item} x{n}", chatEnter: "เข้าสู่ {map}",
  },
  en: {
    chat: "Chat", chatSend: "Send", chatPlaceholder: "Press Enter to chat...", chatEmpty: "No messages yet",
    chatAll: "All", chatParty: "Party", chatGuild: "Guild", chatSystem: "System", chatNotice: "Notices",
    chatExpand: "Expand chat", chatRestore: "Restore chat", chatMinimize: "Minimize chat", chatTabs: "Chat channels",
    chatBytes: "Received {n} Bytes.", chatItem: "Received {item} x{n}", chatEnter: "Entered {map}",
  },
  ja: {
    chat: "チャット", chatSend: "送信", chatPlaceholder: "Enterでチャット入力...", chatEmpty: "メッセージはありません",
    chatAll: "全体", chatParty: "パーティー", chatGuild: "ギルド", chatSystem: "システム", chatNotice: "お知らせ",
    chatExpand: "チャットを拡大", chatRestore: "チャットを元に戻す", chatMinimize: "チャットを最小化", chatTabs: "チャットチャンネル",
    chatBytes: "{n} Bytesを獲得しました。", chatItem: "{item} x{n}を獲得しました。", chatEnter: "{map}に入りました",
  },
};

const chatFeedTime = 3300;
const chatFeedLimit = 12;
const chatLogLimit = 200;
// Loaded before game.js: top-level code must not touch game.js globals; functions may use them at run time.
const chatGame = document.querySelector("#game");
const chatScene = document.querySelector("#scene");
const chatDock = document.querySelector("#chat-dock");
const chatFeed = document.querySelector("#chat-feed");
const chatPanel = document.querySelector("#chat-panel");
const chatPill = document.querySelector("#chat-pill");
const chatBadge = document.querySelector("#chat-badge");
const chatLog = document.querySelector("#chat-log");
const chatTabList = document.querySelector("#chat-tabs");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-text");
const chatFullButton = document.querySelector("#chat-full");
const chatMinimizeButton = document.querySelector("#chat-min");
const chatIcons = {
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
  restore: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg>',
};
let chatMode = "min";
let chatTab = "notice";
let chatUnread = 0;
let chatMessages = [];

const chatStrings = () => translations[language.value];
const chatFormat = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

// A message keeps a function for its text so it follows the language setting.
function postChat(channel, body, name = "") {
  const message = { channel, body, name };
  chatMessages.push(message);
  if (chatMessages.length > chatLogLimit) chatMessages.shift();
  if (chatMode === "min") {
    if (channel === "notice") showChatFeed(message);
    else if (!name || name !== activeCharacter?.name) {
      chatUnread++;
      renderChatBadge();
    }
  } else if (chatTab === "all" || chatTab === channel) renderChatLog();
}

function postCombatRewards(bytes, exp, jobExp) {
  const format = value => combatNumberFormat.format(value);
  postChat("notice", () => chatFormat(chatStrings().chatBytes, { n: format(bytes) }));
  // EXP is 0 once a level cap is reached, so that line is skipped.
  if (exp) postChat("notice", () => `EXP +${format(exp)}`);
  if (jobExp) postChat("notice", () => `Job EXP +${format(jobExp)}`);
}

// Items reach the bag when the player picks them up from the ground (ground-items.js).
// Pickups of the same item in a row, each within chatPickupMerge ms, share one line: "x13" instead of 13 lines.
const chatPickupMerge = 1500;
function postItemPickup(item, quantity) {
  const last = chatMessages.at(-1);
  const now = performance.now();
  if (last?.pickup?.item === item && now - last.pickup.at <= chatPickupMerge) {
    last.pickup.n += quantity;
    last.pickup.at = now;
    if (last.feedLine?.isConnected) {
      last.feedLine.textContent = last.body();
      clearTimeout(last.feedTimer);
      last.feedTimer = setTimeout(() => last.feedLine.remove(), chatFeedTime);
    }
    if (chatMode !== "min" && (chatTab === "all" || chatTab === "notice")) renderChatLog();
    return;
  }
  const pickup = { item, n: quantity, at: now };
  postChat("notice", () => chatFormat(chatStrings().chatItem, { item: bagItemName(item, chatStrings()), n: combatNumberFormat.format(pickup.n) }));
  chatMessages.at(-1).pickup = pickup;
}

function postLevelUp(levelKey, pointsKey, level, points) {
  postChat("system", () => `${chatStrings()[levelKey]} ${level} · +${points} ${chatStrings()[pointsKey]}`);
}

function showChatFeed(message) {
  const line = document.createElement("li");
  line.textContent = message.body();
  chatFeed.append(line);
  while (chatFeed.children.length > chatFeedLimit) chatFeed.firstElementChild.remove();
  message.feedLine = line;
  message.feedTimer = setTimeout(() => line.remove(), chatFeedTime);
}

function renderChatBadge() {
  chatBadge.hidden = !chatUnread;
  chatBadge.textContent = chatUnread > 99 ? "99+" : String(chatUnread);
}

function renderChatTabs() {
  for (const button of chatTabList.querySelectorAll("[data-chat-tab]")) {
    const selected = button.dataset.chatTab === chatTab;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  }
}

function renderChatLog() {
  if (chatMode === "min") return;
  const shown = chatMessages.filter(message => chatTab === "all" || message.channel === chatTab).slice(-120);
  chatLog.replaceChildren(...shown.map(message => {
    const line = document.createElement("p");
    line.className = "chat-" + message.channel;
    if (message.name) {
      const name = document.createElement("b");
      name.textContent = message.name + ": ";
      line.append(name);
    }
    line.append(message.body());
    return line;
  }));
  if (!shown.length) {
    const empty = document.createElement("p");
    empty.className = "chat-empty";
    empty.textContent = chatStrings().chatEmpty;
    chatLog.append(empty);
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}

function setChatMode(mode) {
  chatMode = mode;
  chatPanel.hidden = mode === "min";
  chatPill.hidden = mode !== "min";
  chatFeed.hidden = mode !== "min";
  chatDock.dataset.mode = mode;
  chatPill.setAttribute("aria-expanded", String(mode !== "min"));
  if (mode !== "min") {
    chatFeed.replaceChildren();
    chatUnread = 0;
    renderChatBadge();
    renderChatLog();
  }
  labelChat();
  placeChat();
}

function labelChat() {
  const strings = chatStrings();
  const full = chatMode === "full";
  chatInput.placeholder = strings.chatPlaceholder;
  chatFullButton.innerHTML = chatIcons[full ? "restore" : "expand"];
  chatFullButton.setAttribute("aria-label", strings[full ? "chatRestore" : "chatExpand"]);
  chatFullButton.title = strings[full ? "chatRestore" : "chatExpand"];
  if (chatMode !== "min") renderChatLog();
}

// Lift the dock above the hotkey bar whenever the two would overlap.
function placeChat() {
  if (chatGame.hidden) return;
  const area = chatGame.getBoundingClientRect();
  chatDock.style.removeProperty("--chat-lift");
  const dock = chatDock.getBoundingClientRect();
  // In portrait the monster HP panel also sits above the hotkey bar, so the chat stacks above it.
  const panel = document.querySelector("#monster-panel");
  const blockers = [document.querySelector(".bottom")];
  if (chatGame.dataset.layout === "portrait" && !panel.hidden) blockers.push(panel);
  let lift = 0;
  for (const blocker of blockers) {
    const box = blocker.getBoundingClientRect();
    if (dock.left < box.right && dock.right > box.left) lift = Math.max(lift, Math.ceil(area.bottom - box.top + 6));
  }
  if (lift) chatDock.style.setProperty("--chat-lift", lift + "px");
}

function clearChat() {
  chatMessages = [];
  chatUnread = 0;
  chatFeed.replaceChildren();
  chatInput.value = "";
  renderChatBadge();
  setChatMode("min");
}

function openChatInput() {
  if (chatMode === "min") setChatMode("normal");
  chatInput.focus();
}

chatPill.addEventListener("click", () => setChatMode("normal"));
chatMinimizeButton.addEventListener("click", () => setChatMode("min"));
chatFullButton.addEventListener("click", () => setChatMode(chatMode === "full" ? "normal" : "full"));
chatTabList.addEventListener("click", event => {
  const button = event.target.closest("[data-chat-tab]");
  if (!button) return;
  chatTab = button.dataset.chatTab;
  renderChatTabs();
  renderChatLog();
});
chatTabList.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const buttons = [...chatTabList.querySelectorAll("[data-chat-tab]")];
  const index = buttons.findIndex(button => button.dataset.chatTab === chatTab);
  const next = buttons[(index + (event.key === "ArrowRight" ? 1 : buttons.length - 1)) % buttons.length];
  chatTab = next.dataset.chatTab;
  renderChatTabs();
  renderChatLog();
  next.focus();
});
chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;
  chatInput.value = "";
  postChat("all", () => value, activeCharacter?.name ?? "");
  playSfx("confirm");
  chatInput.blur();
});
chatInput.addEventListener("keydown", event => {
  event.stopPropagation();
  if (event.key === "Escape") chatInput.blur();
});
window.addEventListener("keydown", event => {
  if (event.key !== "Enter" || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (!activeCharacter || chatGame.hidden || document.querySelector("dialog[open]")) return;
  if (event.target !== document.body && event.target !== chatScene) return;
  event.preventDefault();
  openChatInput();
});
new ResizeObserver(placeChat).observe(chatGame);
new ResizeObserver(placeChat).observe(chatDock);
renderChatTabs();
