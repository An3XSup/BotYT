require('dotenv').config();

function envInt(name, fallback, minimum = 0) {
  const value = parseInt(process.env[name] ?? fallback, 10);
  if (!Number.isFinite(value)) return fallback;
  return Math.max(minimum, value);
}

function envBool(name, fallback = true) {
  if (process.env[name] === undefined) return fallback;
  return !['false', '0', 'no', 'off'].includes(process.env[name].trim().toLowerCase());
}

const VIDEOS = process.env.VIDEOS
  ? process.env.VIDEOS.split(',').map((v) => v.trim()).filter(Boolean)
  : [process.env.VIDEO_ID || 'SEU_VIDEO_ID_AQUI'];

module.exports = {
  VIDEOS,
  VIDEO_ID: VIDEOS[0],
  TOTAL_VIEWS: envInt('TOTAL_VIEWS', 10, 1),
  VIEW_DURATION: envInt('VIEW_DURATION', 30, 1),
  MIN_VIEW_DURATION: envInt('MIN_VIEW_DURATION', 15, 1),
  MAX_VIEW_DURATION: envInt('MAX_VIEW_DURATION', 90, 1),
  VIEW_DELAY: envInt('VIEW_DELAY', 5000, 0),
  LIVE_DURATION: envInt('LIVE_DURATION', 60, 1),
  CONCURRENT_VIEWS: envInt('CONCURRENT_VIEWS', 1, 1),
  LIKES: envBool('LIKES'),
  COMMENTS: envBool('COMMENTS'),
  COMMENT_TEXTS: (process.env.COMMENT_TEXTS || 'Que vídeo incrível! 🔥,Muito bem feito! 👍,Amei! 🔥🔥🔥,Excelente conteúdo!').split(',').map((t) => t.trim()).filter(Boolean),
  REPORT: envBool('REPORT'),
  HEADLESS: envBool('HEADLESS'),
};
