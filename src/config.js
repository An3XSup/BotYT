require('dotenv').config();

module.exports = {
  // ID do vídeo no YouTube (ex: "dQw4w9WgXcQ")
  VIDEO_ID: process.env.VIDEO_ID || 'SEU_VIDEO_ID_AQUI',

  // Quantas views simuladas você quer
  TOTAL_VIEWS: parseInt(process.env.TOTAL_VIEWS || '10', 10),

  // Quantos segundos cada viewer "assiste" o vídeo
  VIEW_DURATION: parseInt(process.env.VIEW_DURATION || '30', 10),

  // Tempo (em ms) de espera entre uma view e outra
  VIEW_DELAY: parseInt(process.env.VIEW_DELAY || '5000', 10),

  // Duração para lives (segundos)
  LIVE_DURATION: parseInt(process.env.LIVE_DURATION || '60', 10),

  // Número de viewers simultâneos
  CONCURRENT_VIEWS: parseInt(process.env.CONCURRENT_VIEWS || '1', 10),

  // Curtir o vídeo junto com a view (true/false)
  LIKES: process.env.LIKES !== 'false',

  // Comentar junto com a view (true/false)
  COMMENTS: process.env.COMMENTS !== 'false',

  // Lista de textos de comentário (separados por vírgula)
  COMMENT_TEXTS: (process.env.COMMENT_TEXTS || 'Que vídeo incrível! 🔥,Muito bem feito! 👍,Amei! 🔥🔥🔥,Excelente conteúdo!').split(',').map((t) => t.trim()).filter(Boolean),

  // Gerar relatório antes/depois (true/false)
  REPORT: process.env.REPORT !== 'false',

  // Rodar sem interface gráfica (true) ou com o Chrome aberto (false)
  HEADLESS: process.env.HEADLESS !== 'false',
};
