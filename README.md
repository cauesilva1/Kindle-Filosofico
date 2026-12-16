# KindleFilosofico

App pessoal de estudo de filosofia. Trilha guiada de obras classicas
em dominio publico, leitura e audio em sessoes de cerca de 30 minutos,
perguntas antes e depois, caderno de ideias, revisao espacada e
compartilhamento de trechos.

Web app (PWA) para iPhone, sem login, sem servidor proprio, custo zero.
Dados salvos no aparelho e funcionamento offline.

Veja `ESPECIFICACAO.txt` para a especificacao fechada de construcao
e `CATALOGO-DE-OBRAS.txt` para as obras que vale ter no inicio.

## Desenvolvimento

```bash
npm install
npm run dev
```

Gerar audios (macOS, voz do sistema — padrao Luciana pt-BR):

```bash
npm run audio
```

Build de producao (gera service worker):

```bash
npm run build
npm run preview
```

## Publicar (pagina estatica gratuita)

```bash
npm i -g vercel
npm run build
vercel --prod
```

Ou GitHub Pages:

```bash
npm run build
npx gh-pages -d dist
```

Audios em `public/audio/` entram no deploy. O aparelho so guarda no cache
o trecho ouvido — nao a trilha inteira de uma vez.

## Dados locais

Prefixo `estudo.v1.*` no `localStorage`. Atualizar o app nao apaga
anotacoes, respostas nem progresso.
