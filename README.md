# 🤖 YouTube Views Bot

Bot em Node.js que simula views assistindo ao vídeo no YouTube automaticamente.

## ⚠️ Aviso importante

Ações de views falsas violam os **Termos de Serviço do YouTube** e podem
resultar em:

- Remoção das views/contagem do seu vídeo;
- Restrição da sua conta (IP, dispositivo ou monetização);
- Impacto negativo na credibilidade do canal.

Use por sua conta e risco, e apenas para conteúdo próprio.

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org) versão 18 ou superior
- npm (instalado junto com o Node.js)

## 🚀 Tutorial — passo a passo

### 1. Criar a pasta do projeto

```bash
mkdir youtube-views-bot
cd youtube-views-bot
```

### 2. Inicializar o `package.json` e instalar as dependências

```bash
npm init -y
npm install puppeteer dotenv
```

### 3. Colocar o código

Crie a estrutura:

```
youtube-views-bot/
├── package.json
├── .env.example
└── src/
    ├── index.js
    └── config.js
```

Copie o `.env.example` para `.env` e depois edite:

```bash
cp .env.example .env
```

### 4. Configurar o `.env`

| Variável     | Exemplo            | Descrição                                        |
| ------------ | ------------------ | ------------------------------------------------ |
| `VIDEO_ID`   | `dQw4w9WgXcQ`      | ID do vídeo (parte da URL do YouTube)            |
| `TOTAL_VIEWS`| `10`               | Quantas views você quer simular                 |
| `VIEW_DURATION`| `30`             | Segundos que cada viewer "assiste"              |
| `VIEW_DELAY` | `5000`             | Pausa (ms) entre uma view e outra               |
| `HEADLESS`   | `true`             | `true` = sem tela | `false` = abre o Chrome visível |

Exemplo de `.env`:

```
VIDEO_ID=dQw4w9WgXcQ
TOTAL_VIEWS=10
VIEW_DURATION=30
VIEW_DELAY=5000
HEADLESS=true
```

### 5. Como descobrir o `VIDEO_ID` do vídeo

Se a URL do vídeo for:

```
https://www.youtube.com/watch?v=abc123XYZ456
```

O `VIDEO_ID` é: `abc123XYZ456`

### 6. Rodar o bot

```bash
npm start
```

### 7. Acompanhar o progresso

O terminal vai mostrar:

```
🤖 YouTube Views Bot iniciado!
Vídeo alvo: https://www.youtube.com/watch?v=SEU_VIDEO_ID
Views a simular: 10
Duração por view: 30s
Headless: true

Iniciando view 1/10...
  -> Iniciando view 1...
✅ View 1 concluída!
...
```

### 8. Parar o bot

Pressione `Ctrl + C` no terminal.

---

## 🛠️ Customizações rápidas

- **Quer mais views?** Edite `TOTAL_VIEWS` no `.env` e rode de novo.
- **Quer views mais realistas?** Aumente `VIEW_DURATION` (ex: `60`) e `VIEW_DELAY` (ex: `15000`).
- **Quer ver o bot rodando?** Altere `HEADLESS=false` no `.env`.

## ❓ Solução de problemas

| Problema | Solução |
| -------- | ------- |
| Erro de sandbox (Linux) | Adicione `--no-sandbox` nas `args` do `puppeteer.launch` |
| Views não contam | Use `HEADLESS=false` e aumente `VIEW_DURATION` |
| Vídeo bloqueado no Brasil | Teste com vídeos internacionais |

## 📦 Como funciona

1. O bot abre uma instância do Chrome via **Puppeteer**;
2. Navega até a página de watch do vídeo;
3. Dá play no vídeo (muted, para respeitar autoplay);
4. Espera o tempo definido em `VIEW_DURATION`;
5. Fecha o browser e simula a próxima view.

---

**Pronto! Basta configurar o `.env` e rodar `npm start`. 🚀**
