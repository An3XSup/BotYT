const puppeteer = require('puppeteer');
const config = require('./config');

const VIDEO_URL = `https://www.youtube.com/watch?v=${config.VIDEO_ID}`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Clica no botão de curtida do YouTube.
 * Retorna true se o like foi enviado com sucesso.
 */
async function sendLike(page) {
  const clicked = await page.evaluate(() => {
    const candidates = [
      document.querySelector('#top-level-buttons button'),
      document.querySelector('yt-paper-icon-button-renderer#top-level-buttons button'),
      document.querySelector('yt-paper-icon-button-renderer#top-level-buttons'),
      document.querySelector('[aria-label*="Curtidas"]'),
      document.querySelector('[aria-label*="Like"]'),
    ];

    for (const el of candidates) {
      if (el) {
        try { el.scrollIntoView({ block: 'center' }); } catch (e) {}
        try { el.click(); } catch (e) {}
        return true;
      }
    }
    return false;
  });
  return clicked;
}

/**
 * Simula uma única viewer assistindo o vídeo no YouTube.
 * Abre uma instância do Chrome, dá play, espera, curte (opcional) e fecha.
 */
async function simulateView() {
  console.log(`  -> Iniciando view...`);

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

  // Se configurado, envia o like
  if (config.LIKES) {
    const liked = await sendLike(page);
    if (liked) {
      console.log('👍 Like enviado!');
      await sleep(2000 + Math.random() * 3000);
    }
  }

  await browser.close();
}

(async () => {
  console.log('🤖 YouTube Views Bot iniciado!');
  console.log(`Vídeo alvo: ${VIDEO_URL}`);
  console.log(`Views a simular: ${config.TOTAL_VIEWS}`);
  console.log(`Duração por view: ${config.VIEW_DURATION}s`);
  console.log(`Curtidas: ${config.LIKES ? 'sim' : 'não'}`);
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
