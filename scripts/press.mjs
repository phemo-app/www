import { chromium } from 'playwright';
import { readFile, mkdir, copyFile } from 'node:fs/promises';
import { Converter } from 'opencc-js';

const output = process.env.PRESS_OUTPUT || 'build/press';
await mkdir(output, { recursive: true });
const mark = await readFile('public/mark.svg', 'utf8');
const font = await readFile('public/fonts/inter-latin-wght.woff2');
const convert = Converter({ from: 'cn', to: 'twp' });

const AI_PATH =
  'M17.37 16.271l3.095-.993c1.118-.36 1.4-1.785.5-2.529l-2.424-2.002' +
  'm-1.17 5.524l-1.746.56c-.772.249-1.5.61-2.161 1.073l-1.341.94' +
  'm5.247-2.573l.063-1.494a7.7 7.7 0 0 1 .5-2.432l.608-1.598' +
  'm-1.17 5.524l-.13 3.123c-.048 1.131-1.323 1.79-2.299 1.188l-2.82-1.739' +
  'm0 0l-2.685 1.881c-.937.657-2.246.076-2.364-1.049l-.331-3.154' +
  'm5.38 2.322l-1.563-.964a8 8 0 0 0-2.22-.946l-1.597-.412' +
  'm0 0l-3.122-.807c-1.137-.294-1.504-1.7-.651-2.494l2.319-2.162' +
  'm1.454 5.463l-.309-2.938l-1.145-2.525' +
  'm0 0l-1.28-2.822C3.531 7.19 4.4 6.035 5.56 6.173l3.292.394' +
  'm-3.564 4.491l1.3-1.212a7.9 7.9 0 0 0 1.514-1.932l.75-1.347' +
  'm0 0l1.558-2.8c.55-.987 1.978-1.03 2.588-.077l1.753 2.738' +
  'm-5.899.139l1.862.222a8.2 8.2 0 0 0 2.399-.069l1.638-.292' +
  'm0 0l3.232-.576c1.146-.205 2.082.895 1.674 1.966l-1.116 2.93' +
  'm-3.79-4.32l.945 1.478c.442.69.99 1.308 1.625 1.833l1.22 1.008';

function aiIcon(id, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#0894FF"/><stop offset="35%" stop-color="#C959DD"/><stop offset="70%" stop-color="#FF2E54"/><stop offset="100%" stop-color="#FF9004"/></linearGradient></defs><path d="${AI_PATH}" stroke="url(#${id})" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

const copy = {
  en: {
    badge: 'Built for Apple Intelligence',
    title: 'Remember what mattered.<br>Keep the original.',
    body: 'Voice memory on Apple Watch.<br>On-device Apple Intelligence on your iPhone.',
    steps: ['Record', 'Understand', 'Follow through'],
    footer: '$9.90 · Pay once · Available globally on the App Store',
    status: 'No Phemo server · No account · Your own iCloud',
  },
  zh: {
    badge: 'Apple 智能原生加持',
    title: '记住重要的事。<br>也留住当时的话。',
    body: 'Apple Watch 全天录音。<br>iPhone 设备端 Apple 智能帮你整理。',
    steps: ['记录', '理解', '行动'],
    footer: '一次买断 · 现已在全球 App Store 上线',
    status: '无 Phemo 服务器 · 无需账号 · 只在你自己的 iCloud',
  },
};
copy['zh-Hant'] = JSON.parse(convert(JSON.stringify(copy.zh)));

const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
});
try {
  for (const [locale, c] of Object.entries(copy)) {
    for (const [width, height] of [[1200, 630], [1080, 1350]]) {
      const portrait = height > width;
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      await page.setContent(`<!doctype html><html lang="${locale === 'zh' ? 'zh-Hans' : locale}"><meta charset="utf-8"><style>
      @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font.toString('base64')})}
      *{box-sizing:border-box}
      :root{--ai-grad:linear-gradient(135deg,#0894FF 0%,#C959DD 35%,#FF2E54 70%,#FF9004 100%)}
      body{margin:0;background:#f1eee9;color:#1b2b2c;font-family:Inter,-apple-system,"PingFang SC","Noto Sans CJK SC",system-ui,sans-serif}
      main{padding:${portrait ? '84px 78px' : '50px 68px'};height:${height}px;position:relative;overflow:hidden}
      .glow-a{position:absolute;right:${portrait ? '-180px' : '-120px'};top:${portrait ? '-160px' : '-170px'};width:${portrait ? '760px' : '640px'};height:${portrait ? '760px' : '640px'};border-radius:50%;background:radial-gradient(circle,rgba(201,89,221,.22) 0%,rgba(8,148,255,.15) 34%,rgba(255,46,84,.09) 54%,transparent 70%);filter:blur(36px);pointer-events:none}
      .glow-b{position:absolute;left:${portrait ? '-180px' : '34%'};bottom:${portrait ? '100px' : '-240px'};width:${portrait ? '640px' : '540px'};height:${portrait ? '640px' : '540px'};border-radius:50%;background:radial-gradient(circle,rgba(255,144,4,.16) 0%,rgba(255,46,84,.10) 42%,transparent 68%);filter:blur(36px);pointer-events:none}
      .top-row{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between}
      .brand{display:flex;align-items:center;gap:14px;font-size:${portrait ? '36px' : '32px'};letter-spacing:-1.8px;font-weight:500}
      .brand svg{width:${portrait ? '60px' : '54px'};height:${portrait ? '60px' : '54px'}}
      .site{font-size:20px;color:#5c6b63;font-weight:500}
      .ai-badge{position:relative;z-index:2;display:inline-flex;align-items:center;gap:12px;margin-top:${portrait ? '64px' : '28px'};padding:${portrait ? '14px 26px 14px 18px' : '11px 22px 11px 15px'};border-radius:999px;border:2px solid transparent;background:linear-gradient(rgba(255,255,255,.94),rgba(255,255,255,.94)) padding-box,var(--ai-grad) border-box;box-shadow:0 10px 30px rgba(140,96,232,.16),0 4px 12px rgba(255,46,84,.08)}
      .ai-badge span{font-size:${portrait ? '24px' : '20px'};font-weight:600;background:var(--ai-grad);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:-.01em}
      h1{position:relative;z-index:2;font-size:${portrait ? '74px' : '56px'};line-height:1.14;letter-spacing:-2.4px;margin:${portrait ? '42px' : '22px'} 0 18px;font-weight:600}
      .body{position:relative;z-index:2;font-size:${portrait ? '30px' : '23px'};line-height:1.58;color:#4f5e56}
      .steps{position:relative;z-index:2;display:flex;gap:${portrait ? '20px' : '14px'};margin-top:${portrait ? '58px' : '24px'}}
      .steps span{padding:${portrait ? '16px 24px' : '12px 20px'};border:1px solid rgba(201,89,221,.28);border-radius:40px;background:rgba(255,255,255,.82);font-size:${portrait ? '20px' : '17px'};font-weight:500;color:#273832}
      .footer{position:absolute;z-index:2;bottom:${portrait ? '76px' : '38px'};left:${portrait ? '78px' : '68px'};font-size:${portrait ? '20px' : '17px'};color:#4d5c54;line-height:1.7}
      .footer b{color:#1b2b2c;font-weight:600}
      .ai-art{position:absolute;z-index:1;right:${portrait ? '-40px' : '46px'};bottom:${portrait ? '210px' : '58px'};opacity:${portrait ? '.18' : '.16'}}
      .mark-art{position:absolute;z-index:0;right:-170px;bottom:-80px;opacity:.045;transform:rotate(-16deg)}
      .mark-art svg{width:540px;height:540px}
      </style><main>
      <div class="glow-a"></div>
      <div class="glow-b"></div>
      <div class="mark-art">${mark}</div>
      <div class="ai-art">${aiIcon('ai-bg', portrait ? 380 : 250)}</div>
      <div class="top-row"><div class="brand">${mark}<span>phemo</span></div><div class="site">phemo.app</div></div>
      <div class="ai-badge">${aiIcon('ai-pill', portrait ? 32 : 26)}<span>${c.badge}</span></div>
      <h1>${c.title}</h1>
      <div class="body">${c.body}</div>
      <div class="steps">${c.steps.map((x, i) => `<span>0${i + 1} / ${x}</span>`).join('')}</div>
      <div class="footer"><b>${c.footer}</b><br>${c.status}</div>
      </main></html>`);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `${output}/phemo-${locale}-${width}x${height}.png` });
      await page.close();
    }
  }
  if (process.env.UPDATE_OG === '1') {
    await copyFile(`${output}/phemo-en-1200x630.png`, 'public/og.png');
  }
} finally {
  await browser.close();
}
console.log('Rendered six localized Apple Intelligence promotional graphics; no app UI screenshots were synthesized.');
