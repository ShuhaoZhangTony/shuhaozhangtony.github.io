// Optional. From the repository root, run node scripts/inference-preview.cjs
// with Playwright and a Chromium browser available to refresh checked-in previews.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function render() {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
  try {
    const page = await browser.newPage({viewport:{width:1200,height:630}, deviceScaleFactor:1});
    for (const lang of ['zh','en']) {
      const file = path.resolve('llm-inference', lang === 'en' ? 'en' : '', 'index.html');
      await page.goto(pathToFileURL(file).href);
      await page.addStyleTag({content: `
        .mast, main > :not(.hero), footer, figcaption, .cta {display:none}
        .hero, .lead {height:630px}
        .lead {padding:12px 0 0; width:90%;grid-template-columns:1fr 1fr}
        .intro p{display:none}
        .intro .brand {font-size:26px; margin-bottom:46px}
        .brand small{font-size:14px}
        .kicker{font-size:17px}
        h1{font-size:67px}
        html[lang=en] .brand{font-size:25px}
        html[lang=en] .kicker{font-size:17px}
        html[lang=en] h1{font-size:62px}
        figure {margin:0 -10px 0 -24px}
        .intro::after{content:"GenNova   /   vLLM-HUST   /   BidKV   /   LatchMoE";display:block;font:600 17px var(--mono);margin-top:50px;color:var(--accent);border-top:1px solid #bdd6ce;padding-top:17px}
      `});
      await page.evaluate(() => {
        document.querySelector('.intro').prepend(document.querySelector('.brand'));
        return document.fonts.ready;
      });
      await page.screenshot({path:'static/inference/preview-'+lang+'.png'});
    }
  } finally {await browser.close()}
}
render().catch(error=>{console.error(error);process.exitCode=1});
