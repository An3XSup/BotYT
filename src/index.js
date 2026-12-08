const puppeteer = require('puppeteer');
const config = require('./config');

function urlFor(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let likesSent = 0;
let commentsSent = 0;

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

  if (clicked) likesSent++;
  return clicked;
}

/**
 * Publica um comentário no YouTube.
 * Retorna true se o comentário foi publicado.
 */
async function sendComment(page, text) {
  const filled = await page.evaluate((txt) => {
    const textarea = document.querySelector('textarea') || document.querySelector('[contenteditable="true"]');
    if (!textarea) return false;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(textarea, txt);
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }, text);

  if (!filled) {
    const handles = await page.$$('textarea');
    for (const handle of handles) {
      try {
        if (await handle.isVisible()) {
          await handle.type(text);
          break;
        }
      } catch (e) {}
    }
  }

  await sleep(1000);

  const published = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const pub = btns.find((b) =>
      /publicar|postar|comentar|enviar/i.test((b.textContent || '') + ' ' + (b.getAttribute('aria-label') || ''))
    );
    if (pub) {
      pub.click();
      return true;
    }
    return false;
  });

  if (published) commentsSent++;
  return published;
}

/**
 * Simula uma única viewer assistindo o vídeo no YouTube.
 * Abre uma instância do Chrome, dá play, espera, curte e comenta (opcional) e fecha.
 */
async function simulateView(videoId, viewNumber) {
  const VIDEO_URL = urlFor(videoId);
  console.log(`  -> Iniciando view ${viewNumber}/${config.TOTAL_VIEWS}...`);

  const browser = await puppeteer.launch({
    headless: config.HEADLESS,
    timeout: 120000,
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

  // Detecta se o vídeo é uma live pelos elementos conhecidos da página.
  const isLive = await page.evaluate(() => {
    const video = document.querySelector('video');
    return !!(
      video &&
      (video.liveStreamingId ||
        document.querySelector('yt-live-chat-app') ||
        document.querySelector('[class*="live-badge"]'))
    );
  });

  const minDuration = Math.min(config.MIN_VIEW_DURATION, config.MAX_VIEW_DURATION);
  const maxDuration = Math.max(config.MIN_VIEW_DURATION, config.MAX_VIEW_DURATION);
  const duration = isLive
    ? config.LIVE_DURATION
    : Math.random() * (maxDuration - minDuration) + minDuration;

  console.log(`  -> Tipo: ${isLive ? '🔴 LIVE' : '📺 VÍDEO'}`);

  // Dá play no vídeo (muted para respeitar a política de autoplay)
  await page.evaluate(() => {
    const video = document.querySelector('video');
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise) playPromise.catch(() => {});
  });

  // Simula a duração de assistido (ou a duração da live)
  await sleep(duration * 1000);

  // Se habilitado, curte o vídeo
  if (config.LIKES) {
    const liked = await sendLike(page);
    if (liked) {
      console.log('👍 Like enviado!');
      await sleep(2000 + Math.random() * 3000);
    }
  }

  // Se habilitado, comenta no vídeo
  if (config.COMMENTS) {
    const text =
      config.COMMENT_TEXTS[Math.floor(Math.random() * config.COMMENT_TEXTS.length)];
    const commented = await sendComment(page, text);
    if (commented) {
      console.log(`💬 Comentário enviado: "${text}"`);
      await sleep(2000 + Math.random() * 3000);
    }
  }

  await browser.close();
  console.log(`✅ View ${viewNumber} concluída!`);
}

/**
 * Captura as estatísticas atuais do vídeo (views, curtidas, comentários).
 * Retorna um objeto com textos descrevendo cada métrica.
 */
async function captureStats(videoId) {
  const browser = await puppeteer.launch({
    headless: config.HEADLESS,
    timeout: 120000,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--mute-audio',
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 768 });

  await page.goto(urlFor(videoId), {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  // Aguarda o carregamento da página para capturar as estatísticas
  await sleep(5000);

  const stats = await page.evaluate(() => {
    const q = (sel) => document.querySelector(sel);
    const txt = (el) => (el ? (el.innerText || el.textContent || '').trim() : null);

    return {
      views: txt(q('#viewCountText')) || txt(q('#viewCount')) || null,
      likes: txt(q('#likeCount')) || txt(q('[aria-label*="Curtidas"]')) || null,
      comments: txt(q('#commentCount')) || txt(q('[aria-label*="Comentarios"]')) || null,
    };
  });

  await browser.close();

  return stats;
}

/**
 * Converte texto de número para número puro (remove tudo que não é dígito).
 */
function parseNum(value) {
  if (value === null || value === undefined) return null;
  const match = String(value).match(/\d[\d.,]*\d|\d/);
  if (!match) return null;
  let normalized = match[0].replace(/\./g, '');
  normalized = normalized.replace(',', '.');
  const num = parseFloat(normalized);
  return isNaN(num) ? null : num;
}

/**
 * Formata número para exibição no padrão pt-BR.
 */
function formatNum(num) {
  if (num === null || num === undefined) return '—';
  return num.toLocaleString('pt-BR');
}

/**
 * Imprime o relatório final.
 */
function printReport(before, after) {
  console.log('\n📊 RELATÓRIO:');

  if (before) {
    console.log('\n📌 ANTES do bot:');
    console.log(`  Views: ${formatNum(parseNum(before.views))}`);
    console.log(`  Curtidas: ${formatNum(parseNum(before.likes))}`);
    console.log(`  Comentários: ${formatNum(parseNum(before.comments))}`);
  }

  if (after) {
    console.log('\n📈 DEPOIS do bot:');
    console.log(`  Views: ${formatNum(parseNum(after.views))}`);
    console.log(`  Curtidas: ${formatNum(parseNum(after.likes))}`);
    console.log(`  Comentários: ${formatNum(parseNum(after.comments))}`);

    if (before) {
      const afterViews = parseNum(after.views);
      const beforeViews = parseNum(before.views);
      const afterLikes = parseNum(after.likes);
      const beforeLikes = parseNum(before.likes);
      const afterComments = parseNum(after.comments);
      const beforeComments = parseNum(before.comments);
      const deltaViews = afterViews !== null && beforeViews !== null ? afterViews - beforeViews : null;
      const deltaLikes = afterLikes !== null && beforeLikes !== null ? afterLikes - beforeLikes : null;
      const deltaComments = afterComments !== null && beforeComments !== null ? afterComments - beforeComments : null;

      console.log('\n💹 GANHOS:');
      console.log(`  Views: ${deltaViews !== null ? (deltaViews >= 0 ? '+' : '') + formatNum(deltaViews) : '—'}`);
      console.log(`  Curtidas: ${deltaLikes !== null ? (deltaLikes >= 0 ? '+' : '') + formatNum(deltaLikes) : '—'}`);
      console.log(`  Comentários: ${deltaComments !== null ? (deltaComments >= 0 ? '+' : '') + formatNum(deltaComments) : '—'}`);
    }
  }

  console.log('\n🤖 AÇÕES REALIZADAS PELO BOT:');
  console.log(`  Views simuladas: ${config.TOTAL_VIEWS}`);
  console.log(`  Likes enviados: ${likesSent}`);
  console.log(`  Comentários enviados: ${commentsSent}`);
}

/**
 * Envia notificação via Telegram (se configurado).
 */
async function sendTelegram(message) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Envia notificação via Discord (se configurado).
 */
async function sendDiscord(message) {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) return false;
  try {
    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: message }),
    });
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Envia notificação final do bot.
 */
async function sendNotification(message) {
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    await sendTelegram(message);
  }
  if (process.env.DISCORD_WEBHOOK_URL) {
    await sendDiscord(message);
  }
}

/**
 * Executa o bot para um vídeo específico.
 */
async function runVideo(videoId) {
  console.log(`\n🎯 Vídeo alvo: ${urlFor(videoId)}`);

  // Captura estatísticas antes de começar (se habilitado)
  const before = config.REPORT ? await captureStats(videoId) : null;

  // Divide as views em grupos de viewers simultâneos
  const groups = [];
  if (config.CONCURRENT_VIEWS > 1) {
    for (let i = 0; i < config.TOTAL_VIEWS; i += config.CONCURRENT_VIEWS) {
      const group = [];
      for (let j = 0; j < config.CONCURRENT_VIEWS && i + j < config.TOTAL_VIEWS; j++) {
        group.push(i + j);
      }
      groups.push(group);
    }
  } else {
    groups.push(Array.from({ length: config.TOTAL_VIEWS }, (_, i) => i));
  }

  for (const group of groups) {
    const tasks = group.map((i) => simulateView(videoId, i + 1));
    await Promise.all(tasks);

    // Aguarda antes de iniciar o próximo grupo
    if (group !== groups[groups.length - 1]) {
      await sleep(config.VIEW_DELAY);
    }
  }

  // Captura estatísticas depois (se habilitado)
  const after = config.REPORT ? await captureStats(videoId) : null;

  printReport(before, after);

  // Salva o relatório em um arquivo
  const reportData = {
    videoId,
    timestamp: new Date().toISOString(),
    before,
    after,
  };
  reports.push(reportData);
  try {
    fs.mkdirSync(path.join(__dirname, '..', 'data'), { recursive: true });
    fs.writeFileSync(path.join(__dirname, '..', 'data', 'reports.json'), JSON.stringify(reports, null, 2));
  } catch (e) {
    // ignora falhas de escrita
  }
}

(async () => {
  console.log('🤖 YouTube Views Bot iniciado!');

  if (!config.VIDEOS.length || config.VIDEOS.includes('SEU_VIDEO_ID_AQUI')) {
    throw new Error('Configure ao menos um ID válido em VIDEOS no arquivo .env.');
  }

  for (const videoId of config.VIDEOS) {
    await runVideo(videoId);
  }

  const finalMessage = [
    '🎉 Bot finalizado!',
    `📊 Views simuladas: ${config.TOTAL_VIEWS}`,
    `👍 Likes enviados: ${likesSent}`,
    `💬 Comentários enviados: ${commentsSent}`,
  ].join('\n');

  await sendNotification(finalMessage);

  console.log('\n🎉 Bot finalizado!');
})().catch((error) => {
  console.error(`\n❌ Erro fatal: ${error.message}`);
  process.exitCode = 1;
});
