/** Localized product illustrations. These are interactive examples, never App Store screenshots. */
import { appleIntelligenceIcon } from "./apple-intelligence";
type Lang = "zh" | "en";
const COPY = {
  en: {
    eyebrow: "YOUR WORDS, WITH A WAY BACK",
    title: "Remember the decision.\nKeep the original.",
    intro: "Ask about a conversation, check the exact words, then decide what happens next. Apple Intelligence works with your recordings on your iPhone.",
    demo: "Interactive example · fictional conversation", ask: "Ask Phemo", question: "What did we agree about the launch?",
    answer: "The launch is Friday. You offered to send the revised proposal on Thursday, after Maya checks the numbers.",
    source: "Source · Tuesday, 14:32", original: "“Let's launch on Friday. I'll send the revised proposal on Thursday, once Maya has checked the numbers.”",
    show: "Read the original", hide: "Close original", next: "Turn the promise into a reminder", confirm: "Review before adding",
    task: "Send the revised proposal", due: "Thursday · confirm the date in Phemo", saved: "Example confirmed — your calendar was not changed", add: "Confirm example",
    steps: ["01 / RECORD", "02 / UNDERSTAND", "03 / ACT"],
    cards: [
      ["Find the meaning", "Search for the idea you remember, even when you forget the exact phrase. Answers link to the original passage.", "search"],
      ["See the whole day", "Conversation summaries become a daily picture. Review a selected period without losing the end of a long day.", "day"],
      ["Follow through", "Review a commitment and its date, then add it to Reminders or Calendar. The original stays one tap away.", "task"],
      ["Use your Apple tools", "Shortcuts, optional Spotlight and Siri discovery, translation and Writing Tools fit the way you already work.", "apple"],
      ["Keep the whiteboard", "Choose a photo, review its on-device description and save it beside the day's exported recordings.", "photo"],
      ["Bring your own agent", "Readable Markdown in your own iCloud Drive lets your personal agent work with the context you choose.", "file"],
    ],
    privacyTitle: "Choose where your words go.",
    local: "On your devices", localText: "Recording, supported speech recognition, daily summaries and local search.",
    cloud: "Your iCloud", cloudText: "Your recordings and readable exports sync through your own Apple Account.",
    pcc: "Optional Apple private cloud", pccText: "In enabled builds, complex questions can use Private Cloud Compute with your permission. Device eligibility and Apple usage limits apply.",
    priceTitle: "One purchase. Your memories.", price: "$9.90", once: "US price · pay once", priceBody: "Includes the iPhone and Apple Watch apps.",
    status: "Available on the App Store", territories: "Available globally on the App Store, including China mainland, Hong Kong, Macao and Taiwan.",
    aiBadge: "Built for Apple Intelligence",
    limitations: "Local prices appear in the App Store. iCloud storage and Apple cloud quotas are separate.",
    contact: "Download on App Store", example: "Example", availability: "Check compatibility before purchasing",
  },
  zh: {
    eyebrow: "每个结论，都找得到原话",
    title: "记得当时的决定。\n也留住当时的话。",
    intro: "问起一段对话，核对原话，再决定下一步。Apple 智能在你的 iPhone 上整理录音，让记录真正派上用场。",
    demo: "交互示例 · 虚构对话", ask: "问 Phemo", question: "发布的事，我们最后怎么定的？",
    answer: "发布定在周五。你提出等 Maya 核对完数字后，在周四发送修订版方案。",
    source: "出处 · 周二 14:32", original: "“我们周五发布吧。等 Maya 核对好数字，我周四把修订版方案发过去。”",
    show: "查看原话", hide: "收起原话", next: "把承诺变成提醒", confirm: "添加前，先确认",
    task: "发送修订版方案", due: "周四 · 在 Phemo 中确认具体日期", saved: "示例已确认，没有修改你的日历", add: "确认这个示例",
    steps: ["01 / 记录", "02 / 理解", "03 / 行动"],
    cards: [
      ["想得起意思，就找得到", "记不清原话也能搜索。每个回答带着出处，点一下就回到那段记录。", "search"],
      ["看清一整天", "先整理每段对话，再汇成一天的脉络。按时段复盘，长录音后半段的重要信息也能被看见。", "day"],
      ["说过的事，接着做", "确认承诺和日期，再加入提醒事项或日历。想核对时，原始记录就在手边。", "task"],
      ["融入你熟悉的 Apple 工具", "快捷指令、可选的聚焦搜索与 Siri 内容发现、翻译和写作工具，沿用你习惯的操作。", "apple"],
      ["白板也一起记住", "选择照片，在设备端解读，核对后与当天的录音一起保存到导出文件夹。", "photo"],
      ["交给你自己的 agent", "你自己 iCloud 云盘中的 Markdown，能让个人 agent 读取你选择提供的上下文。", "file"],
    ],
    privacyTitle: "你的话去哪里，由你选择。",
    local: "你的设备", localText: "录音、受支持的语音转写、每日摘要和本地搜索。",
    cloud: "你的 iCloud", cloudText: "录音与可阅读的导出文件，通过你自己的 Apple 账户同步。",
    pcc: "可选的 Apple 私有云", pccText: "在已启用的版本中，经你允许，复杂问答可使用私有云计算。需符合设备条件，并受 Apple 使用额度限制。",
    priceTitle: "买一次，记住自己的生活。", price: "$9.90", once: "美国区价格 · 一次买断", priceBody: "包含 iPhone 与 Apple Watch 应用。",
    status: "现已上架 App Store", territories: "已在全球 App Store 上线（含中国内地、香港、澳门与台湾）。",
    aiBadge: "为 Apple 智能原生打造",
    limitations: "当地价格以 App Store 为准。iCloud 存储与 Apple 云端额度另计。",
    contact: "在 App Store 下载", example: "示例", availability: "购买前，请先确认兼容性",
  },
};
const paths: Record<string, string> = {
  search: '<circle cx="25" cy="25" r="13"/><path d="m35 35 13 13M20 25h10m-5-5v10"/>',
  day: '<rect x="12" y="14" width="40" height="38" rx="8"/><path d="M12 26h40M23 10v8m18-8v8M21 35h20m-20 8h13"/>',
  task: '<circle cx="20" cy="21" r="9"/><path d="m16 21 3 3 6-6m8 3h19M12 42h40m-40 9h27"/>',
  apple: '<path d="m32 8 5 17 17 7-17 6-5 18-6-18-17-6 17-7z"/>',
  photo: '<rect x="10" y="13" width="44" height="38" rx="6"/><circle cx="23" cy="25" r="4"/><path d="m11 46 14-12 8 7 9-12 11 14"/>',
  file: '<path d="M18 8h21l10 11v37H18zM38 8v13h11M25 31h16m-16 8h16m-16 8h10"/>',
};
function icon(kind: string) { return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind]}</svg>`; }
export function intelligence(lang: Lang): string {
  const c = COPY[lang];
  return `<section class="memory-feature" id="intelligence"><div class="wrap">
    <div class="memory-heading"><p class="eyebrow">${c.eyebrow}</p><h2>${c.title.replace("\n", "<br>")}</h2><p>${c.intro}</p></div>
    <div class="memory-demo" data-memory-demo><div class="memory-question"><span class="demo-label">${c.demo}</span><p class="memory-app">✦ ${c.ask}</p><h3>${c.question}</h3><p class="memory-answer">${c.answer}</p>
    <details class="memory-source"><summary>${c.show}<span>${c.source}</span></summary><blockquote>${c.original}</blockquote></details>
    <button class="memory-next" data-memory-next>${c.next}<span aria-hidden="true">↗</span></button></div>
    <div class="memory-action" data-memory-action><p class="demo-label">${c.steps[2]}</p><div class="memory-check" aria-hidden="true">✓</div><h3>${c.confirm}</h3><p class="memory-task">${c.task}</p><p>${c.due}</p><button data-memory-confirm>${c.add}</button><p role="status" data-memory-status data-message="${c.saved}"></p></div></div>
    <div class="memory-grid">${c.cards.map(([title, text, kind]) => `<article>${icon(kind)}<h3>${title}</h3><p>${text}</p></article>`).join("")}</div>
    <div class="memory-privacy"><h3>${c.privacyTitle}</h3><div>${[[c.local,c.localText],[c.cloud,c.cloudText],[c.pcc,c.pccText]].map(([title,text],i)=>`<article><span>0${i+1}</span><h4>${title}</h4><p>${text}</p></article>`).join("")}</div></div>
  </div></section>`;
}
export function pricing(lang: Lang, requirementsTitle: string, requirements: [string, string][]): string {
  const c = COPY[lang];
  return `<section class="memory-pricing" id="pricing"><div class="wrap"><div class="price-card"><div class="price-lead"><p class="ai-dark-badge">${appleIntelligenceIcon("ai-grad-pricing", 18)}<span>${c.aiBadge}</span></p><h2>${c.priceTitle}</h2><p>${c.priceBody}</p></div><div class="price-amount"><strong>${c.price}</strong><span>${c.once}</span><a class="price-cta" href="https://apps.apple.com/app/id6839846234" target="_blank" rel="noopener">${c.contact}</a></div><div class="price-requirements"><h3>${requirementsTitle}</h3><dl class="req">${requirements.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl><p>${c.territories}</p><p>${c.limitations}</p></div></div></div></section>`;
}
export const MEMORY_CSS = `
.no-js .memory-demo button{display:none}.memory-feature{padding:110px 0 70px;background:#e8e8e0}.memory-heading{max-width:730px;margin:0 auto 48px;text-align:center}.eyebrow{font-size:11px!important;font-weight:650;letter-spacing:.12em;text-transform:uppercase;color:#546453}.memory-heading h2{font-size:clamp(32px,5vw,58px);line-height:1.12;letter-spacing:-.045em;margin:18px 0 24px}.memory-heading>p:last-child{font-size:18px;line-height:1.8;color:#62665c}.memory-demo{display:grid;grid-template-columns:1.25fr 1fr;gap:2px;background:#d6d9cd;border:1px solid #cfd2c6;border-radius:28px;overflow:hidden;box-shadow:0 24px 80px #23301b0c}.memory-question,.memory-action{padding:36px;background:#fafaf6;min-width:0}.demo-label{font-size:11px;color:#737a6b;letter-spacing:.04em}.memory-app{font-size:14px;color:#506847;margin:30px 0 16px}.memory-question h3{font-size:23px;letter-spacing:-.02em;line-height:1.45;margin:0 0 20px}.memory-answer{font-size:18px;line-height:1.75}.memory-source{border-top:1px solid #e2e3d9;border-bottom:1px solid #e2e3d9;padding:17px 0;margin:25px 0}.memory-source summary{cursor:pointer;color:#415c37;font-size:14px}.memory-source summary span{display:block;color:#787d72;font-size:11px;margin-top:7px}.memory-source blockquote{margin:20px 0 4px;padding-left:16px;border-left:2px solid #a7b99c;font-size:15px;line-height:1.8;color:#4c5547}.memory-demo button{cursor:pointer;border:1px solid #b6c3ad;background:#edf2e8;border-radius:12px;padding:13px 17px;font:inherit;font-size:14px;min-height:44px;color:#334b2b}.memory-demo button:focus-visible,.memory-source summary:focus-visible{outline:3px solid #7a9669;outline-offset:4px}.memory-next{display:flex;justify-content:space-between;gap:20px;width:100%}.memory-action{background:#eff1e8;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;transition:background .25s}.memory-action.active{background:#e3edda}.memory-action h3{font-size:25px;letter-spacing:-.025em}.memory-action>p{font-size:14px;line-height:1.7;color:#626c59}.memory-action .memory-task{color:#283722;font-size:20px}.memory-check{margin-top:30px;border-radius:50%;width:56px;height:56px;display:grid;place-items:center;background:#dbe7d2;color:#587546;font-size:25px}.memory-action [role=status]{min-height:2.5em;font-size:12px}.memory-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 38px;margin:62px 0}.memory-grid article{min-width:0}.memory-grid svg{width:48px;height:48px;color:#637a53;margin-bottom:15px}.memory-grid h3{font-size:20px;letter-spacing:-.02em;margin:0 0 12px}.memory-grid p{font-size:15px;color:#62665c;line-height:1.8;margin:0}.memory-privacy{border-top:1px solid #cbd0c0;padding-top:30px}.memory-privacy>h3{font-size:26px;letter-spacing:-.025em}.memory-privacy>div{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:28px}.memory-privacy article>span{font:12px monospace;color:#798771}.memory-privacy h4{font-size:17px;margin:12px 0}.memory-privacy p{font-size:14px;line-height:1.8;color:#606957}.memory-pricing{padding:65px 0;background:#f1eee9}.price-card{display:grid;grid-template-columns:1fr auto;align-items:center;gap:60px;background:#222b22;color:#f3f2e8;padding:50px;border-radius:28px}.price-card h2{font-size:34px;letter-spacing:-.04em;line-height:1.2;margin:15px 0 25px}.price-card p{font-size:15px;line-height:1.8;color:#bac4b4;max-width:540px}.price-card .eyebrow{color:#bac8a8}.price-amount{display:flex;flex-direction:column;align-items:center;gap:12px}.price-amount strong{font-size:76px;line-height:1;letter-spacing:-.065em;font-weight:550}.price-amount span{font-size:12px;color:#bbc5b6}.price-contact{display:inline-block;color:#e6efdd;text-underline-offset:5px;font-size:14px;margin-top:10px;min-height:44px}.price-requirements{grid-column:1/-1;border-top:1px solid #55614f;padding-top:22px;margin:0;text-align:left;max-width:none}.price-requirements h3{font-size:16px}.price-requirements p{font-size:13px;line-height:1.9;color:#bac4b4;max-width:none}@media(max-width:700px){.memory-feature{padding:65px 0 45px}.memory-demo{grid-template-columns:1fr}.memory-question,.memory-action{padding:26px}.memory-action{padding-top:22px}.memory-check{margin-top:14px}.memory-grid{grid-template-columns:repeat(2,1fr);gap:30px 22px;margin:40px 0}.memory-grid h3{font-size:17px}.memory-grid p{font-size:13px}.memory-privacy>div{grid-template-columns:1fr;gap:10px}.memory-privacy article{display:grid;grid-template-columns:32px 1fr;gap:0 10px}.memory-privacy article>span{padding-top:14px}.memory-privacy article p{grid-column:2;margin-top:0}.price-card{grid-template-columns:1fr;gap:30px;padding:30px}.price-amount{align-items:flex-start;grid-row:1}.price-amount strong{font-size:64px}.price-card h2{font-size:29px}}@media(prefers-reduced-motion:reduce){.memory-action{transition:none}}
.memory-pricing{padding:clamp(24px,3.5vw,44px) 0}.price-card{padding:clamp(22px,3.2vw,40px);gap:clamp(18px,2.8vw,32px)}.price-card h2{margin:8px 0 12px;font-size:clamp(25px,2.6vw,32px)}.price-card p{margin:8px 0;font-size:13.5px;line-height:1.65}.price-requirements{padding-top:16px}.price-requirements h3{margin:0 0 10px}.price-requirements .req{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.price-requirements .req>div{border-color:#55614f}.price-requirements dt{color:#e6efdd}.price-requirements dd{color:#bac4b4;font-size:13px}.price-amount strong{font-size:clamp(52px,5vw,64px)}.price-cta{display:inline-flex;align-items:center;justify-content:center;padding:11px 22px;border-radius:999px;background:#f3f2e8;color:#1c2b2b;font-size:14px;font-weight:600;text-decoration:none;margin-top:6px;transition:opacity .15s}.price-cta:hover{opacity:.88}.price-contact{margin:0;min-height:32px}.price-requirements p{font-size:12px}
@media(max-width:860px){.price-requirements .req{grid-template-columns:1fr}}
@media(max-width:700px){.price-card{padding:22px;gap:18px}.price-amount{grid-row:auto;align-items:flex-start}}
`;
