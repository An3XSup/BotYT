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

  // true = sem interface gráfica | false = abre o Chrome visível
  HEADLESS: process.env.HEADLESS !== 'false',
};
