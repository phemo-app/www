/** Site stylesheet (inlined into every page). Echo brand: paper, ink, light grotesk, lots of air. */
export const SITE_CSS = String.raw`
@font-face{font-family:"Borel";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/borel-regular.ttf) format("truetype")}
@font-face{font-family:"Inter";font-style:normal;font-weight:300 500;font-display:swap;src:url(/fonts/inter-latin-wght.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{--paper:#F1EEE9;--card:#F7F5F1;--ink:#1B2B2C;--ink2:#3E4B4B;--mute:#8A8F8A;--faint:#B8B5AE;--line:#D9D4CB;
--sans:"Inter",-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif;
--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;--pad:clamp(18px,4.2vw,64px);--page:1440px}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--paper);color:var(--ink);font:400 16px/1.7 var(--sans);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;font-feature-settings:"ss01","cv11"}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--faint)}
a:hover{text-decoration-color:var(--ink)}
img{display:block;max-width:100%}
h1,h2,h3{font-weight:300;letter-spacing:-.022em;margin:0}
:lang(zh-Hans) h1,:lang(zh-Hans) h2{letter-spacing:.01em}
p{margin:0}
.mute{color:var(--mute)}
/* The page uses the window: content runs to the side padding, up to --page on very wide screens. */
.wrap{max-width:calc(var(--page) + var(--pad) * 2);margin:0 auto;padding:0 var(--pad)}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:3px;border-radius:4px}

/* header */
.top{position:fixed;inset:0 0 auto;z-index:40;transition:background .5s,backdrop-filter .5s}
.scrolled .top{background:rgba(241,238,233,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}
.brand{display:flex;align-items:center;gap:8px;text-decoration:none;font-weight:400;font-size:19px;letter-spacing:-.01em}
.brand svg{width:26px;height:26px;color:var(--ink)}
.brand .wordmark{width:auto;height:36px;margin:2px 0 0 -3px;fill:currentColor;overflow:visible}
.nav{display:flex;align-items:center;gap:clamp(14px,2.4vw,30px);font-size:14px}
.nav a{text-decoration:none;color:var(--ink2)}
.nav a:hover,.nav a[aria-current]{color:var(--ink)}
.lang{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:12.5px;letter-spacing:.02em}
/* buttons */
.pill{display:inline-flex;align-items:center;gap:8px;background:var(--ink);color:var(--paper);border-radius:999px;padding:11px 20px;font-size:14px;text-decoration:none;letter-spacing:.01em}
.pill svg{width:15px;height:15px}
.pill.soft{background:transparent;color:var(--ink);border:1px solid var(--line)}
a.pill:hover{opacity:.88}

/* home */
.home main{padding-top:68px}
.nb{white-space:nowrap}
#features,#privacy,#faq{scroll-margin-top:76px}

/* Apple product bezels, used as is; the screen sits in the bezel's transparent screen area */
.dev{position:relative;margin:0;flex:none}
.dev picture,.dev img{display:block;width:100%;height:auto}
.dev .bez{position:relative;z-index:1}
.dev .scr,.dev .scrwrap{position:absolute;z-index:0;overflow:hidden}
.iphone{width:var(--pw,290px)}
.iphone .scr{left:5.3333%;top:2.5%;width:89.3333%;height:95%}
.iphone .scr img{width:100%;height:100%}
.watch{width:var(--ww,170px)}
.watch .scrwrap{left:12.8571%;top:21.8182%;width:74.2857%;height:56.3636%;background:#000}
.watch .scrwrap .scr{position:static}
.watch .scrwrap img{width:100%;height:100%}

/* features */
.features,.more{padding:clamp(56px,7vw,100px) 0;border-top:1px solid var(--line)}
.features h2,.more h2{font-size:clamp(26px,2.6vw,36px);line-height:1.2;margin-bottom:clamp(24px,3vw,40px)}
/* Two groups, the watch and the iPhone, four cards to a row on a desktop. */
.fgroup{margin:0 0 14px;font-size:12.5px;letter-spacing:.09em;color:var(--mute)}
.fgrid+.fgroup{margin-top:clamp(36px,4vw,60px)}
.fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,1.6vw,28px)}
.feat{min-width:0;background:var(--card);border-radius:22px;padding:18px 18px 24px;display:flex;flex-direction:column}
.feat .vis{min-width:0;min-height:300px;flex:1;display:grid;place-items:center;margin-bottom:18px;border-radius:14px}
.ftxt{padding:0 4px}
.ftxt h3{font-size:18px;font-weight:400;line-height:1.4}
.ftxt p{margin-top:6px;font-size:14.5px;line-height:1.7;color:var(--ink2)}
.feat .watch{--ww:200px}
@media (min-width:1200px){
.fgrid{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media (max-width:640px){.fgrid{grid-template-columns:1fr}.feat .vis{min-height:220px;padding:8px 0}}
/* The app's own pages, in the phone they run on. On a phone they sit side by side and are swiped through. */
.shot{margin:0;align-items:center;padding-top:clamp(22px,2vw,32px)}
.shot .iphone{width:min(100%,300px);margin-bottom:22px}
.shot .scr{border-radius:13%/6.2%;background:#f2f2f7}
.shot .ftxt{align-self:stretch}
@media (max-width:640px){
.shots{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 calc(var(--pad) * -1);padding:0 var(--pad) 8px;scroll-padding:0 var(--pad);scrollbar-width:none}
.shots::-webkit-scrollbar{display:none}
.shot{flex:0 0 82%;scroll-snap-align:start}
}

.viz{width:100%;padding:6px 8px;font-size:13px;color:var(--ink2)}
.viz small{display:block;font-size:12px;color:var(--mute)}
.legend{margin-top:14px;font-size:12px;color:var(--mute);line-height:1.5}
.legend span{display:flex;align-items:center;gap:8px}
.legend span+span{margin-top:4px}
.sw{display:inline-block;width:14px;height:8px;border-radius:2px}
.sw.ink{background:var(--ink)}.sw.quiet{background:#D6D1C8}

.viz-day .kv{display:flex;flex-wrap:wrap;gap:6px 22px;margin-bottom:18px}
.viz-day .kv b{display:block;font-weight:300;font-size:24px;letter-spacing:-.01em;color:var(--mute);white-space:nowrap}
.viz-day .kv b.ink{color:var(--ink)}
.viz-day .track{width:100%;height:48px;display:block}
.viz-day .quiet{fill:#D6D1C8}.viz-day .speech{fill:var(--ink)}
.viz-day .ticks{position:relative;height:18px;margin-top:4px}
.viz-day .ticks span{position:absolute;transform:translateX(-50%);font-size:10.5px;color:var(--mute)}
.viz-day .ticks span:first-child{transform:none}.viz-day .ticks span:last-child{transform:translateX(-100%)}

.viz-call ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}
.viz-call li{display:flex;flex-direction:column;align-items:center;gap:6px}
.viz-call li b{font-weight:400;font-size:13px;color:var(--ink);line-height:1.3}
/* In a narrow card the longer labels take two lines: every label keeps that height, so the times stay level. */
.feat{container-type:inline-size}
@container (max-width:350px){.viz-call li b{display:grid;place-items:center;min-height:2.6em}}
.viz-call .m{width:44px;height:44px;color:var(--ink)}
.viz-call .ph{width:44px;height:44px;border-radius:22px;display:grid;place-items:center;background:#E4DED4;color:var(--ink2)}
.viz-call .ph.end{background:transparent;border:1px dashed var(--faint);color:var(--mute)}
.viz-call .ph.end svg{transform:rotate(135deg)}
.viz-call .wave{width:100%;height:28px;margin-top:16px;display:block}
.viz-call .w{fill:none;stroke:var(--ink);stroke-width:1.6;vector-effect:non-scaling-stroke}
.viz-call .gap{fill:#D6D1C8}

/* Privacy: one card on the page; the full policy and the terms open over it. */
.privacy{padding:0 0 clamp(56px,7vw,100px)}
.pcard{background:var(--ink);color:var(--paper);border-radius:28px;padding:clamp(26px,3.4vw,52px)}
.pcard h2{font-size:clamp(26px,2.6vw,36px);line-height:1.2;margin-bottom:clamp(20px,2.4vw,34px)}
.pgrid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(18px,2.4vw,40px)}
.pgrid li{border-top:1px solid rgba(241,238,233,.26);padding-top:16px}
.pgrid h3{font-size:18px;font-weight:400;line-height:1.4;letter-spacing:0}
.pgrid p{margin-top:6px;font-size:14.5px;line-height:1.7;color:rgba(241,238,233,.74)}
.pmore{margin-top:clamp(22px,2.6vw,36px);display:flex;flex-wrap:wrap;gap:10px 12px}
.pmore a{display:inline-flex;align-items:center;min-height:40px;border:1px solid rgba(241,238,233,.42);border-radius:999px;padding:7px 18px;font-size:14px;text-decoration:none;transition:background .2s,color .2s}
.pmore a:hover{background:var(--paper);color:var(--ink)}
.pcard :focus-visible{outline-color:var(--paper)}
@media (max-width:1100px){.pgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.pgrid{grid-template-columns:1fr}.pcard{border-radius:22px}}

.more-grid{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(28px,6vw,96px)}
.req{margin:0;border-top:1px solid var(--line)}
.req div{display:grid;grid-template-columns:5em 1fr;gap:14px;padding:13px 0;border-bottom:1px solid var(--line);font-size:15px}
.req dt{color:var(--mute)}.req dd{margin:0}
.faq details p{color:var(--ink2);font-size:15px;line-height:1.8}
.faq summary{font-size:16px;padding:14px 34px 14px 0}
@media (max-width:760px){.more-grid{grid-template-columns:1fr}}
.ask{margin-top:22px;font-size:15px;color:var(--ink2)}
.legal{flex-basis:100%;font-size:11.5px;color:var(--faint)}

/* footer: the version and its notes, the policy and the terms (dialogs), the address to write to */
footer{padding:34px 0 46px;font-size:13px;color:var(--mute);border-top:1px solid var(--line)}
footer .wrap{display:flex;flex-wrap:wrap;gap:12px 28px;justify-content:space-between}
footer nav,.version{display:flex;flex-wrap:wrap;gap:8px 22px}
footer a{text-decoration:none}footer a:hover{color:var(--ink)}
.version a{color:var(--ink2);text-decoration:underline;text-decoration-color:var(--faint)}

/* Dialogs: the policy, the terms and what's new open over the page. Without JavaScript the link shows the same
   text in place at the end of the page. */
html:has(.dlg[open]){overflow:hidden}
.dlg{width:min(760px,calc(100vw - 24px));max-height:min(880px,calc(100dvh - 24px));margin:auto;padding:0;border:0;border-radius:24px;background:#fff;color:var(--ink);box-shadow:0 30px 90px rgba(27,43,44,.3);overflow:auto;overscroll-behavior:contain}
.dlg::backdrop{background:rgba(27,43,44,.45)}
.dlg[open]{animation:dlg-in .22s cubic-bezier(.2,.8,.3,1)}
@keyframes dlg-in{from{opacity:0;transform:translateY(10px) scale(.985)}}
.no-js .dlg:target{display:block;position:static;width:auto;max-width:860px;max-height:none;margin:0 auto 60px;box-shadow:none;border:1px solid var(--line);scroll-margin-top:84px}
.no-js .dlg-close{display:none}
.dlg-head{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 14px 13px 26px;background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.dlg-head h2{min-width:0;font-size:20px;font-weight:500;line-height:1.3;letter-spacing:0}
.dlg-head form{display:flex;margin:0}
.dlg-close{appearance:none;display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;background:transparent;color:var(--ink2);cursor:pointer}
.dlg-close:hover{background:rgba(27,43,44,.08)}
.dlg-close svg{width:17px;height:17px}
.dlg-body{padding:18px 26px 30px}
@media (max-width:560px){.dlg{border-radius:20px}.dlg-head{padding-left:18px}.dlg-body{padding:14px 18px 24px}}

/* documents in a dialog: the policy, the terms, the release notes */
.doc .updated{margin:0 0 20px;color:var(--mute);font-size:14px;line-height:1.7}
.doc h2{font-size:18px;font-weight:500;letter-spacing:0;margin:30px 0 10px}
.doc p,.doc li{font-size:15px;line-height:1.8;color:var(--ink2)}
.doc p+p{margin-top:12px}
.doc strong{font-weight:500;color:var(--ink)}
.doc ul,.doc ol{padding-left:1.3em;margin:10px 0}
.doc li{margin:6px 0}
.doc li::marker{color:var(--mute)}
.tablewrap{overflow-x:auto;margin:14px 0}
.doc table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.65}
.doc th{text-align:left;font-weight:400;color:var(--mute);font-size:14px;letter-spacing:.04em;padding:8px 14px 8px 0;border-bottom:1px solid var(--ink2)}
.doc td{vertical-align:top;padding:11px 14px 11px 0;border-bottom:1px solid var(--line);color:var(--ink2)}
.doc td:first-child{color:var(--ink);white-space:nowrap}
@media (max-width:640px){
  .doc table,.doc tbody,.doc tr,.doc td{display:block;width:100%}
  .doc tr:first-child{display:none}
  .doc tr{padding:14px 0;border-bottom:1px solid var(--line)}
  .doc td{border:0;padding:2px 0}
  .doc td:first-child{font-weight:500;white-space:normal}
}
.doc td .inline{white-space:nowrap;word-break:normal}
.inline{font-family:var(--mono);font-size:max(14px,.86em);background:#E8E3DB;border-radius:5px;padding:2px 6px;color:var(--ink);word-break:normal;overflow-wrap:anywhere}
details{border-bottom:1px solid var(--line)}
details:first-of-type{border-top:1px solid var(--line)}
summary{cursor:pointer;list-style:none;padding:18px 34px 18px 0;font-size:17px;position:relative}
summary::-webkit-details-marker{display:none}
summary::after{content:"";position:absolute;right:4px;top:50%;width:9px;height:9px;border-right:1px solid var(--ink2);border-bottom:1px solid var(--ink2);transform:translateY(-70%) rotate(45deg);transition:transform .3s}
details[open] summary::after{transform:translateY(-30%) rotate(-135deg)}
details p{padding:0 0 20px}

/* The bezel's opening is rounded (about 120 px on 416×496) and its ring is ~24 px thick at the corners. A 70 px radius
   keeps the screen wholly under the ring: no page colour inside the opening, no black tip outside the case. */
.watch .scrwrap{border-radius:16.8%/14.1%;container-type:inline-size}
/* Live watch: real recording screen with the animated mark, or the watch face (data-state). */
.live .wapp,.live .wface{position:absolute;inset:0}
.live .wapp{transition:transform .5s cubic-bezier(.3,.75,.25,1),opacity .35s ease;transform-origin:50% 42%}
.wui{position:absolute;inset:0;background:#000;color:#fff;font-family:-apple-system,"SF Pro Rounded","SF Pro Text",var(--sans);text-align:center;line-height:1.2}
.wui-top{position:absolute;left:9cqw;right:10cqw;top:6cqw;display:flex;align-items:center;justify-content:space-between}
.wui-logo{display:flex}
.wui-logo .wordmark{display:block;width:auto;height:13.5cqw;fill:#fff;overflow:visible}
.wui-clock{font-size:8.4cqw;font-weight:500;font-variant-numeric:tabular-nums}
.wmark2{position:absolute;left:50%;top:44%;width:42cqw;height:auto;aspect-ratio:1;transform:translate(-50%,-50%);color:#fff}
.wui-cap,.wui-meta,.wui-hint{position:absolute;left:4cqw;right:4cqw;white-space:nowrap}
.wui-cap{top:66%;font-size:7.2cqw;font-weight:500}
.wui-meta{top:76.5%;display:flex;justify-content:center;align-items:center;gap:3.2cqw;font-size:6.4cqw;color:rgba(235,235,245,.62)}
.wui-meta b{font-weight:400;font-family:var(--mono);font-variant-numeric:tabular-nums}
.wui-meta i{font-style:normal;display:inline-flex;align-items:center;gap:1cqw;color:#FF9F0A}
.wui-meta svg{width:5.6cqw;height:5.6cqw}
.wui-hint{top:87.5%;font-size:5.5cqw;color:rgba(235,235,245,.5)}
.wface{background:#000;color:#fff;font-family:-apple-system,"SF Pro Rounded","Inter",sans-serif;opacity:0;transform:scale(1.06);transition:opacity .45s ease .12s,transform .55s cubic-bezier(.3,.75,.25,1) .08s}
.live[data-rec="0"] .wmic{display:none}
.wmic{position:absolute;top:4.5%;left:50%;transform:translateX(-50%);width:7.5cqw;height:7.5cqw;border-radius:50%;background:#FF9F0A;color:#000;display:grid;place-items:center}
.wmic svg{width:72%;height:72%}
.fdate{position:absolute;top:15%;left:11%;font-size:7.4cqw;font-weight:600;color:#FF9F0A;letter-spacing:.02em}
.ftime{position:absolute;top:22%;left:9%;font-size:27cqw;font-weight:200;line-height:1;letter-spacing:-.02em}
.fcs{position:absolute;left:8%;right:8%;bottom:8%;display:flex;justify-content:space-between}
.fc{position:relative;width:23cqw;height:23cqw;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.fc svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(135deg);fill:none;stroke:#2C2C2E;stroke-width:3;stroke-linecap:round}
.fc svg .on{stroke:#8E8E93}
.fc.temp svg .on{stroke:#FFD60A}.fc.move svg .on{stroke:#64D2FF}.fc.batt svg .on{stroke:#30D158}
.fc b{font-size:7.6cqw;font-weight:500;font-variant-numeric:tabular-nums}
.fc i{font-style:normal;font-size:4.4cqw;color:#9A9A9F;margin-top:.6cqw}
.live[data-state=face] .wapp{transform:scale(.18);opacity:0}
.live[data-state=face] .wface{opacity:1;transform:none}

/* Release notes */
.rel{padding:18px 0 12px;border-top:1px solid var(--line)}
.rel header{display:flex;align-items:baseline;gap:12px;margin-bottom:8px}
.rel .tag{font-size:12.5px;border:1px solid var(--ink);border-radius:999px;padding:2px 10px;color:var(--ink)}
.rel time{font-size:14px;color:var(--mute)}
.rel ul{margin:0;padding-left:1.15em}
.rel li{margin:4px 0}

/* Fixed Apple artwork; screen-only, touch and keyboard controls. */
.dev .bez{pointer-events:none}
.live .wapp{transition:opacity .25s ease;transform:none}
.live[data-state=face] .wapp{transform:none;opacity:0;pointer-events:none}
.wface{transform:none;transition:opacity .25s ease}
.live[data-state=app] .wface{pointer-events:none}
.crown{position:absolute;z-index:3;left:92%;top:30%;width:10%;height:16%;min-width:44px;min-height:44px;padding:0;border:0;background:transparent;cursor:pointer}
.crown:focus-visible{outline:2px solid var(--ink);outline-offset:5px}
.tapscr:focus-visible{outline:2px solid #fff;outline-offset:-5px}
.tapscr{position:absolute;inset:0;border:0;background:transparent;cursor:pointer;border-radius:22%}

.amark{flex:none;color:#000}
@media(max-width:760px){
/* Page copy stays legible; the small type inside device illustrations is their UI at scale. */
.lang,footer,.legal,.req div,.feat p,.viz small,.legend,.viz-call li b,.doc th{font-size:14px}
.feat .watch{--ww:184px}
.req div{grid-template-columns:6em 1fr}
}
@media(prefers-reduced-motion:reduce){
*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
/* Home hero: one figure drawn after the code. Your iCloud spans the top with its two stores (the audio; the text,
   which is also the Markdown folder); under it the Apple Watch (sound), the iPhone (text) and the agent. Rails are
   measured by site-client/main.mjs: amber = audio, sage = text, dotted blue = the agent's read-only access.
   Device sizes follow the viewport height (--ph is the phone's height) so the figure fits the first screen. */
.vendor-mark{display:inline-block;object-fit:contain;vertical-align:middle}
.journey{--reserve:432px;--ph:min(clamp(400px,calc(100vh - var(--reserve)),600px),40vw);--pw:calc(var(--ph) * .489);--ww:calc(var(--pw) * .8);--sage:#4f7462;--sage2:#a9bbaf;--tint:#e4ece5;--audio:#d97a00;--blue:#2f7fe6;--band:#e7eff7;--band-line:#d3e1ef;max-width:calc(var(--page) + var(--pad) * 2);margin:0 auto;padding:14px var(--pad) 30px}
@supports (height:100svh){.journey{--ph:min(clamp(400px,calc(100svh - var(--reserve)),600px),40vw)}}
.j-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:16px}
.j-head h1{font-size:clamp(30px,3.2vw,46px);line-height:1.15;letter-spacing:-.03em}
:lang(zh-Hans) .j-head h1{letter-spacing:.01em}
.j-head h1 span{display:inline-block;white-space:pre}
.j-sub{margin-top:8px;font-size:16px;line-height:1.5;letter-spacing:.01em;color:var(--ink2)}
.j-cta{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:8px;padding-bottom:4px}
.j-cta small{font-size:14px;color:var(--ink2);white-space:nowrap}
.j-cta .pill{padding:9px 18px;white-space:nowrap}

.stage{--gap:clamp(52px,5.6vw,104px);--zone:42px;position:relative;display:grid;grid-template-columns:calc(var(--ww) + clamp(100px,9vw,170px)) var(--pw) minmax(0,1fr);grid-template-areas:"head head head" "a bc bc" "watch phone agent";column-gap:var(--gap)}
.band-bg{grid-area:1/1/3/-1;margin:0 -14px;border-radius:22px;background:var(--band);border:1px solid var(--band-line)}
.rails{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:0}
.rail{fill:none;stroke-width:1.5;stroke-linecap:round;opacity:.38}
.rail-on{fill:none;stroke-width:2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .6s ease}
.rail-on.is-on{stroke-dashoffset:0}
.r0,.r1{stroke:var(--audio);--c:var(--audio)}.r2{stroke:var(--sage);--c:var(--sage)}.r3{stroke:var(--blue);--c:var(--blue)}
.rail.r3{stroke-dasharray:2 5}
.rails circle{stroke:#fff;stroke-width:1.5}
.rail-tags{position:absolute;inset:0;z-index:1;pointer-events:none}
.rail-tag{position:absolute;left:0;top:0;display:flex;align-items:center;gap:5px;font-size:12.5px;line-height:1;color:var(--ink2);white-space:nowrap;stroke:none;visibility:hidden}
.rail-tag::before{content:"";flex:0 0 6px;width:6px;height:6px;border-radius:50%;background:var(--c)}
.rail-tag i{font-style:normal;margin-left:-5px;white-space:pre}
.no-js .rail-tags,.no-js .rails,.no-js .simulate,.no-js .copy,.no-js .st-hint{display:none}
.icloud{display:block}

/* Your iCloud, across the top: the audio, and the text with its Markdown folder, which the agent reads. */
.band-head{grid-area:head;position:relative;z-index:1;display:flex;align-items:center;gap:8px;padding:9px 4px 8px;font-size:14px;line-height:1.3;color:var(--ink2);white-space:nowrap}
.band-head .icloud{width:24px;flex:none}
.band-head b{font-size:15px;font-weight:500;color:var(--ink)}
.band-head small{font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis}
.band-sync{margin-left:auto;display:flex;align-items:center;gap:6px;color:var(--blue)}
.band-sync::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.journey[data-stage=recording] .band-sync::before,.journey[data-stage=saving] .band-sync::before{animation:pulse .6s ease-in-out infinite alternate}
.slot{position:relative;z-index:1;min-width:0;display:flex;align-items:center;gap:10px;margin-bottom:12px;background:#fff;border:1px solid var(--band-line);border-radius:14px;padding:9px 12px;transition:border-color .3s,box-shadow .3s}
.slot-a{grid-area:a;--c:var(--audio)}.slot-bc{grid-area:bc;--c:var(--sage)}
.slot-ico{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;color:var(--c);background:color-mix(in srgb,var(--c) 12%,#fff)}
.slot-ico svg{width:18px;height:18px}
.slot p{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.slot b{font-size:14px;font-weight:500;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.slot small{font-size:12.5px;line-height:1.35;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* On a desktop the text store is one line: what it holds, then where it lives. */
.slot-bc p{flex-direction:row;align-items:center;gap:6px 14px}
.slot-bc small{display:flex;align-items:center;gap:7px;min-width:0}
.slot-bc small span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.slot-bc small span:first-child{flex:none;color:var(--ink);font-size:13.5px}
.slot code{flex:none;font:12px/1.2 var(--mono);color:var(--ink);background:var(--card);border-radius:5px;padding:2px 6px}
.journey.hit-a .slot-a,.journey.hit-bc .slot-bc,.journey[data-stage=saving] .slot-bc{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 16%,transparent)}
.journey[data-stage=reading] .slot-bc{border-color:var(--blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 16%,transparent)}

.st{position:relative;z-index:1;display:flex;flex-direction:column;min-width:0;margin-top:var(--zone)}
.st-watch{grid-area:watch;align-items:center;justify-content:center;padding-left:30px}
.st-phone{grid-area:phone;align-items:center;justify-content:center}
.st-agent{grid-area:agent;justify-content:center;container-type:inline-size}

/* Watch: what it hears is sound. The bubble is the day's audio so far, never text. */
.bubble{position:relative;width:100%;background:#fff;border:1px solid var(--line);border-radius:16px;padding:9px 12px 9px;margin-bottom:14px}
.bubble::after{content:"";position:absolute;left:50%;bottom:-7px;width:12px;height:12px;background:#fff;border-right:1px solid var(--line);border-bottom:1px solid var(--line);transform:translateX(-50%) rotate(45deg)}
.bub-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.bub-top p{min-width:0;display:flex;flex-direction:column}
.bub-top b{font-size:15px;font-weight:500;line-height:1.35}
.bub-top b span{font-variant-numeric:tabular-nums;white-space:nowrap}
.bub-top small{font-size:12.5px;line-height:1.35;color:var(--ink2);white-space:nowrap}
.bub-track{position:relative;height:30px;margin:7px 0 6px}
.bub-wave{position:absolute;inset:0}
.bub-wave svg{display:block;width:100%;height:100%;overflow:visible}
.bub-wave path{fill:none;stroke-width:1.6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.bub-wave.rest path{stroke:var(--sage2);opacity:.7}
.bub-wave.past{transition:clip-path .7s cubic-bezier(.3,.7,.2,1)}
.bub-wave.past path{stroke:var(--ink)}
.bub-now{position:absolute;top:-3px;bottom:-3px;width:0;border-left:1.5px solid var(--audio);transition:left .7s cubic-bezier(.3,.7,.2,1)}
.bub-now::after{content:"";position:absolute;left:-4.5px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--audio);box-shadow:0 0 0 2.5px #fff}
.journey[data-stage=recording] .bub-now::after{animation:pulse .6s ease-in-out infinite alternate}
.bub-ctx{display:flex;align-items:baseline;gap:7px;font-size:13px;line-height:1.35;color:var(--ink2);white-space:nowrap}
.bub-ctx time{flex:none;font:12.5px var(--mono);color:var(--audio)}
.bub-ctx span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.bars{flex:none;display:flex;align-items:center;gap:2px;height:18px;margin-top:2px}
.bars i{width:2px;height:var(--h);border-radius:2px;background:var(--audio);transform:scaleY(.2);opacity:.4}
.journey[data-stage=recording] .bars i{opacity:1;animation:bar .48s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -83ms)}
@keyframes bar{to{transform:scaleY(1)}}
@keyframes pulse{to{transform:scale(1.7);opacity:.5}}
.wdev{display:flex;flex-direction:column;align-items:center}
.journey .watch{margin:0 auto}
.journey .crown{left:93.93%;top:31.82%;width:6.07%;height:11.82%;min-width:0;min-height:0;z-index:3;overflow:visible}
.journey .crown::before{content:"";position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-50%)}
/* What can be pressed says so: a ring leaves the crown, then each round button of the iPhone in turn, until used. */
.journey .crown::after{content:"";position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px;border-radius:50%;border:1.5px solid var(--sage);opacity:0;pointer-events:none;animation:tap-hint 4.2s ease-out 2.4s infinite}
.journey .crown.pressed::after{animation:none}
@keyframes tap-hint{0%{opacity:.8;transform:scale(.55)}30%,100%{opacity:0;transform:scale(1.5)}}
.journey .crown picture,.journey .crown img{width:100%;height:100%;object-fit:contain}
.simulate{display:inline-flex;align-items:center;gap:8px;margin-top:10px;border:0;border-radius:999px;background:var(--ink);color:var(--paper);font:500 15px/1.3 var(--sans);padding:11px 20px 11px 16px;min-height:44px;cursor:pointer;box-shadow:0 6px 18px rgba(27,43,44,.18);transition:transform .15s;white-space:nowrap}
.simulate svg{width:18px;height:18px;transition:color .2s}
.simulate:hover{transform:translateY(-1px)}
.simulate:active{transform:scale(.97)}
.journey[data-stage=recording] .simulate svg{color:#FF9F0A}
.st-hint{max-width:17em;margin-top:8px;font-size:13px;line-height:1.4;color:var(--mute);text-align:center}

/* iPhone: the app in small, drawn in em so it scales with the screen (1em ≈ 17 pt). Today (DayView) is where the
   transcript arrives; its buttons open the other pages. Everything that can be pressed is a real button. */
.st-phone .iphone{width:var(--pw)}
.journey .iphone .scr{border-radius:13%/6.2%;background:#f2f2f7;container-type:inline-size}
.pui{position:relative;height:100%;display:flex;flex-direction:column;font-size:5.1cqw;line-height:1.3;color:#000;font-family:-apple-system,BlinkMacSystemFont,var(--sans)}
:where(.pui) button{appearance:none;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
:where(.pui) a{color:inherit;text-decoration:none}
:where(.pui) p{margin:0}
.pui :focus-visible{outline:2px solid #0a7aff;outline-offset:1px}
.pui-status{flex:none;display:flex;justify-content:space-between;align-items:center;height:3.3em;padding:1em 2em 0 2.3em;font-weight:600}
.pui-batt{width:1.6em;height:.75em;border-radius:.25em;background:#000}
.pv{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.pv[hidden]{display:none}
.pui.used .pv{animation:pv-in .22s ease-out}
.pui.used .pv[data-pview=today]{animation-name:pv-back}
@keyframes pv-in{from{opacity:0;transform:translateX(5%)}}
@keyframes pv-back{from{opacity:0;transform:translateX(-5%)}}
.pv-body{flex:1;min-height:0;overflow-y:auto;padding:0 1em 1.8em;scrollbar-width:none;overscroll-behavior:contain}
.pv-body::-webkit-scrollbar,.pui-list::-webkit-scrollbar{display:none}
.pui-nav{flex:none;display:flex;align-items:center;gap:.25em;padding:.45em .85em .7em}
.pui-nav p{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.pui-nav b{font-size:1.05em;font-weight:600;line-height:1.2}
.pui-nav small{max-width:100%;font-size:.63em;letter-spacing:-.01em;color:#6d6d72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
.pui-gap{flex:none;width:2.6em}
.pui-round{position:relative;flex:none;display:grid;place-items:center;width:2.6em;height:2.6em;border-radius:50%;background:#fff;box-shadow:0 .1em .7em rgba(0,0,0,.09);color:#000;transition:transform .15s,background .15s}
.pui-round:hover{background:#ececf0}
.pui-round:active{transform:scale(.9)}
.pui-round svg{width:1.3em;height:1.3em}
.pui-round::before{content:"";position:absolute;inset:-.45em}
.pui-round.tap::after{content:"";position:absolute;inset:-.2em;border-radius:50%;border:1.5px solid var(--sage);opacity:0;pointer-events:none;animation:tap-hint 4.2s ease-out 2.9s infinite}
.pui-nav .tap:last-child::after{animation-delay:3.4s}
.pui-tabs .tap::after{animation-delay:3.9s}
.pui-tabs .pui-agent::after{animation-delay:4.4s}
.pui.used .tap::after,.no-js .tap::after{display:none}
.pui-label{margin:.8em .6em .5em;font-size:.86em;font-weight:600;color:#8a8a8e}
.pui-card{background:#fff;border-radius:1.5em;padding:.35em}
.pui-card+.pui-card{margin-top:.9em}
/* Today: the transcript in the order it was said, newest at the bottom, where the page rests (a reversed column
   keeps the bottom in view as text arrives and still scrolls up; a short day sits at the top). */
.pui-list{flex:1;min-height:0;display:flex;flex-direction:column-reverse;overflow-y:auto;padding:0 1em;scrollbar-width:none;overscroll-behavior:contain;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 .55em);mask-image:linear-gradient(to bottom,transparent,#000 .55em)}
.pui-flow{flex:none;margin-bottom:auto;padding-bottom:6.4em}
.pui[data-playing] .pui-flow{padding-bottom:10.9em}
.pui-para{display:block;width:100%;padding:.5em .6em .55em;border-radius:1.15em;transition:background .2s}
.pui-para:hover{background:#f4f4f6}
.pui-para.playing{background:#e9e9ee}
.pui-para.flash{animation:para-flash 1.8s ease-out}
@keyframes para-flash{0%,35%{background:#dfe8f6}}
.pui-when{display:flex;align-items:center;gap:.45em;margin-bottom:.1em;font-size:.72em;color:#8a8a8e;font-variant-numeric:tabular-nums}
.pui-when svg{width:1.2em;height:1.2em;opacity:.5;transition:opacity .2s,color .2s}
.pui-para:hover .pui-when svg,.pui-para.playing .pui-when svg{opacity:1;color:#000}
.pui-p{display:block;font-size:.94em;line-height:1.36}
.pui-now .pui-p{min-height:2.72em}
.pui-mark{display:flex;align-items:center;gap:.7em;padding:.4em .6em .05em;font-size:.76em;font-variant-numeric:tabular-nums;color:#000}
.pui-mark svg{width:1.25em;height:1.25em}
.pui-para .seg-in{animation:seg-in .7s ease-out both}
@keyframes seg-in{from{opacity:0;color:#8a8a8e}to{opacity:1}}
.pui-tabs{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:.7em;padding:2.2em 1.3em 1.5em;background:linear-gradient(to bottom,rgba(242,242,247,0),#f2f2f7 42%);pointer-events:none}
.pui-tabs>*{pointer-events:auto}
.pui-search{flex:1;min-width:0;display:flex;align-items:center;gap:.45em;height:3.3em;padding:0 .95em;background:rgba(255,255,255,.92);border-radius:2em;box-shadow:0 .1em .9em rgba(0,0,0,.1);color:#8a8a8e;transition:background .15s}
.pui-search:hover{background:#fff;color:#3c3c43}
.pui-search svg{flex:none;width:1.3em;height:1.3em;color:#3c3c43}
.pui-search i{min-width:0;font-style:normal;font-size:.86em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pui-tabs .pui-round{width:3.3em;height:3.3em}
.pui-tabs .pui-agent svg{width:1.9em;height:1.9em;color:#000}
/* The bar that plays a paragraph (DayPlaybackBar), over the bottom bar. */
.pui-play{position:absolute;left:1em;right:1em;bottom:6.1em;z-index:2;display:flex;align-items:center;gap:.6em;padding:.55em .6em .95em .65em;background:rgba(255,255,255,.97);border-radius:1.3em;box-shadow:0 .2em 1.2em rgba(0,0,0,.14);overflow:hidden}
.pui-play[hidden]{display:none}
.pui-play-btn{flex:none;display:grid;place-items:center;width:2.3em;height:2.3em;border-radius:50%;background:#000;color:#fff}
.pui-play-btn svg{width:1.1em;height:1.1em}
.pui-play-btn svg:last-child,.pui-play.paused .pui-play-btn svg:first-child{display:none}
.pui-play.paused .pui-play-btn svg:last-child{display:block}
.pui-play p{flex:1;min-width:0;display:flex;flex-direction:column}
.pui-play p span{font-size:.82em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pui-play p time{font-size:.68em;color:#8a8a8e;font-variant-numeric:tabular-nums}
.pui-play-x{flex:none;display:grid;place-items:center;width:2em;height:2em;border-radius:50%;color:#6d6d72}
.pui-play-x:hover{background:#ececf0}
.pui-play-x svg{width:1em;height:1em}
.pui-prog{position:absolute;left:1.1em;right:1.1em;bottom:.42em;height:.17em;border-radius:1em;background:#e5e5ea;overflow:hidden}
.pui-prog i{display:block;height:100%;background:#000;transform-origin:0 50%;transform:scaleX(0)}
/* Calendar */
.pc-month{display:flex;align-items:baseline;justify-content:space-between;gap:.6em;margin:.5em .6em .7em}
.pc-month b{font-size:1.2em;font-weight:700}
.pc-month small{font-size:.74em;color:#6d6d72;font-variant-numeric:tabular-nums}
.pc-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));row-gap:.3em;padding:.8em .4em .9em}
.pc-grid em{padding-bottom:.4em;font-style:normal;font-size:.66em;color:#8a8a8e;text-align:center}
.pc-day{display:flex;flex-direction:column;align-items:center;height:3.1em;color:#c2c2c7}
.pc-day b{display:grid;place-items:center;width:1.9em;height:1.9em;font-size:.9em;font-weight:400;line-height:1}
.pc-day.has{color:#000}
.pc-day.has b{font-weight:600}
.pc-day small{font-size:.5em;color:#8a8a8e;font-variant-numeric:tabular-nums}
.pc-today{width:100%;color:#000;border-radius:.9em}
.pc-today:hover{background:#f4f4f6}
.pc-today b{flex:none;border-radius:50%;background:#000;color:#fff;font-weight:600}
.pc-today i{flex:none;width:.3em;height:.3em;margin-top:.25em;border-radius:50%;background:#000}
/* To-dos */
.pt-row{display:flex;align-items:flex-start;gap:.7em;padding:.7em .6em}
.pt-row+.pt-row,.pe-row+.pe-row,.pg-row{border-top:1px solid #ececf0}
.pt-check{position:relative;flex:none;display:grid;place-items:center;width:1.5em;height:1.5em;margin-top:.02em;border-radius:50%;border:1.5px solid #c2c2c7;color:transparent;transition:background .15s,border-color .15s}
.pt-check::before{content:"";position:absolute;inset:-.6em}
.pt-check:hover{border-color:#000}
.pt-check svg{width:1em;height:1em}
.pt-row.done .pt-check{background:#000;border-color:#000;color:#fff}
.pt-row p{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:.25em}
.pt-row b{font-size:.92em;font-weight:400;line-height:1.3}
.pt-row.done b{color:#8a8a8e;text-decoration:line-through}
.pt-row small{display:inline-flex;align-items:center;gap:.35em;padding:.15em .65em;border-radius:1em;background:#f2f2f7;font-size:.68em;color:#6d6d72}
.pt-row small svg{width:1.1em;height:1.1em}
.pt-row.done small{display:none}
/* Search */
.ps-top{flex:none;display:flex;align-items:center;gap:.6em;padding:.45em .85em .8em}
.ps-field{flex:1;min-width:0;display:flex;align-items:center;gap:.45em;height:2.7em;padding:0 .4em 0 .9em;background:#fff;border-radius:2em;box-shadow:0 .1em .7em rgba(0,0,0,.09)}
.ps-field>svg{flex:none;width:1.2em;height:1.2em;color:#3c3c43}
.ps-field span{flex:1;min-width:0;font-size:.94em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ps-field span.empty{color:#8a8a8e}
.ps-field button{flex:none;display:grid;place-items:center;width:1.9em;height:1.9em;color:#bbbbc0}
.ps-field button:hover{color:#8a8a8e}
.ps-field button[hidden],.ps-hits[hidden],.ps-empty[hidden],.pg-pre[hidden],.pg-clip[hidden]{display:none}
.ps-field button svg{width:1.3em;height:1.3em}
.ps-group{padding:.7em .6em .15em;font-size:.76em;font-weight:600;color:#8a8a8e}
.ps-hit{display:flex;flex-direction:column;gap:.1em;width:100%;padding:.5em .6em .55em;border-radius:1.15em}
.ps-hit:hover{background:#f4f4f6}
.ps-hit time{font-size:.7em;color:#8a8a8e;font-variant-numeric:tabular-nums}
.ps-hit span{font-size:.9em;line-height:1.36}
.ps-hit b{font-weight:700}
.ps-todo{flex-direction:row;align-items:flex-start;gap:.6em}
.ps-todo i{flex:none;width:1.3em;height:1.3em;border-radius:50%;border:1.5px solid #c2c2c7}
.ps-empty{display:flex;flex-direction:column;align-items:center;gap:1em;padding:3em .6em;font-size:.86em;line-height:1.45;color:#8a8a8e;text-align:center}
.ps-empty button{padding:.5em 1.1em;border-radius:2em;background:#fff;box-shadow:0 .1em .7em rgba(0,0,0,.09);color:#000}
/* Agent (AgentsView): where the agent runs, and the tasks to copy */
.pg-card{padding-top:.5em}
.pg-seg{display:grid;grid-template-columns:1fr 1fr;gap:.15em;margin:0 .25em;padding:.15em;border-radius:.8em;background:#ececf0}
.pg-seg button{padding:.42em .2em;border-radius:.65em;font-size:.8em;text-align:center;white-space:nowrap}
.pg-seg button[aria-pressed=true]{background:#fff;box-shadow:0 .05em .3em rgba(0,0,0,.16);font-weight:600}
.pg-intro{padding:.7em .6em .65em;font-size:.74em;line-height:1.42;color:#6d6d72}
.pg-row{padding:.65em .6em .7em}
.pg-title{display:flex;align-items:center;justify-content:space-between;gap:.6em}
.pg-title b{min-width:0;font-size:.88em;font-weight:600;line-height:1.3}
.pg-copy{position:relative;flex:none;padding:.3em .95em;border-radius:2em;background:#ececf0;font-size:.78em;font-weight:600;transition:background .15s,color .15s}
.pg-copy::before{content:"";position:absolute;inset:-.5em -.2em}
.pg-copy:hover{background:#dedee3}
.pg-copy.done{background:#000;color:#fff}
.pg-task{margin-top:.3em;font-size:.8em;line-height:1.42;color:#3c3c43;overflow-wrap:anywhere}
.pg-pre{color:#1a5fc4}
.pg-clip{display:flex;align-items:center;gap:.35em;margin-top:.35em;font-size:.7em;color:#8a8a8e}
.pg-clip svg{width:1.15em;height:1.15em}
.pg-foot{padding:.7em .6em 0;font-size:.68em;line-height:1.42;color:#8a8a8e}
.pg-foot+.pui-card{margin-top:.9em}
/* Settings */
.pe-row{display:flex;align-items:center;gap:.6em;width:100%;padding:.7em .6em;font-size:.9em}
.pe-row span{flex:1;min-width:0}
.pe-row em{flex:none;font-style:normal;color:#8a8a8e}
.pe-row svg{flex:none;width:1em;height:1em;color:#bbbbc0}
a.pe-row:hover,button.pe-row:hover{background:#f4f4f6;border-radius:1.15em}

/* The agent: the one sentence to send, the tasks that swap its end, and the agents it works with. The page's only
   place for the prompt, so links to #agent land here. */
.panel{min-width:0;display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--line);border-radius:22px;padding:16px;box-shadow:0 14px 40px rgba(27,43,44,.06);scroll-margin:84px 0;transition:border-color .3s}
.journey[data-stage=reading] .panel{border-color:var(--blue)}
.panel:target{animation:pointed 1.8s ease-out}
@keyframes pointed{0%,40%{box-shadow:0 0 0 3px var(--ink),0 14px 40px rgba(27,43,44,.06)}100%{box-shadow:0 0 0 3px transparent,0 14px 40px rgba(27,43,44,.06)}}
.panel h2{font-size:16px;font-weight:500;line-height:1.35;letter-spacing:0}
.pa-prompt{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:14px;padding:12px 12px 12px 14px}
.pa-prompt p{flex:1;min-width:0;font-size:15px;line-height:1.7;color:var(--ink);overflow-wrap:anywhere}
/* The part that never changes, and that sets the agent up, reads as the code it is. */
.pre{font-family:var(--mono);font-size:.88em;color:#1a5fc4;background:#e3ecf8;border-radius:6px;padding:2px 6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.copy{flex:none;min-width:72px;min-height:38px;padding:8px 18px;border:1px solid var(--ink);border-radius:999px;background:var(--ink);color:var(--paper);font:500 14px/1.3 var(--sans);cursor:pointer;transition:background .15s,color .15s}
.copy:hover{background:#2b3d3e}
.copy.done{background:transparent;color:var(--ink)}
.pa-cases{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.pa-cases button{appearance:none;min-height:32px;padding:5px 12px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--ink);font:14px/1.3 var(--sans);white-space:nowrap;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.pa-cases button:hover{border-color:var(--ink)}
.pa-cases button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
/* Who it works with: two rows of marks, the reader's own market first, each in order of use. */
.pa-works{display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--line)}
.wall-row{display:flex;align-items:flex-start;gap:10px}
.wall-label{flex:none;min-width:3.3em;font-size:12.5px;line-height:30px;color:var(--mute)}
.wall{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:6px}
.tile{position:relative;flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:26%;background:#fff;border:1px solid var(--line)}
.tile img{width:66%;height:66%}
.tile::after{content:attr(data-name);position:absolute;z-index:5;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);padding:4px 8px;border-radius:7px;background:var(--ink);color:var(--paper);font-size:12px;line-height:1.2;white-space:nowrap;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .15s}
.tile:hover::after{opacity:1;visibility:visible}
@container (max-width:430px){
.pa-prompt{flex-direction:column;align-items:stretch;gap:10px}
.pa-prompt .copy{align-self:flex-end}
}
@container (min-width:780px){
.panel{gap:16px;padding:22px 24px}
.panel h2{font-size:18px}
.pa-prompt{padding:16px 16px 16px 20px}
.pa-prompt p{font-size:16px}
.tile{width:34px;height:34px}
.wall-label{line-height:34px}
}

/* Short screens (laptops): a lower header and tighter chrome leave the height to the devices. */
@media (max-height:920px) and (min-width:1200px){
.home .top .wrap{height:56px}.home main{padding-top:56px}
.journey{--reserve:380px;padding-top:6px;padding-bottom:16px}
.j-head{margin-bottom:10px}.j-head h1{font-size:clamp(26px,2.7vw,38px)}.j-sub{margin-top:4px;font-size:15px}
.stage{--zone:36px}
.band-head{padding:7px 4px 6px}
.slot{padding:7px 9px;margin-bottom:10px;gap:8px}.slot-ico{width:26px;height:26px}
}
@media (max-height:720px) and (min-width:1200px){
.journey{--reserve:318px;padding-bottom:8px}
.j-cta{flex-direction:row-reverse;align-items:center;gap:14px;padding:0}
.bub-ctx,.st-hint{display:none}
.bubble{margin-bottom:11px}
.panel{gap:9px;padding:12px 14px}
.pa-prompt{padding:9px 10px 9px 12px}
.pa-works{padding-top:9px;gap:6px}
}
/* Narrow: iCloud's two stores over the watch and the phone, the agent below; its rail runs down past the iPhone. */
@media (max-width:1199px){
.journey{--ph:clamp(410px,48vw,470px);max-width:960px}
.j-head{flex-direction:column;align-items:flex-start;gap:12px}
.j-cta{flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:0}
.stage{--gap:clamp(26px,4vw,48px);--zone:42px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"head head" "a bc" "watch phone" "agent agent";padding-right:10px}
.st-watch{padding-left:24px}
.st-watch .bubble{max-width:320px}
.st-agent{margin-top:calc(var(--zone) + 4px);height:auto}
.slot{align-items:flex-start}
.slot-bc p{flex-direction:column;align-items:flex-start;gap:2px}
.slot-bc small{flex-wrap:wrap;gap:3px 7px}
}
@media (max-width:760px){
.journey{--ph:clamp(340px,74vw,430px);--ww:clamp(96px,25vw,136px);max-width:680px;padding:8px 16px 20px}
.j-head{gap:8px;margin-bottom:10px}
.j-head h1{font-size:25px;line-height:1.25}
.j-sub{margin-top:5px;font-size:14px}
.j-cta .pill{padding:5px 12px;font-size:14px}
.brand .wordmark{height:30px}
.stage{--gap:14px;--zone:36px;grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);padding-right:10px}
.band-bg{margin:0 -8px;border-radius:18px}
.band-head{padding:7px 2px 6px;gap:6px}
.band-head small,.band-sync{font-size:12px}
.band-head small{display:none}
.slot{gap:7px;padding:7px 8px;border-radius:12px;margin-bottom:8px}
.slot-ico{width:24px;height:24px;border-radius:7px}.slot-ico svg{width:15px;height:15px}
.slot b{font-size:13px;white-space:normal}
.slot small{font-size:12px;white-space:normal}
.slot-bc small span:first-child{font-size:12px}
/* Keep a small right gutter on narrow phones so the iCloud Drive rail never hugs the viewport edge. */
.st-phone{align-items:center}
.st-watch{padding-left:18px}
.bubble{border-radius:14px;padding:7px 9px 8px;margin-bottom:12px}
.bub-top b{font-size:13.5px;white-space:normal}
.bub-top b span{display:block}
.bub-top small{white-space:normal}
.bub-top .bars{display:none}
.bub-track{height:22px;margin:5px 0}
.bub-ctx{font-size:12px;white-space:normal;flex-wrap:wrap;gap:0 6px}
.simulate{min-height:40px;gap:6px;padding:8px 13px 8px 9px;font-size:13.5px}
.simulate svg{width:16px;height:16px}
.st-hint{font-size:12px}
.rail-tag{font-size:11.5px;gap:4px}
.rail-tag i{display:none}
.panel{gap:10px;padding:14px;border-radius:18px}
.pa-cases{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -14px;padding:0 14px}
.pa-cases::-webkit-scrollbar{display:none}
.pa-cases button{flex:none}
.wall-row{flex-direction:column;gap:4px}
.wall-label{line-height:1.4}
}
@media (max-width:420px){
.journey{--ph:clamp(320px,84vw,365px);--ww:clamp(88px,24vw,104px);padding:6px 14px 18px}
.stage{--gap:10px;padding-right:8px}
}
@media (max-width:380px){
.nav{gap:8px;font-size:12px}.brand{gap:4px}.brand .wordmark{height:24px}
.journey{--ph:320px;--ww:88px}
}
@media (prefers-reduced-motion:reduce){.journey *,.journey *::before,.journey *::after{animation:none!important;transition:none!important}}

/* One native intelligence walkthrough, directly alongside the recording flow. */
/* Compact overview: one title row and privacy within the iCloud band. */
.j-head{display:flex;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:nowrap;gap:16px}.j-head h1{margin:0}.j-cta{margin:0;padding:0;flex:none}
.language-menu,.language-menu:first-of-type{position:relative;border:0}.language-menu summary{display:flex;align-items:center;gap:8px;list-style:none;cursor:pointer;padding:10px 24px 10px 12px;font-size:12px}.language-menu summary::-webkit-details-marker{display:none}.language-menu>div{position:absolute;right:0;top:100%;min-width:72px;padding:4px;background:var(--paper);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px #0001}.language-menu a{display:block;padding:9px 12px;border-radius:6px}.language-menu a:hover,.language-menu a[aria-current]{background:#e4ece6}
.band-head{white-space:normal;padding:8px 4px;gap:10px}.cloud-promise{min-width:0}.cloud-promise b{font-weight:550;color:#23483b}.j-privacy{display:flex;flex-wrap:wrap;gap:3px 14px;list-style:none;padding:0;margin:3px 0 0;font-size:11px;color:#3e5b4e;line-height:1.4}.j-privacy li{display:flex;align-items:center;gap:4px}.band-head .band-sync{margin-left:auto;flex:none;white-space:nowrap}
.agent-secondary{display:grid;gap:6px;padding:10px 0 0;border-top:1px solid var(--line);margin-top:10px;width:100%;min-width:0}.agent-secondary h2{font-size:15px;line-height:1.3;margin:0 0 4px}.agent-secondary p{font-size:11px;line-height:1.4;color:var(--muted);margin:0}.agent-secondary .wall{justify-content:flex-start;gap:8px;margin:0}.agent-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.agent-heading h2{margin:0}.agent-secondary .agent-note{margin-top:0}.agent-secondary .tile{background:transparent;box-shadow:none;width:18px;height:18px}.agent-secondary .pa-prompt{flex-direction:row;align-items:center;gap:8px;padding:8px;background:#ffffff65;border-radius:10px;min-width:0}.agent-secondary .copy{font-size:11px;min-width:52px;min-height:32px;padding:6px 10px;align-self:center}
.intelligence-panel h2{font-size:24px;letter-spacing:-.04em}
.rail-tag.r3{font-size:10px;max-width:76px;white-space:normal;text-align:center}
.demo-steps{display:grid;gap:8px}.demo-steps button{display:flex;align-items:flex-start;gap:12px;border:1px solid transparent;border-radius:14px;background:transparent;text-align:left;padding:12px;color:inherit;font:inherit;cursor:pointer;width:100%}
.demo-steps button[aria-pressed=true]{background:#eef1eb;border-color:#d4ded0}.demo-steps button:hover{background:#f3f4f0}.demo-steps button:focus-visible{outline:3px solid #6d8269;outline-offset:2px}
.demo-steps button>span{font-size:11px;padding-top:3px;color:#73816b}.demo-steps b{font-size:14px;font-weight:550}.demo-steps p{font-size:12px;line-height:1.6;color:#68726a;margin:5px 0 0}.demo-note{font-size:11px;color:#68726a}.demo-availability{font-size:11px;line-height:1.6;color:#68726a}
.pui-summary{padding:.85em .95em;font-size:.92em;line-height:1.45}.pui-answer{padding:.85em .95em;margin-bottom:.75em;font-size:.92em;line-height:1.45}.pui-answer .ps-group{padding:0 0 .35em}.ps-field input{min-width:0;width:100%;background:transparent;border:0;outline:0;font:inherit;color:inherit}.ps-field button{flex-shrink:0;font-size:1.1em}
@media(max-width:760px){.demo-steps{grid-template-columns:1fr 1fr}.demo-steps button{padding:10px;gap:8px}.intelligence-panel h2{font-size:22px}}
@media(prefers-reduced-motion:reduce){.intelligence-panel{transition:none}}
.features,.more{padding:clamp(28px,4vw,48px) 0}.features h2,.more h2{font-size:clamp(24px,2.4vw,30px);margin:0 0 20px}.feat{padding:14px}.feat .vis{min-height:220px;margin-bottom:10px}.ftxt h3{font-size:16px}.ftxt p{font-size:13px;line-height:1.5}.fgroup{margin-bottom:10px}.faq{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.ask{margin-top:16px}
.intelligence-panel{gap:6px;padding:14px}.intelligence-panel .eyebrow{margin:0;font-size:10px!important}.intelligence-panel h2{margin:0;font-size:22px}.intelligence-panel .demo-steps{grid-template-columns:1fr 1fr;gap:4px}.intelligence-panel .demo-steps button{padding:6px;gap:6px}.intelligence-panel .demo-steps b{font-size:13px}.intelligence-panel .demo-steps p{font-size:11px;line-height:1.4;margin:4px 0 0}.demo-note{font-size:10px;margin:0}
@media(min-width:1200px){.st-agent{align-self:center;justify-content:center;min-height:var(--ph)}.intelligence-panel{flex-shrink:0}.agent-secondary{flex-shrink:0}}
@media(max-width:860px){.faq{grid-template-columns:1fr}}
@media(max-width:760px){.intelligence-panel .demo-steps p{display:none}.intelligence-panel .demo-steps button{min-height:44px}.j-head h1{font-size:clamp(17px,3.8vw,26px)}.j-head{gap:8px}.j-cta .pill{font-size:10px;padding:7px 9px}.j-privacy{font-size:10px;gap:3px 8px}.cloud-promise b{font-size:13px}.band-head .band-sync{font-size:11px}.features,.more{padding:24px 0}.feat .vis{min-height:160px}}
@media(max-width:360px){.agent-secondary h2{font-size:14px}.agent-secondary .wall{gap:4px}.agent-secondary .tile{width:16px;height:16px}.agent-secondary{gap:4px;padding-top:6px;margin-top:6px}.intelligence-panel{padding:10px}}
/* Responsive sticky header and app-sheet parity. */
.home .top{position:sticky;top:0;inset:auto;background:var(--paper)}.scrolled .home .top,.scrolled .top{background:rgba(241,238,233,.84);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.home main{padding-top:0}.home .top .wrap{position:relative;display:flex;align-items:center;justify-content:space-between;height:74px;gap:16px}.header-pitch{display:contents}.header-pitch h1{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:"Borel",var(--sans);font-weight:400;font-size:clamp(22px,1.9vw,28px);line-height:1.6;letter-spacing:0;white-space:nowrap;padding-top:.32em;margin:0}.header-pitch .store{margin-left:auto;font-size:12px;padding:9px 16px;white-space:nowrap;text-decoration:none;transition:opacity .15s}.header-pitch .store:hover{opacity:.86}.top .brand{flex:none}.top .nav{flex:none}
.r4{stroke:var(--sage);--c:var(--sage)}.rail.r4{stroke-dasharray:3 5}.rail-tag.r4{font-size:10.5px}
.pui-sheet-backdrop{position:absolute!important;inset:0;z-index:5;background:#0004!important;border-radius:inherit!important}.pui-sheet-backdrop[hidden]{display:none}.pui .pui-sheet{position:absolute;inset:3.4em 0 0;z-index:6;background:#f2f2f7;border-radius:2em 2em 0 0;box-shadow:0 -3px 16px #0001;overflow:hidden}.pui.used .pui-sheet{animation:pui-sheet-in .22s ease-out}.pui.used .pv[data-pview=today]{animation:none}.pui-handle{width:2.4em;height:.25em;border-radius:1em;background:#c4c4c8;margin:.6em auto .3em;flex:none}.pui-sheet .pui-nav p{align-items:flex-start}.pui .pui-done{padding:.65em .8em;border-radius:2em;background:#fff;font-weight:600}.pui-sheet .pui-nav{padding:.3em 1em .7em}.pui-ask-form{padding:.6em 1em;margin-bottom:1em}.pui-ask-form input{font:inherit;width:100%;padding:.7em 0;background:transparent;border:0;color:inherit;min-width:0}.pui-ask-form select{min-width:0;max-width:65%;border:0;background:transparent;font:inherit;color:inherit}.pui-ask-form>p{display:flex;justify-content:space-between;gap:8px;font-size:.85em}.pui-ask-form>p,.pui-ask-form>button{width:100%;border-top:1px solid #ddd;padding:.7em 0}.pui-agent-info{padding:1em}.pui-agent-info p{font-size:.85em;line-height:1.5;margin-bottom:.7em}.pui-agent-info button{color:#007aff;padding:.4em 0}.pui-sheet .pui-answer{font-size:.92em}.pui-sheet .pg-foot{font-size:.8em}.pui[data-view=search] .pv-body{padding-top:0}
@keyframes pui-sheet-in{from{transform:translateY(25%);opacity:.5}}
@media(prefers-reduced-motion:reduce){.pui.used .pui-sheet{animation:none}}
@media(max-width:1199px){
.home .top .wrap{height:auto;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4px 10px;padding:10px var(--pad) 8px}
.top .brand{grid-column:1;grid-row:1}
.header-pitch .store{grid-column:2;grid-row:1;justify-self:end;margin:0}
.top .nav{grid-column:3;grid-row:1;margin:0}
.header-pitch h1{position:static;transform:none;grid-column:1/-1;grid-row:2;justify-self:center;text-align:center;font-size:clamp(21px,3.6vw,26px);line-height:1.35;padding:2px 0 0;white-space:normal}
}
@media(max-width:520px){
.home .top .wrap{gap:6px 8px;padding:10px 14px 8px}
.home .top .brand .wordmark{height:24px}
.header-pitch .store{font-size:10.5px;padding:6px 10px}
.header-pitch h1{font-size:clamp(19px,5.6vw,23px);line-height:1.3}
.language-menu summary{padding:6px 20px 6px 8px}
}
@media(max-width:360px){
.header-pitch .store{font-size:9.5px;padding:5px 8px}
.home .top .brand svg:first-child{width:22px;height:22px}
.rail-tag{font-size:10px;gap:3px}
.slot-bc small span:first-child,.slot code{font-size:11px}
}
@media(min-width:1200px){
.stage{--gap:clamp(76px,6vw,96px);grid-template-columns:minmax(0,1fr) var(--pw) minmax(0,1fr)}
.st-watch{padding-left:22px}
.st-watch .bubble{max-width:320px}
.st-agent{width:100%}
.rail-tag.r3{max-width:70px}
}

/* Keep the interactive sample aligned with the native compact composer. */
.pui-intelligence-nav p{align-items:center!important}.pui-intelligence-nav b{font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:.88em}.pui-intelligence-nav .pui-round{width:2.5em;height:2.5em;flex:none}.pui-intelligence-nav .pui-done{font-size:.8em}.pui-ask-form{border-radius:1.6em;padding:.7em 1em;margin-bottom:.6em}.pui-ask-form input{outline:0;font-size:.95em;padding:.45em 0 .55em}.pui-composer-tools{display:flex;align-items:center;gap:.35em;margin-top:.15em}.pui-composer-tools select{flex:0 1 auto;width:auto;max-width:64%;margin-right:auto;appearance:none;-webkit-appearance:none;font-size:.8em;line-height:1.25;color:#3c3c43;padding:.25em 1.25em .25em 0;cursor:pointer;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%236d6d72' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E") no-repeat right .1em center/.85em .85em}.pui-composer-tools button{display:inline-grid;place-items:center;flex:none;width:1.95em;height:1.95em;padding:0;border-radius:50%;line-height:1;text-align:center;color:#3c3c43;transition:background .15s}.pui-composer-tools button:hover{background:#ececf0}.pui-composer-tools button svg{width:1.05em;height:1.05em;display:block}.pui-composer-tools .pui-send{background:#222;color:#fff}.pui-composer-tools .pui-send:hover{background:#000}.pui-composer-tools .pui-send svg{stroke-width:2.2}.pui-example{padding:.4em .7em;color:#007aff;font-size:.85em}.pui-image-input{position:relative;width:4em;margin-bottom:.5em}.pui-image-input img{width:4em;height:4em;object-fit:cover;border-radius:.6em}.pui-image-input button{position:absolute;right:-.4em;top:-.4em;display:grid;place-items:center;padding:0;background:#fff;border-radius:50%;width:1.5em;height:1.5em;box-shadow:0 .1em .4em rgba(0,0,0,.18)}.pui-image-input svg{width:65%;height:65%}

/* Apple Intelligence official visual language: iridescent four-stop palette (#0894FF -> #C959DD -> #FF2E54 -> #FF9004). */
:root{--ai-grad:linear-gradient(135deg,#0894FF 0%,#C959DD 35%,#FF2E54 70%,#FF9004 100%)}
.ai-glyph{display:inline-block;flex:none;vertical-align:middle}
.intelligence-panel{position:relative;border:1.5px solid transparent;background:linear-gradient(#fff,#fff) padding-box,var(--ai-grad) border-box;box-shadow:0 14px 40px rgba(27,43,44,.06),0 0 28px rgba(140,96,232,.14),0 0 12px rgba(255,46,84,.08)}
.ai-heading{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ai-heading .ai-glyph{width:22px;height:22px}
.ai-grad-text{background:var(--ai-grad);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:600}
.ai-chip{margin-left:auto;font-size:10.5px;font-weight:500;letter-spacing:.02em;padding:2px 8px;border-radius:999px;color:#4a3b68;background:linear-gradient(135deg,rgba(8,148,255,.1),rgba(201,89,221,.12),rgba(255,46,84,.09),rgba(255,144,4,.1));border:1px solid rgba(201,89,221,.28);line-height:1.5}
.intelligence-panel .demo-steps button[aria-pressed=true]{background:linear-gradient(135deg,rgba(8,148,255,.07),rgba(201,89,221,.08),rgba(255,46,84,.05),rgba(255,144,4,.07));border-color:rgba(201,89,221,.34)}
.rail-tag.r3::before{background:var(--ai-grad)}
.pui-label-ai{display:flex;align-items:center;gap:.35em}
.pui-label-ai .ai-glyph{width:1.15em;height:1.15em}
.pui-search-ai{border:1px solid transparent;background:linear-gradient(rgba(255,255,255,.96),rgba(255,255,255,.96)) padding-box,var(--ai-grad) border-box;box-shadow:0 .12em .9em rgba(140,96,232,.18)}
.pui-search-ai .ai-glyph{width:1.35em;height:1.35em}
.pui-ai-title{display:inline-flex;align-items:center;gap:.32em}
.pui-ai-title .ai-glyph{width:1.15em;height:1.15em}
.price-card{position:relative;overflow:hidden;border:1px solid rgba(201,89,221,.32);box-shadow:0 24px 60px rgba(27,43,44,.16),0 0 42px rgba(8,148,255,.12)}
.price-card::before{content:"";position:absolute;inset:-40% -20% auto auto;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(201,89,221,.22) 0%,rgba(8,148,255,.14) 36%,rgba(255,46,84,.1) 62%,transparent 76%);pointer-events:none}
.price-card>*{position:relative;z-index:1}
.ai-dark-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 10px;border-radius:999px;border:1.5px solid transparent;background:linear-gradient(rgba(34,43,34,.92),rgba(34,43,34,.92)) padding-box,var(--ai-grad) border-box;box-shadow:0 0 22px rgba(201,89,221,.28);font-size:13px!important;font-weight:500;line-height:1.2!important;color:#f7f5f1!important;margin:0 0 12px!important;width:fit-content}
.ai-dark-badge .ai-glyph{width:18px;height:18px}
.price-requirements .req div{grid-template-columns:minmax(5.8em,auto) 1fr}
.price-requirements .req dt{white-space:nowrap}
`;
