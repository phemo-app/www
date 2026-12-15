/**
 * The home hero: one figure for the whole product, drawn after the code.
 * Your iCloud spans the top with its two stores: the audio the watch uploads (CloudKit), and the text, marks and
 * to-dos, which are also the Markdown folder in iCloud Drive. Under it the Apple Watch hears sound (the bubble shows
 * the day's audio, no text) and saves it straight to iCloud; the iPhone fetches it from there and turns it into text
 * a stretch at a time; the agent reads the Markdown through the skill or MCP, which are the agent's way in and so
 * sit on its rail, outside iCloud. Four measured rails carry the three kinds of data: audio (up from the watch,
 * down to the iPhone), text, read-only access.
 * The iPhone is the app itself in small (src/phone.ts): its buttons open the app's pages.
 * The agent panel is the page's one place for the prompt: the complete sentence for the outcome being played (it
 * also sets the agent up) with its copy button, the outcomes to pick from and the agents it works with.
 * Rendered in its final state (works without JavaScript); site-client/main.mjs replays it on demand.
 */
import { secondaryAgent } from "./agents";
import { appleIntelligenceIcon } from "./apple-intelligence";
import { liveWatch } from "./live";
import { ICON, phone, phoneData } from "./phone";
import { USE_CASES } from "./usecases";

type Lang = "zh" | "en";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FILE = "2026-11-28.md";

const COPY = {
  zh: {
    h1: ["一日万言，", "句句有着落。"],
    sub: "你的话，只在你自己的 iCloud。",
    privacy: "无 Phemo 服务器 · 无账号 · 不收集数据",
    availability: "在支持并启用 Apple 智能的 iPhone 上使用，受语言和地区可用性限制。",
    demos: [["today", "每天的要点", "Apple 智能从录音中提炼摘要。"], ["playback", "回听原声", "点一段文字，回到说话的那一刻。"], ["search", "问 Apple 智能", "搜索和提问，一个输入框。回答附上原文。"], ["todos", "待办事项", "把说过的承诺整理为待办。"]],
    soon: "在 App Store 下载", fine: "$9.90 · 一次买断",
    label: "演示：手表把声音直接存进你的 iCloud，iPhone 取回转成文字，再由原生 Apple 智能整理摘要、回答问题和提炼待办",
    cloud: "你的 iCloud", account: "只在你的账户里，全程同步", syncing: "同步中…", synced: "已同步",
    a: ["录音", "手表直传"], bc: ["文字 · 标记 · 待办", "iCloud 云盘 › Phemo", "每天一份"],
    tags: ["录音", "取回转写", "文字<i> · Markdown</i>", "Apple 智能"],
    recorded: "今天已录", segs: (n: number) => `${n} 段对话 · 只录人声`, ctx: (label: string, n: number) => `${label} · 已录 ${n} 分钟`,
    simulate: "模拟说一段话", again: "换一段再说", hint: "手表、表冠和手机上的按钮都能点",
    date: "11月28日 周六", dur: (h: number, m: number) => `${h}小时${m}分钟`, marks: "2 个标记",
    old: ["08:42", "记得给车续保险，保单这个月底到期，顺便问问能不能加上划痕险。"] as const,
  },
  en: {
    h1: ["Make every ", "word count."],
    sub: "Your words stay in your own iCloud.",
    privacy: "No Phemo server · No account · No data collected",
    availability: "Requires a supported iPhone with Apple Intelligence enabled. Language and regional availability apply.",
    demos: [["today", "Daily highlights", "Summaries from your recordings."], ["playback", "Hear the original", "Tap the text to hear the original."], ["search", "Ask Apple Intelligence", "Search, ask, return to the source."], ["todos", "To-dos", "Your spoken commitments, organized."]],
    soon: "Download on App Store", fine: "$9.90 · pay once",
    label: "Demo: the watch saves sound straight to your iCloud, the iPhone fetches it and turns it into text, and native Apple Intelligence creates summaries, answers and to-dos",
    cloud: "Your iCloud", account: "Only in your account, in sync all the way", syncing: "Syncing…", synced: "In sync",
    a: ["Audio", "From the watch"], bc: ["Text · marks · to-dos", "iCloud Drive › Phemo", "a file a day"],
    tags: ["audio", "to transcribe", "text<i> · Markdown</i>", "Apple Intelligence"],
    recorded: "Recorded today", segs: (n: number) => `${n} conversations · speech only`, ctx: (label: string, n: number) => `${label} · ${n} min in`,
    simulate: "Try speaking", again: "Say another", hint: "Tap the watch, its crown, or any button on the phone",
    date: "Sat, Nov 28", dur: (h: number, m: number) => `${h} hr, ${m} min`, marks: "2 marks",
    old: ["08:42", "Remember to renew the car insurance, the policy runs out this month. Ask if scratch cover can be added."] as const,
  },
};

/**
 * Where each outcome sits in a long day: the time the passage is said (`at`), when its conversation began
 * (`start`), what the conversation is, and the paragraph said just before it (`before`, already transcribed on
 * the iPhone).
 */
const DEPTH: Record<string, { at: string; start: string; label: [string, string]; before: [string, string] }> = {
  proposal: { at: "14:32", start: "14:05", label: ["客户会", "Meeting"], before: ["我们三个仓现在都是纸质单据加 Excel，月底盘点要关仓两天，差异率一直在百分之三上下。", "All three warehouses still run on paper slips and Excel. The month-end count closes us for two days, and the variance stays around three percent."] },
  bugfix: { at: "09:41", start: "09:30", label: ["站会", "Standup"], before: ["支付回调的重试已经合进主干了，今天灰度到百分之十，我盯一下错误率。", "The payment callback retry is merged. It goes to ten percent today, and I'll watch the error rate."] },
  crm: { at: "11:05", start: "10:41", label: ["销售电话", "Sales call"], before: ["我们一共两百多个账号，财务、仓储、销售三个部门都在用，最怕的就是月底对不上账。", "We have a bit over two hundred seats across finance, warehousing and sales. What we dread most is the books not matching at month end."] },
  research: { at: "17:30", start: "17:02", label: ["用户访谈", "Interview"], before: ["我是做运营的，每天第一件事就是看昨天的数据，看板上没有的就得自己导出来算。", "I'm in operations. The first thing I do every day is check yesterday's numbers, and whatever the dashboard lacks I export and work out myself."] },
  doctor: { at: "16:20", start: "16:11", label: ["门诊", "Clinic"], before: ["最近睡得怎么样？上次说的每天走半小时，坚持下来了吗？", "How have you been sleeping? And the half-hour walk every day we talked about, have you kept it up?"] },
  lecture: { at: "10:15", start: "09:40", label: ["线性代数", "Lecture"], before: ["先回顾一下上节课：特征向量就是被矩阵作用以后方向不变的向量，只是长度乘了一个倍数。", "A quick recap of last time: an eigenvector keeps its direction when the matrix acts on it; only its length is scaled."] },
  family: { at: "20:10", start: "19:58", label: ["晚饭后", "After dinner"], before: ["下周末大家都在家吗？小姨说她周六一早到，住一晚再走。", "Is everyone home next weekend? Auntie says she'll arrive early on Saturday and stay one night."] },
  weekly: { at: "18:00", start: "17:41", label: ["周会", "Weekly sync"], before: ["先过一下各组的进展，每组两分钟，卡住的事情单独拿出来说。", "Let's go through each team's progress, two minutes each, and take anything blocked separately."] },
};
/** The day runs 07:00–23:00; recording started at 07:05. Speech comes in stretches; silence is not recorded. */
const DAY = [7 * 60, 23 * 60] as const;
const STARTED = 7 * 60 + 5;
const TALK = [[7.3, 7.7], [8.4, 9.1], [9.5, 9.95], [10.05, 11.8], [12.2, 12.9], [13.7, 15.1], [15.6, 16.6], [17.1, 18.2], [19, 19.5], [19.9, 20.7], [21.4, 21.9]];
const minutes = (hm: string) => { const [h, m] = hm.split(":").map(Number); return h! * 60 + m!; };
const hm = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const span = (min: number, zh: boolean) => { const h = Math.floor(min / 60), m = min % 60; return zh ? `${h} 小时 ${m} 分` : `${h} h ${m} min`; };
const BARS = 72;
function wave(talk: boolean) {
  let d = "";
  for (let i = 0; i < BARS; i++) {
    const t = (DAY[0] + (i + .5) * (DAY[1] - DAY[0]) / BARS) / 60;
    const on = talk && TALK.some(([a, b]) => t >= a! - .1 && t <= b! + .1);
    const h = on ? 6 + Math.round(30 * Math.abs(Math.sin(i * 12.9898)) ** 1.6 * (.55 + .45 * Math.abs(Math.cos(i * .37)))) : .01;
    d += `M${i + .5},${(20 - h / 2).toFixed(2)}v${h}`;
  }
  return `<svg viewBox="0 0 ${BARS} 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
}
/** The iCloud glyph (drawing: Simple Icons 16.38.1, CC0), in iCloud's blue. See NOTICE.md. */
const ICLOUD = '<svg class="icloud" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="icg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc5fb"/><stop offset="1" stop-color="#1c7ff5"/></linearGradient></defs><path fill="url(#icg)" d="M13.762 4.29a6.51 6.51 0 0 0-5.669 3.332 3.571 3.571 0 0 0-1.558-.36 3.571 3.571 0 0 0-3.516 3A4.918 4.918 0 0 0 0 14.796a4.918 4.918 0 0 0 4.92 4.914 4.93 4.93 0 0 0 .617-.045h14.42c2.305-.272 4.041-2.258 4.043-4.589v-.009a4.594 4.594 0 0 0-3.727-4.508 6.51 6.51 0 0 0-6.511-6.27z"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const bars = (n: number) => Array.from({ length: n }, (_, i) => `<i style="--i:${i};--h:${35 + ((i * 37) % 65)}%"></i>`).join("");
const RAILS = [0, 1, 2, 3, 4];

const summaries: Record<string, [string, string]> = {
  proposal: ["三仓试点先做入库与盘点，预算不超过四十万。周五前交方案与报价，下周二确认细节。", "Pilot receiving and stock counts in three warehouses, within a 400k budget. Proposal and quote due Friday; details next Tuesday."],
  bugfix: ["短信验证码返回时，iOS 27 登录页闪退。排查自动填充回调，今天下午发热修。", "The iOS 27 login screen crashes after SMS verification. Investigate the autofill callback and ship a hotfix this afternoon."],
  family: ["整理晚饭后说过的家庭安排，保留每一项的原话。", "Keep the family plans from after dinner together, with the original passages."],
};

export function scene(lang: Lang) {
  const c = COPY[lang], l = lang === "zh" ? 0 : 1, zh = lang === "zh";
  const cases = USE_CASES.filter(u => ["proposal", "bugfix", "family"].includes(u.id)).map((u) => {
    const x = DEPTH[u.id]!, at = minutes(x.at), since = at - DAY[0], total = Math.round(since * .62), conv = at - minutes(x.start);
    const elapsed = at - STARTED;
    return {
      id: u.id, title: u.title[l]!, short: u.short[l]!, summary: summaries[u.id]![l]!,
      at: x.at, now: +(since / (DAY[1] - DAY[0]) * 100).toFixed(2), ctx: c.ctx(x.label[l]!, conv), total: span(total, zh), segs: c.segs(Math.round(since / 11)),
      sub: `${c.date} · ${c.dur(Math.floor(total / 60), total % 60)} · ${c.marks}`,
      sentences: u.speech[l]!, before: x.before[l]!, beforeTime: hm(at - 3), timer: `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}:14`,
    };
  });
  const first = cases[0]!;
  const full = (u: typeof first) => u.sentences.join(zh ? "" : " ");
  const data = { cases, join: zh ? "" : " ", copy: { simulate: c.simulate, again: c.again, syncing: c.syncing, synced: c.synced }, phone: phoneData(lang, c.old) };

  return `<section class="journey" id="intelligence" data-journey data-stage="done" aria-label="${c.label}">
<div class="stage">
<div class="band-bg" aria-hidden="true"></div>
<svg class="rails" aria-hidden="true">${RAILS.map((i) => `<path class="rail r${i}" data-rail="${i}"/><path class="rail-on r${i} is-on" data-rail-on="${i}" pathLength="1"/>`).join("")}<g data-packets></g></svg>
<div class="rail-tags" aria-hidden="true">${[...c.tags, "iCloud Drive"].map((t, i) => `<span class="rail-tag r${i}" data-tag="${i}">${t}</span>`).join("")}</div>

<div class="band-head">${ICLOUD}<div class="cloud-promise"><b>${c.sub}</b><ul class="j-privacy">${c.privacy.split(" · ").map(t => `<li><span aria-hidden="true">✓</span>${t}</li>`).join("")}</ul></div><span class="band-sync" data-cloud-status>${c.synced}</span></div>
<div class="slot slot-a" data-anchor="a"><span class="slot-ico">${ICON.audio}</span><p><b>${c.a[0]}</b><small>${c.a[1]}</small></p></div>
<div class="slot slot-bc" data-anchor="bc"><span class="slot-ico">${ICON.text}</span>
<p><b>${c.bc[0]}</b><small><span>${c.bc[1]}</span><code>${FILE}</code><span>${c.bc[2]}</span></small></p></div>

<div class="st st-watch">
<div class="bubble">
<div class="bub-top"><p><b>${c.recorded} <span data-day-total>${first.total}</span></b><small data-day-segs>${first.segs}</small></p><span class="bars" aria-hidden="true">${bars(7)}</span></div>
<div class="bub-track"><div class="bub-wave rest">${wave(false)}</div><div class="bub-wave past" data-day-past style="clip-path:inset(-4px ${100 - first.now}% -4px 0)">${wave(true)}</div><span class="bub-now" data-day-now style="left:${first.now}%"></span></div>
<p class="bub-ctx"><time data-spoken-time>${first.at}</time><span data-spoken-ctx>${esc(first.ctx)}</span></p>
</div>
<div class="wdev"><div data-anchor="watch">${liveWatch(lang, { interactive: true, clock: first.at, timer: first.timer })}</div>
<button class="simulate" type="button" data-simulate>${MIC}<span data-simulate-label>${c.simulate}</span></button>
<p class="st-hint">${c.hint}</p></div>
</div>

<div class="st st-phone">
<figure class="dev iphone" data-anchor="phone"><div class="scr">${phone(lang, { summary: first.summary, at: first.at, sub: first.sub, text: full(first), before: first.before, beforeTime: first.beforeTime }, c.old)}</div><picture class="bez"><source type="image/webp" srcset="/bezels/iphone-17-pro-silver.webp"><img src="/bezels/iphone-17-pro-silver.png" alt="" width="600" height="1227" decoding="async"></picture></figure>
</div>

<div class="st st-agent">
<div class="panel intelligence-panel" data-anchor="agent">
<h2 class="ai-heading">${appleIntelligenceIcon("ai-grad-hero", 22)}<span class="ai-grad-text">Apple Intelligence</span><span class="ai-chip">${zh ? "设备端原生" : "On-device"}</span></h2>
<nav class="demo-steps" aria-label="${zh ? "体验 Phemo" : "Explore Phemo"}">${c.demos.map(([view, title, body], i) => `<button type="button" data-demo-view="${view}" aria-pressed="${i === 0}"><span>0${i + 1}</span><div><b>${title}</b><p>${body}</p></div></button>`).join("")}</nav>
<p class="demo-note">${zh ? "交互演示 · 示例内容" : "Interactive demo · sample content"}</p>
</div>
${secondaryAgent(lang)}
</div>
</div>
<script type="application/json" data-journey-data>${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</section>`;
}
