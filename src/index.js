const puppeteer = require('puppeteer');
const config = require('./config');

const VIDEO_URL = `https://www.youtube.com/watch?v=${config.VIDEO_ID}`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simula uma única viewer assistindo o vídeo no YouTube.
 * Abre uma instância do Chrome, dá play no vídeo e fecha o browser.
 */
async function simulateView() {
  console.log(`  -> Iniciando view ${config.TOTAL_VIEWS}...`);

  const browser = await puppeteer.launch({
    headless: config.HEADLESS,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--mute-audio',
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: 1366 + Math.floor(Math.random() * 200),
    height: 768 + Math.floor(Math.random() * 100),
  });

  await page.goto(VIDEO_URL, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  await page.waitForSelector('video', { timeout: 30000 });

  // Dá play no vídeo (muted para respeitar a política de autoplay)
  await page.evaluate(() => {
    const video = document.querySelector('video');
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise) playPromise.catch(() => {});
  });

  // Simula a duração de assistido
  await sleep(config.VIEW_DURATION * 1000);

  await browser.close();
}

(async () => {
  console.log('🤖 YouTube Views Bot iniciado!');
  console.log(`Vídeo alvo: ${VIDEO_URL}`);
  console.log(`Views a simular: ${config.TOTAL_VIEWS}`);
  console.log(`Duração por view: ${config.VIEW_DURATION}s`);
  console.log(`Headless: ${config.HEADLESS}`);

  for (let i = 1; i <= config.TOTAL_VIEWS; i++) {
    console.log(`\nIniciando view ${i}/${config.TOTAL_VIEWS}...`);
    await simulateView();
    console.log(`✅ View ${i} concluída!`);

    // Aguarda antes de simular a próxima view
    if (i < config.TOTAL_VIEWS) {
      await sleep(config.VIEW_DELAY);
    }
  }

  console.log('\n🎉 Bot finalizado!');
  process.exit(0);
})();
