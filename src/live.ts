/**
 * The watch drawn in HTML, and the release notes.
 * - liveWatch: the watch recording screen drawn in HTML after the app's ContentView (wordmark top left, clock top
 *   right, the animated mark, phase, timer and marks, the hint), and an ordinary watch face behind it;
 *   data-state="face" | "app" picks one. watchFace is that face alone.
 * - VERSION / releaseNotes: the version named in the footer and the notes its dialog shows.
 */
import { WORDMARK_ART } from "./wordmark";

type Lang = "zh" | "en";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function pic(src: string, alt: string, cls: string, lazy = true) {
  const [w,h] = src.includes("watch-crown") ? [34,104] : src.includes("bezels") ? [560,880] : [416,496];
  return `<picture class="${cls}"><source type="image/webp" srcset="${src}.webp"><img src="${src}.png" alt="${alt}" width="${w}" height="${h}" decoding="async"${lazy ? ' loading="lazy"' : ""}></picture>`;
}

const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/**
 * The watch face behind the app: an ordinary face (date, time, three everyday complications) with nothing of
 * Phemo on it. While recording, the system's microphone indicator shows at the top.
 */
function face(zh: boolean, clock: string) {
  const ring = (cls: string, pct: number, inner: string) => `<span class="fc ${cls}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" pathLength="100" stroke-dasharray="75 25"/><circle class="on" cx="18" cy="18" r="15.5" pathLength="100" stroke-dasharray="${pct * .75} 100"/></svg>${inner}</span>`;
  return `<div class="wface" role="img" aria-label="${zh ? "录音时的表盘，顶部是麦克风使用标志" : "A watch face while recording, with the microphone indicator at the top"}">
<span class="wmic">${MIC}</span>
<span class="fdate">${zh ? "周六 28" : "SAT 28"}</span>
<span class="ftime" data-clock>${clock}</span>
<span class="fcs">${ring("temp", 62, "<b>22°</b>")}${ring("move", 48, `<b>6.2</b><i>${zh ? "公里" : "KM"}</i>`)}${ring("batt", 86, "<b>86</b><i>%</i>")}</span>
</div>`;
}

/** The watch showing only its face, as it looks after the Digital Crown is pressed during a recording. */
export function watchFace(lang: Lang, opts: { lazy?: boolean; clock?: string } = {}) {
  const lazy = opts.lazy ?? true;
  return `<figure class="dev watch live" data-state="face" data-rec="1"><div class="scrwrap">${face(lang === "zh", opts.clock ?? "10:09")}</div>${pic("/bezels/watch-s11-46-natural", "", "bez", lazy)}</figure>`;
}

const FLAG = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 1v10M2.2 1.6h7.2L7.6 4.3l1.8 2.7H2.2" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg>';

/**
 * The watch: the recording screen over the watch face. data-state="face" | "app", data-rec="1" while recording.
 * Interactive: the screen and the crown are buttons; the crown goes to the watch face and back. The clock (data-clock) and the timer
 * (data-watch-timer) are set by site-client/main.mjs for the moment being played.
 */
export function liveWatch(lang: Lang, opts: { lazy?: boolean; interactive?: boolean; clock?: string; timer?: string } = {}) {
  const zh = lang === "zh";
  const lazy = opts.lazy ?? false;
  const clock = opts.clock ?? "10:09", timer = opts.timer ?? "3:04:12";
  const alt = zh ? "Apple Watch 上的 Phemo：正在录制说话，2 个标记" : "Phemo on Apple Watch: recording speech, 2 marks";
  const bezel = opts.interactive ? "/bezels/watch-s11-46-natural-nocrown" : "/bezels/watch-s11-46-natural";
  const extra = opts.interactive
    ? `<button type="button" class="crown" data-act="crown" aria-label="${zh ? "按下表冠" : "Press the Digital Crown"}">${pic("/bezels/watch-crown", "", "cimg", lazy)}</button>`
    : "";
  const screen = opts.interactive ? `<button type="button" class="tapscr" data-act="screen" aria-label="${zh ? "轻点标记" : "Tap to mark"}"></button>` : "";
  const ui = `<div class="wui" role="img" aria-label="${alt}">
<div class="wui-top"><span class="wui-logo">${WORDMARK_ART}</span><span class="wui-clock" data-clock>${clock}</span></div>
<svg class="wmark2" data-mark${opts.interactive ? ' data-role="watch-mark"' : ""} data-state="${opts.interactive ? "still" : "speak"}" data-weight="1.15" viewBox="0 0 120 120" aria-hidden="true"></svg>
<span class="wui-cap">${zh ? "正在录制说话" : "Recording speech"}</span>
<span class="wui-meta"><b data-watch-timer>${timer}</b><i>${FLAG}2</i></span>
<span class="wui-hint">${zh ? "轻点标记 · 长按停止" : "Tap to mark · Hold to stop"}</span>
</div>`;
  return `<figure class="dev watch live" data-state="app" data-rec="1"${opts.interactive ? " data-watch" : ""}>
<div class="scrwrap">
${opts.interactive ? face(zh, clock) : ""}
<div class="wapp">${ui}${screen}</div>
</div>
${pic(bezel, "", "bez", lazy)}${extra}
</figure>`;
}

/** Current App Store release version, matching MARKETING_VERSION. */
export const VERSION = "1.0.6";

/** Release notes, newest first: what changed for the person using it. */
interface Release { tag: string; date: string; items: string[] }
const RELEASES: Record<Lang, { lead: string; releases: Release[] }> = {
  zh: {
    lead: `Phemo ${VERSION} 现已在全球 App Store 上线，全面原生适配 Apple 智能。`,
    releases: [
      { tag: "1.0.6 正式版", date: "2026 年 12 月 15 日", items: ["全球统一原生适配 Apple Intelligence：所有地区均直接由设备端 Apple 模型生成每日摘要、问答与待办，零第三方 AI 中转", "全新对话式问答界面与底部输入框，参考转写默认折叠，支持多轮追问与原文一键回听", "支持全球 App Store 发行（含中国内地，京ICP备2026086388号-1A）"] },
      { tag: "1.0.0 正式版", date: "2026 年 12 月 6 日", items: ["正式上架 App Store：Apple Watch 录音、iPhone 本地转写、Apple 智能摘要与带出处问答、确认后写入提醒事项与日历", "你的话只在你自己的 iCloud：无 Phemo 服务器、无账号、不收集数据", "每日 Markdown 自动同步到 iCloud 云盘，供你和个人 AI 助手按需读取"] },
      { tag: "内测版", date: "2026 年 11 月 29 日", items: ["不再需要任何 Phemo 服务器，也不需要注册账号：手表把录音直接存进你的 iCloud", "“今天”打开就在最新一段，更早的内容往上翻；转写进行时滚动依然流畅", "Agent 页分“这台 iPhone”和“我的 Mac”：在手机上点“复制”，这件事和你说过的话一起带上，也可以发成文件", "日历、待办页、搜索；点任何一段文字，从那一句开始回听", "每天的内容自动写进 iCloud 云盘，agent 随时读到最新"] },
      { tag: "产品更新", date: "2026 年 11 月 28 日", items: ["内置总结、要点和待办仅使用支持的 iPhone 上的 Apple 智能，不再提供 AI 服务配置", "未启用 Apple 智能时，以及在中国区版本中，让你的 agent 读取 Markdown，由它总结并完成工作"] },
      { tag: "内测版", date: "2026 年 11 月 27 日", items: ["转写改在你的 iPhone 上完成，录音不再经过任何服务器", "手表：轻点开始、轻点标记重点、长按停止；iPhone 时间线上显示标记", "全新 iOS 27 和 watchOS 26 界面，采用 Liquid Glass", "录音、文字、要点和待办只存在你自己的 iCloud"] },
      { tag: "首个内测版", date: "2026 年 11 月 26 日", items: ["Apple Watch 全天录音，只录有人说话的片段", "来电、Siri 结束后自动续录", "iPhone 上的今天、待办和搜索", "通过 skill 和 MCP 让你的 AI 助手读取"] },
    ],
  },
  en: {
    lead: `Phemo ${VERSION} is now available globally on the App Store, built natively for Apple Intelligence.`,
    releases: [
      { tag: "1.0.6 Release", date: "15 December 2026", items: ["Unified globally on native Apple Intelligence: daily summaries, cited Q&A, and commitments run directly on Apple's on-device models across all territories with no third-party AI relay", "Conversational Intelligence Q&A with bottom composer, collapsed reference transcripts, multi-turn follow-ups, and one-tap jump back to playback", "Global App Store availability including China mainland"] },
      { tag: "1.0.0 Release", date: "6 December 2026", items: ["Now available on the App Store: Apple Watch recording, on-device iPhone transcription, Apple Intelligence summaries and cited answers, confirmed Reminders and Calendar exports", "Your words stay in your own iCloud: no Phemo server, no account, no data collected", "Readable daily Markdown syncs automatically to iCloud Drive for you and your personal AI agents"] },
      { tag: "Beta", date: "29 November 2026", items: ["No Phemo server at all, and no account: the watch saves audio straight to your iCloud", "Today opens at the newest text, with earlier text above it, and scrolls smoothly while it transcribes", "The Agent page has This iPhone and My Mac: on the phone, Copy takes the task together with what you said, or sends it as a file", "Calendar, a To-dos page and search; tap any paragraph to hear it from that sentence", "Each day is written to iCloud Drive automatically, so your agent always reads the latest"] },
      { tag: "Product update", date: "28 November 2026", items: ["Built-in summaries, highlights and to-dos now use only Apple Intelligence on supported iPhones; AI service configuration has been removed", "Without Apple Intelligence, and in the China storefront, have your agent read the Markdown, summarise it and do the work"] },
      { tag: "Beta", date: "27 November 2026", items: ["Transcription now happens on your iPhone; audio no longer passes through any server", "Watch: tap to start, tap to mark a moment, hold to stop; marks show on the iPhone timeline", "New iOS 27 and watchOS 26 design with Liquid Glass", "Audio, text, highlights and to-dos live only in your own iCloud"] },
      { tag: "First beta", date: "26 November 2026", items: ["All-day recording on Apple Watch, keeping only the parts where someone speaks", "Resumes by itself after calls and Siri", "Today, To-dos and Search on iPhone", "Let your AI assistant read it through a skill or MCP"] },
    ],
  },
};

/** The body of the release-notes dialog. */
export function releaseNotes(lang: Lang) {
  const c = RELEASES[lang];
  return `<p class="updated">${c.lead}</p>
<div class="releases">${c.releases.map((r) => `<section class="rel"><header><span class="tag">${r.tag}</span><time>${r.date}</time></header><ul>${r.items.map((i) => `<li>${i}</li>`).join("")}</ul></section>`).join("")}</div>`;
}
