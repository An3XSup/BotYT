require('dotenv').config();

const VIDEOS = process.env.VIDEOS
  ? process.env.VIDEOS.split(',').map((v) => v.trim()).filter(Boolean)
  : [process.env.VIDEO_ID || 'SEU_VIDEO_ID_AQUI'];

module.exports = {
  VIDEOS,
  VIDEO_ID: VIDEOS[0],
  TOTAL_VIEWS: parseInt(process.env.TOTAL_VIEWS || '10', 10),
  VIEW_DURATION: parseInt(process.env.VIEW_DURATION || '30', 10),
  MIN_VIEW_DURATION: parseInt(process.env.MIN_VIEW_DURATION || '15', 10),
  MAX_VIEW_DURATION: parseInt(process.env.MAX_VIEW_DURATION || '90', 10),
  VIEW_DELAY: parseInt(process.env.VIEW_DELAY || '5000', 10),
  LIVE_DURATION: parseInt(process.env.LIVE_DURATION || '60', 10),
  CONCURRENT_VIEWS: parseInt(process.env.CONCURRENT_VIEWS || '1', 10),
  LIKES: process.env.LIKES !== 'false',
  COMMENTS: process.env.COMMENTS !== 'false',
  COMMENT_TEXTS: (process.env.COMMENT_TEXTS || 'Que vídeo incrível! 🔥,Muito bem feito! 👍,Amei! 🔥🔥🔥,Excelente conteúdo!').split(',').map((t) => t.trim()).filter(Boolean),
  REPORT: process.env.REPORT !== 'false',
  HEADLESS: process.env.HEADLESS !== 'false',
};
