/** A sample-data rendering of DayView and the Info, Calendar, Ask and To-dos sheets.
 * Keep navigation and labels aligned with apple/iOS/Views and Memory/AskPhemoView. */
import { appleIntelligenceIcon } from "./apple-intelligence";
import { VERSION } from "./live";

type Lang = "zh" | "en";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const svg = (body: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
/** The marked-moment flag of the app's transcript (SF Symbols `flag.fill`, redrawn). */
const FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3.2a1 1 0 0 1 1 1v.5c1.5-.7 3-.9 4.6-.5 1.2.3 2.2.9 3.3 1.2 1.3.4 2.6.3 4.1-.3a.75.75 0 0 1 1 .7v8.2a.75.75 0 0 1-.45.69c-2 .87-3.7 1-5.3.5-1.1-.34-2.1-.9-3.2-1.2-1.3-.3-2.6-.1-4.050.6V20a1 1 0 0 1-2 0V4.2a1 1 0 0 1 1-1z"/></svg>';
export const ICON = {
  audio: svg('<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>'),
  text: svg('<path d="M5 7h14M5 12h14M5 17h9"/>'),
  calendar: svg('<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5"/>'),
  todo: svg('<path d="M3.5 7.3l1.7 1.7 3-3.6M3.5 16.3l1.7 1.7 3-3.6M12.5 7.2h8M12.5 16.2h8"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.1"/>'),
  gear: svg('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
  search: svg('<circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 4.8 4.8"/>'),
  back: svg('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
  close: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  send: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  next: svg('<path d="M9.5 6 15.5 12l-6 6"/>'),
  clip: svg('<path d="M19.5 11.2l-7.4 7.4a4.2 4.2 0 0 1-6-6l7.7-7.7a2.8 2.8 0 0 1 4 4l-7.6 7.6a1.4 1.4 0 0 1-2-2l6.9-6.9"/>'),
  check: svg('<path d="M6.5 12.5l3.5 3.5 7.5-8"/>'),
  clear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M8.8 8.8l6.4 6.4M15.2 8.8l-6.4 6.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.3v13.4a1 1 0 0 0 1.5.86l11.2-6.7a1 1 0 0 0 0-1.720L9.5 4.440A1 1 0 0 0 8 5.3z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2" fill="currentColor"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2" fill="currentColor"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9.5v5a1 1 0 0 0 1 1h3l4.3 3.6a.9.9 0 0 0 1.5-.7V5.6a.9.9 0 0 0-1.5-.7L7 8.5H4a1 1 0 0 0-1 1z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

const COPY = {
  zh: {
    example: "今天说了什么？", send: "发送", attach: "添加图片", removeImage: "移除图片", imageHint: "在 Phemo 中用 Apple 智能解读图片。", aiSettings: "智能设置", onDevice: "在这台 iPhone 上处理", today: "今天", transcript: "转写", settings: "信息", allDays: "日历", back: "返回", close: "完成", lookBack: "回顾范围", allRecordings: "全部录音", last7: "最近 7 天", last30: "最近 30 天", findAnswer: "查找并回答", review: "回顾此时段", sampleReview: "示例回顾", intelligence: "Apple 智能", agentTitle: "你的 agent", agentNote: "需要能访问 iCloud 云盘中的 Phemo 文件夹。", agentPrompt: "阅读 https://phemo.app/skill.md，然后告诉我今天说了什么。", copy: "复制", connection: "连接", connected: "已连接", recording: "正在 Apple Watch 上录音", audio: "设备与 iCloud 中的音频", exports: "Markdown 同步到 iCloud 云盘 → Phemo。",
    search: "问 Apple 智能", summary: "Apple 智能摘要", answer: "示例回答", ask: "提问", empty: "没有匹配的片段。", todos: "待办", playHint: "点这一段回听", pause: "暂停", resume: "继续播放", stopPlay: "关闭播放栏",
    month: "2026年11月", monthTotal: "38小时12分钟", week: ["日", "一", "二", "三", "四", "五", "六"], hour: "时", openDay: (d: number) => `11月${d}日`,
    open: "未完成", done: "完成",
    openTodos: [["给车续保险", "月底"], ["把方案和报价发给客户", "周一"], ["和设计组确认新手引导文案", "周三"], ["订下周六晚七点的生日餐厅", "下周六"]],
    doneTodos: ["取干洗的衣服", "把版本发到 TestFlight"], markDone: "标为完成",
    query: "保险", clear: "清除", groupTodos: "待办", groupText: "转写", hitDate: "11月28日", emptySearch: "搜一个词，找到说到它的每一句。", tryQuery: "试试“保险”",
    todoHit: ["给车续", "保险", ""],
    lastSaved: "最近报告", now: "刚刚", device: "设备", synced: "已同步", note: "转写在你的 iPhone 上完成。不用账号。我们不收集任何数据。",
    about: "关于", policy: "隐私政策", terms: "使用条款", help: "帮助与支持", version: "版本",
  },
  en: {
    example: "What did I say today?", send: "Send", attach: "Add image", removeImage: "Remove image", imageHint: "Analyze images with Apple Intelligence in Phemo.", aiSettings: "Intelligence settings", onDevice: "Processed on this iPhone", today: "Today", transcript: "Transcript", settings: "Info", allDays: "Calendar", back: "Back", close: "Done", lookBack: "Look back", allRecordings: "All recordings", last7: "Last 7 days", last30: "Last 30 days", findAnswer: "Find and answer", review: "Review this period", sampleReview: "Sample review", intelligence: "Apple Intelligence", agentTitle: "Your agent", agentNote: "Requires access to Phemo in iCloud Drive.", agentPrompt: "Read https://phemo.app/skill.md, then tell me what I said today.", copy: "Copy", connection: "Connection", connected: "Connected", recording: "Recording on Apple Watch", audio: "Audio on your devices and iCloud", exports: "Markdown syncs to iCloud Drive → Phemo.",
    search: "Ask Intelligence", summary: "Apple Intelligence summary", answer: "Sample answer", ask: "Ask", empty: "No matching passages.", todos: "To-dos", playHint: "Tap to hear this paragraph", pause: "Pause", resume: "Play", stopPlay: "Close the playback bar",
    month: "November 2026", monthTotal: "38 hr, 12 min", week: ["S", "M", "T", "W", "T", "F", "S"], hour: "h", openDay: (d: number) => `November ${d}`,
    open: "Open", done: "Done",
    openTodos: [["Renew the car insurance", "End of month"], ["Send the client the proposal and quote", "Mon"], ["Confirm the onboarding copy with design", "Wed"], ["Book the birthday dinner, next Saturday at 7", "Next Sat"]],
    doneTodos: ["Pick up the dry cleaning", "Send the build to TestFlight"], markDone: "Mark as done",
    query: "insurance", clear: "Clear", groupTodos: "To-dos", groupText: "Transcript", hitDate: "Nov 28", emptySearch: "Search for a word to find every sentence that has it.", tryQuery: "Try “insurance”",
    todoHit: ["Renew the car ", "insurance", ""],
    lastSaved: "Last reported", now: "Just now", device: "Device", synced: "Synced", note: "Transcription happens on your iPhone. No account. We collect no data.",
    about: "About", policy: "Privacy policy", terms: "Terms of use", help: "Help and support", version: "Version",
  },
};

/** Hours recorded on the days before today (28 November 2026, a Saturday; the 1st is a Sunday). */
const HOURS: Record<number, number> = { 19: 3.6, 20: 5.1, 21: 2.4, 23: 4.1, 24: 5.3, 25: 3.8, 26: 6, 27: 4.6 };
const TODAY = 28;

export interface PhoneDay { summary: string; at: string; sub: string; text: string; before: string; beforeTime: string }

/** Sample text and playback labels used by the interactive phone. */
export function phoneData(lang: Lang, old: readonly [string, string]) {
  const c = COPY[lang];
  return { old, day: "2026-11-28", pause: c.pause, resume: c.resume, empty: c.empty, example: c.example };
}

export function phone(lang: Lang, day: PhoneDay, old: readonly [string, string]) {
  const c = COPY[lang], l = lang === "zh" ? 0 : 1;
  const round = (go: string, label: string, icon: string, cls = "") => `<button type="button" class="pui-round${cls}" data-go="${go}" aria-label="${label}" title="${label}">${icon}</button>`;
  const top = (title: string) => `<div class="pui-handle" aria-hidden="true"></div><header class="pui-nav"><p><b>${title}</b></p><button type="button" class="pui-done" data-go="today">${c.close}</button></header>`;
  const para = (key: string, time: string, text: string, attr: [string, string] | null, cls = "") =>
    `<button type="button" class="pui-para${cls}" data-para="${key}" title="${c.playHint}"><span class="pui-when"><time${attr ? ` ${attr[0]}` : ""}>${time}</time>${ICON.speaker}</span><span class="pui-p"${attr ? ` ${attr[1]}` : ""}>${esc(text)}</span></button>`;

  const todayView = `<section class="pv" data-pview="today" aria-label="${c.today}">
<header class="pui-nav">${round("settings", c.settings, ICON.info, " tap")}<p><b>${c.today}</b><small data-phone-sub>${day.sub}</small></p>${round("calendar", c.allDays, ICON.calendar, " tap")}</header>
<div class="pui-list" data-phone-list><div class="pui-flow"><p class="pui-label pui-label-ai">${appleIntelligenceIcon("ai-grad-phone-summary", 13)}<span>${c.summary}</span></p><div class="pui-card pui-summary" data-phone-summary>${esc(day.summary)}</div><p class="pui-label">${c.transcript}</p><div class="pui-card">
${para("old", old[0], old[1], null)}
<p class="pui-mark">${FLAG}<time data-phone-before-time>${day.beforeTime}</time></p>
${para("before", day.beforeTime, day.before, ["data-phone-before-time", "data-phone-before"])}
${para("now", day.at, day.text, ["data-phone-time", "data-phone-final"], " pui-now")}
</div></div></div>
<div class="pui-play" data-player hidden>
<button type="button" class="pui-play-btn" data-play-toggle aria-label="${c.pause}">${ICON.pause}${ICON.play}</button>
<p><span data-play-text></span><time data-play-time></time></p>
<button type="button" class="pui-play-x" data-play-close aria-label="${c.stopPlay}">${ICON.close}</button>
<i class="pui-prog"><i data-play-bar></i></i>
</div>
<nav class="pui-tabs" aria-label="Phemo"><button type="button" class="pui-search pui-search-ai" data-go="search" aria-label="${c.search}">${appleIntelligenceIcon("ai-grad-phone-bar", 16)}<i>${c.search}</i></button>${round("todos", c.todos, ICON.todo, " tap")}</nav>
</section>`;

  const cells = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1, h = HOURS[d];
    if (d === TODAY) return `<button type="button" class="pc-day pc-today" data-go="today" aria-label="${c.openDay(d)}, ${c.today}"><b>${d}</b><i></i></button>`;
    return `<span class="pc-day${h ? " has" : ""}"><b>${d}</b>${h ? `<small>${h}${c.hour}</small>` : ""}</span>`;
  }).join("");
  const calendarView = `<section class="pv pui-sheet" role="dialog" data-pview="calendar" aria-label="${c.allDays}" hidden>
${top(c.allDays)}
<div class="pv-body">
<p class="pc-month"><b>${c.month}</b><small>${c.monthTotal}</small></p>
<div class="pui-card pc-grid">${c.week.map((w) => `<em aria-hidden="true">${w}</em>`).join("")}${cells}</div>
</div>
</section>`;

  const todo = (title: string, due: string | null, done: boolean) => `<div class="pt-row${done ? " done" : ""}"><button type="button" class="pt-check" data-todo aria-pressed="${done}" aria-label="${c.markDone}: ${esc(title)}">${ICON.check}</button><p><b>${esc(title)}</b>${due ? `<small>${ICON.calendar}${due}</small>` : ""}</p></div>`;
  const todosView = `<section class="pv pui-sheet" role="dialog" data-pview="todos" aria-label="${c.todos}" hidden>
${top(c.todos)}
<div class="pv-body">
<p class="pui-label">${c.open}</p>
<div class="pui-card">${c.openTodos.map(([t, due]) => todo(t!, due!, false)).join("")}</div>
<p class="pui-label">${c.done}</p>
<div class="pui-card">${c.doneTodos.map((t) => todo(t, null, true)).join("")}</div>
</div>
</section>`;

  const at = old[1].toLowerCase().indexOf(c.query.toLowerCase());
  const hit = at < 0 ? esc(old[1]) : `${esc(old[1].slice(0, at))}<b>${esc(old[1].slice(at, at + c.query.length))}</b>${esc(old[1].slice(at + c.query.length))}`;
  const searchView = `<section class="pv pui-sheet" role="dialog" data-pview="search" aria-label="${c.search}" hidden>
<div class="pui-handle" aria-hidden="true"></div><header class="pui-nav pui-intelligence-nav">${round("intelligence-settings", c.aiSettings, ICON.gear)}<p><b class="pui-ai-title">${appleIntelligenceIcon("ai-grad-phone-sheet", 14)}<span>${c.intelligence}</span></b></p><button type="button" class="pui-done" data-go="today">${c.close}</button></header>
<div class="pv-body">
<form class="pui-card pui-ask-form" data-demo-ask><input data-search-q value="${c.query}" placeholder="${c.search}" aria-label="${c.search}"><div class="pui-image-input" data-image-preview hidden><img data-attached-image alt=""><button type="button" data-remove-image aria-label="${c.removeImage}">${ICON.close}</button></div><div class="pui-composer-tools"><select data-look-back aria-label="${c.lookBack}"><option value="0">${c.allRecordings}</option><option value="1">${c.today}</option><option value="7">${c.last7}</option><option value="30">${c.last30}</option></select><button type="button" class="pui-attach" data-add-image aria-label="${c.attach}">${ICON.plus}</button><input type="file" accept="image/*" data-image-file hidden><button type="submit" class="pui-send" aria-label="${c.send}">${ICON.send}</button></div></form>
<p class="pg-foot" data-image-hint hidden>${c.imageHint}</p><button type="button" class="pui-example" data-example>${c.example}</button>
<div class="pui-card pui-answer" data-demo-review hidden><p class="ps-group">${c.sampleReview}</p><p>${esc(old[1])}</p></div>
<div class="pui-card pui-answer" data-demo-answer hidden><p class="ps-group">${c.answer}</p><p data-demo-answer-text>${esc(old[1])}</p></div>
<div class="pui-card ps-hits" data-search-hits>
<p class="ps-group">${c.groupTodos}</p>
<button type="button" class="ps-hit ps-todo" data-go="todos"><i></i><span>${c.todoHit[0]}<b>${c.todoHit[1]}</b>${c.todoHit[2]}</span></button>
<p class="ps-group">${c.groupText}</p>
<button type="button" class="ps-hit" data-go="today" data-flash="old"><time>${c.hitDate} ${old[0]}</time><span>${hit}</span></button>
</div>
<div class="ps-empty" data-search-empty hidden><p>${c.empty}</p><button type="button" data-search-fill>${c.tryQuery}</button></div>
</div>
</section>`;

  const intelligenceSettingsView = `<section class="pv pui-sheet" role="dialog" data-pview="intelligence-settings" aria-label="${c.aiSettings}" hidden>
${top(c.aiSettings).replace('data-go="today"', 'data-go="search"')}
<div class="pv-body"><div class="pui-card pui-agent-info"><p class="pui-ai-title">${appleIntelligenceIcon("ai-grad-phone-settings", 15)}<b>${c.intelligence}</b></p><p>${c.onDevice}</p></div></div></section>`;

  const line = (k: string, v: string) => `<p class="pe-row"><span>${k}</span><em>${v}</em></p>`;
  const link = (href: string, label: string, dialog = true, value = "") => `<a class="pe-row" href="${href}"${dialog ? " data-dialog" : ""}><span>${label}</span>${value ? `<em>${value}</em>` : ""}${ICON.next}</a>`;
  const settingsView = `<section class="pv pui-sheet" role="dialog" data-pview="settings" aria-label="${c.settings}" hidden>
${top(c.settings)}
<div class="pv-body">
<p class="pui-label">Apple Watch</p>
<div class="pui-card">${line(c.recording, "")}${line(c.connection, c.connected)}${line(c.lastSaved, c.now)}</div>
<p class="pui-label">iCloud</p>
<div class="pui-card">${line(c.audio, "256 MB")}</div><p class="pg-foot">${c.exports}</p>
<p class="pui-label">${c.agentTitle}</p><div class="pui-card pui-agent-info"><p>${c.agentNote}</p><p>${c.agentPrompt}</p><button type="button" data-copy="${esc(c.agentPrompt)}">${c.copy}</button></div>
<p class="pui-label">${c.about}</p>
<div class="pui-card">${link("#privacy-policy", c.policy)}${link("#terms", c.terms)}${link("#faq", c.help, false)}${link("#whats-new", c.version, true, VERSION)}</div>
</div>
</section>`;

  return `<div class="pui" data-phone data-view="today">
<div class="pui-status" aria-hidden="true"><span data-clock>${day.at}</span><span class="pui-batt"></span></div>
${todayView}
<button type="button" class="pui-sheet-backdrop" data-sheet-backdrop data-go="today" aria-label="${c.close}" hidden></button>
${calendarView}
${todosView}
${searchView}
${intelligenceSettingsView}
${settingsView}
</div>`;
}
