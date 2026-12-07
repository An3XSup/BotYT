# 🤖 YouTube Views Bot

Bot em **Node.js** que simula views, curtidas e comentários no YouTube usando o **Puppeteer** (automação de navegador).

---

## ⚠️ Aviso importante

Este projeto **não é oficial** e as ações de views/curtidas/comentários falsos **violam os Termos de Serviço do YouTube**. O uso pode resultar em:

- Remoção das ações realizadas;
- Restrição da sua conta;
- Problemas com a monetização do canal.

**Use por sua conta e risco.** Este código é apenas para fins educacionais.

---

# 📘 Tutorial completo para iniciantes

Siga todos os passos abaixo para colocar o bot funcionando.

---

## Passo 1 — Instalar o Node.js

O bot precisa do **Node.js** (versão 18 ou superior).

1. Acesse: [https://nodejs.org](https://nodejs.org)
2. Baixe a versão **LTS** (Long Term Support)
3. Instale normalmente (deixe tudo padrão)

**Como verificar se instalou:**

Abra o terminal (Prompt de Comando / PowerShell / Terminal) e digite:

```bash
node -v
```

Se aparecer algo como `v20.x.x`, está pronto. ✅

---

## Passo 2 — Baixar o projeto

Faça o download deste repositório. Você pode usar o bot **directamente pelo GitHub** ou baixar o código.

### Opção A — Via Git (recomendado)

Abra o terminal na pasta desejada e rode:

```bash
git clone https://github.com/An3XSup/BotYT.git
```

Depois entre na pasta:

```bash
cd BotYT
```

### Opção B — Baixando o ZIP

1. Clique em **Code** → **Download ZIP** no GitHub
2. Extraia o arquivo
3. Entre na pasta extraída

---

## Passo 3 — Abrir o terminal na pasta do projeto

No terminal, navegue até a pasta do projeto:

```bash
cd BotYT
```

---

## Passo 4 — Instalar as dependências

No terminal, dentro da pasta do projeto, rode:

```bash
npm install
```

Isso vai baixar o **Puppeteer** e o **dotenv**. Pode demorar alguns minutos. ⏳

---

## Passo 5 — Criar o arquivo `.env`

O bot usa um arquivo `.env` para saber **quanto e como** simular.

1. No terminal, rode:

```bash
copy .env.example .env
```

(Se estiver no Linux/Mac, use: `cp .env.example .env`)

2. Agora abra o arquivo `.env` com algum editor de texto (Bloco de Notas, VS Code, etc.)

3. Ele vai ter estas linhas:

```env
VIDEOS=SEU_VIDEO_ID_AQUI
TOTAL_VIEWS=10
VIEW_DURATION=30
VIEW_DELAY=5000
LIVE_DURATION=60
CONCURRENT_VIEWS=1
LIKES=true
COMMENTS=true
COMMENT_TEXTS=Que vídeo incrível! 🔥,Muito bem feito! 👍,Amei! 🔥🔥🔥,Excelente conteúdo!
REPORT=true
HEADLESS=true
```

4. Ajuste para os seus desejado:

| Variável       | O que faz                                      | Exemplo                          | Recomendado para iniciante |
| -------------- | ---------------------------------------------- | -------------------------------- | -------------------------- |
| `VIDEOS`       | Lista de vídeos/lives (separados por vírgula) | `SEU_VIDEO_ID_AQUI`            | **Coloque o ID do seu vídeo** |
| `TOTAL_VIEWS`  | Quantas views simular                         | `10`                             | Comece com `5` ou `10`     |
| `VIEW_DURATION`| Segundos que o "viewer" assiste               | `30`                             | `15` a `60`                |
| `VIEW_DELAY`   | Pausa entre views (em ms)                     | `5000`                           | `3000` a `10000`           |
| `LIVE_DURATION`| Duração para lives (segundos)               | `60`                             | `30` a `90`                |
| `CONCURRENT_VIEWS` | Quantos viewers rodar ao mesmo tempo | `1`                             | `5` a `50`                 |
| `LIKES`        | Curtir junto com a view?                    | `true`                           | `true`                     |
| `COMMENTS`     | Comentar junto com a view?                  | `true`                           | `true`                     |
| `COMMENT_TEXTS`| Textos de comentário (separados por vírgula) | `Que vídeo incrível! 🔥,...`     | Deixe o padrão ou crie o seu |
| `REPORT`       | Gerar relatório antes/depois?            | `true`                           | `true`                     |
| `HEADLESS`     | `true` = sem tela \| `false` = abre o Chrome | `true`                           | `true`                     |

Exemplo de arquivo pronto para uso:

```env
VIDEOS=SEU_VIDEO_ID_AQUI
TOTAL_VIEWS=10
VIEW_DURATION=30
VIEW_DELAY=5000
LIVE_DURATION=60
CONCURRENT_VIEWS=1
LIKES=true
COMMENTS=true
COMMENT_TEXTS=Que vídeo incrível! 🔥,Muito bem feito! 👍,Amei! 🔥🔥🔥,Excelente conteúdo!
REPORT=true
HEADLESS=true
```

---

## Passo 6 — Descobrir o ID do vídeo

O bot precisa do **ID** do vídeo.

Se a URL do seu vídeo for:

```
https://www.youtube.com/watch?v=abc123XYZ456
```

Então o ID é: **`abc123XYZ456`**

Passo a passo:

1. Abra o YouTube e vá até o vídeo desejado
2. Olhe a URL no navegador
3. Copie a parte que vem depois de `v=` (a chave `v=`)
4. Cole no arquivo `.env` na linha `VIDEO_ID=`

---

## Passo 7 — Rodar o bot

No terminal, dentro da pasta do projeto, rode:

```bash
npm start
```

Pronto! O bot vai:

1. Abrir o Chrome (via Puppeteer);
2. Acessar o vídeo no YouTube;
3. Dar play no vídeo;
4. Esperar o tempo de `VIEW_DURATION`;
5. Curtir (se `LIKES=true`);
6. Comentar (se `COMMENTS=true`);
7. Fechar e simular a próxima view.

---

## Passo 8 — Verificar o resultado

No terminal você verá logs como:

```
🤖 YouTube Views Bot iniciado!
Vídeo alvo: https://www.youtube.com/watch?v=SEU_VIDEO_ID
Views a simular: 10
Duração por view: 30s
Curtidas: sim
Comentários: sim
Headless: true

Iniciando view 1/10...

  -> Iniciando view...

👍 Like enviado!
💬 Comentário enviado: "Que vídeo incrível! 🔥"
✅ View 1 concluída!
...
```

Quando terminar, aparecerá o relatório e a mensagem final:

```
📊 RELATÓRIO:

📌 ANTES do bot:
  Views: 1.234
  Curtidas: 56
  Comentários: 12

📈 DEPOIS do bot:
  Views: 1.245
  Curtidas: 65
  Comentários: 15

💹 GANHOS:
  Views: +11
  Curtidas: +9
  Comentários: +3

🤖 AÇÕES REALIZADAS PELO BOT:
  Views simuladas: 10
  Likes enviados: 10
  Comentários enviados: 10

🎉 Bot finalizado!
```

---

## 🛠️ Solução de problemas

| Problema | Solução |
| -------- | ------- |
| Erro: `npm` não é reconhecido | Instale o Node.js |
| Erro de permissão no Linux/Mac | O código já usa `--no-sandbox`, mas pode precisar disso também |
| Views não contam | Altere `HEADLESS=false` no `.env` e rode novamente |
| Vídeo bloqueado no Brasil | Teste com vídeos internacionais |
| Bot não anda rápido | Diminua `VIEW_DELAY` |
| Relatório não mostra números | Verifique se o `REPORT=true` e se o YouTube carregou as estatísticas corretamente |

---

## 🧠 Como o bot funciona

1. O bot abre uma instância do Chrome via **Puppeteer**;
2. Para cada vídeo da lista `VIDEOS`, navega até a página de watch do vídeo;
3. Dá play no vídeo (muted para respeitar autoplay);
4. Detecta se o vídeo é uma live (via `liveStreamingId`) e espera o tempo definido (`LIVE_DURATION` para lives ou `VIEW_DURATION` para vídeos);
5. Clica no botão de curtida (se habilitado);
6. Publica um comentário (se habilitado);
7. Fecha o browser e simula a próxima view;

Se `CONCURRENT_VIEWS` for maior que 1, o bot executa várias views em **paralelo**.

Se o relatório estiver habilitado (`REPORT=true`), o bot ainda:

8. Captura as estatísticas do vídeo (**antes**);
9. Executa as ações;
10. Captura as estatísticas do vídeo (**depois**);
11. Mostra o **relatório** com os ganhos.

---

## 🎯 Modos de uso

- **Vídeo único:** `VIDEOS=SEU_VIDEO_ID_AQUI`
- **Live:** `VIDEOS=SEU_VIDEO_ID_DA_LIVE` + `LIVE_DURATION=60`
- **Múltiplos vídeos/lives:** `VIDEOS=id1,id2,id3`

O bot vai simular `TOTAL_VIEWS` para **cada vídeo** da lista.

---

## 📦 Estrutura do projeto

```
BotYT/
├── package.json
├── .env.example
├── .gitignore
└── src/
    ├── index.js
    └── config.js
```

---

**Pronto! Siga o Passo a Passo e o bot vai funcionar. 🚀**
