import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const htmlPath = resolve(__dirname, 'informe_export.html');
const pdfPath = resolve(__dirname, 'Crecimiento_Demografico_Argentina_y_Latinoamerica.pdf');

(async () => {
  console.log('🚀 Launching browser...');
  const browser = await chromium.launch();
  const page = await browser.newPage();

  console.log('📄 Loading HTML...');
  await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, {
    waitUntil: 'networkidle',
    timeout: 30000
  });

  // Wait for fonts to load
  await page.waitForTimeout(2000);

  console.log('📑 Generating PDF...');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0',
      bottom: '0',
      left: '0',
      right: '0'
    },
    displayHeaderFooter: false,
    preferCSSPageSize: true
  });

  await browser.close();
  console.log(`✅ PDF generated: ${pdfPath}`);
})();
