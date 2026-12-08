# B Course

Site de estudo dos fundamentos do boxe, organizado em 39 capítulos com introduções, vídeos, pontos de atenção e erros técnicos a evitar.

## Executar localmente

É necessário ter Node.js instalado.

```sh
npm start
```

Abra http://127.0.0.1:5187 no navegador. No Windows, o arquivo `Iniciar B Course.cmd` inicia o servidor e abre o site. Também é possível usar:

```sh
node iniciar.mjs
```

## Arquivos

- `dist/`: site estático, estilos e imagens.
- `dist/lessons.js`: capítulos, vídeos, horários e orientações.
- `server.mjs`: servidor local sem dependências externas.
- `CONTENT_SOURCES.md`: fontes e critérios da organização.

O servidor lê `dist` diretamente; não há etapa de build. Os arquivos dessa pasta também podem ser usados em uma hospedagem estática. Os vídeos são incorporados do YouTube e mantêm links para as referências originais.

## Verificações

```sh
node --check dist/app.js
node --check dist/lessons.js
node --test tests/video-source.test.mjs
```

O conteúdo serve para estudo e revisão. A execução técnica e a aplicação com parceiro precisam de orientação de um treinador.
