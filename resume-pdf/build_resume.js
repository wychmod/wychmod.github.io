const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

function loadPlaywright() {
  try {
    return require('playwright');
  } catch (err) {
    const repoFallback = path.resolve(__dirname, '../node_modules/playwright');
    if (fs.existsSync(repoFallback)) {
      return require(repoFallback);
    }
    console.error('未找到 playwright 依赖，请先在 resume-pdf/ 目录执行：');
    console.error('  npm install && npx playwright install chromium');
    process.exit(1);
  }
}

const { chromium } = loadPlaywright();

(async () => {
  const htmlFile = process.argv[2] || path.resolve(__dirname, 'source/resume-stepfun.html');
  const outPdf =
    process.argv[3] ||
    path.resolve(__dirname, 'dist/韦语轩-阶跃星辰-测试开发工程师(数据生产平台).pdf');

  const resolvedHtml = path.resolve(htmlFile);
  const resolvedOutPdf = path.resolve(outPdf);

  if (!fs.existsSync(resolvedHtml)) {
    console.error('HTML 源文件不存在:', resolvedHtml);
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(resolvedOutPdf), { recursive: true });
  const fileUrl = pathToFileURL(resolvedHtml).href;

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(fileUrl, { waitUntil: 'networkidle' });

    const metrics = await page.evaluate(() => {
      const pages = Array.from(document.querySelectorAll('.page'));
      return pages.map((el, idx) => {
        const footer = el.querySelector('.page-footer');
        const prev = footer ? footer.previousElementSibling : null;
        const footerRect = footer ? footer.getBoundingClientRect() : null;
        const prevRect = prev ? prev.getBoundingClientRect() : null;
        const elRect = el.getBoundingClientRect();
        return {
          page: idx + 1,
          overflowPx: el.scrollHeight - el.clientHeight,
          gapBeforeFooterPx:
            footerRect && prevRect ? Math.round(footerRect.top - prevRect.bottom) : null,
          contentBottomPct: prevRect
            ? +(((prevRect.bottom - elRect.top) / elRect.height) * 100).toFixed(1)
            : null
        };
      });
    });

    console.log('LAYOUT_METRICS:', JSON.stringify(metrics, null, 2));

    await page.pdf({
      path: resolvedOutPdf,
      format: 'A4',
      printBackground: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
      preferCSSPageSize: true
    });

    console.log('PDF_GENERATED:', resolvedOutPdf);
  } finally {
    await browser.close();
  }
})();
