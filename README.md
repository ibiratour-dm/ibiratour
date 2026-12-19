# Site Ibirá Tour Viagens — pacote de produção (GitHub Pages)

Site estático (HTML, CSS e JavaScript puros), sem etapa de build e sem dependências para instalar.

## Estrutura
```
index.html              página principal (home + página "Ibirá Termas Day")
404.html                redireciona para a página inicial
.nojekyll               evita o processamento Jekyll do GitHub Pages
robots.txt
assets/
  css/style.css         estilos, responsividade, animações e transições
  js/main.js            navegação entre páginas, formulários, menu e animações
  img/                  logotipos, fotos, favicon e ícone para celulares
```

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub e envie **o conteúdo desta pasta** para a raiz (o `index.html` deve ficar na raiz).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Aguarde alguns minutos. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Todos os caminhos são relativos (`assets/...`), então o site funciona tanto em `usuario.github.io/repositorio/` quanto em domínio próprio.

## Páginas
- Home: `index.html`
- Ibirá Termas Day: `index.html#ibira-termas-day`

## Observações
- Fontes: carregadas do Google Fonts (Bricolage Grotesque e Figtree), com fontes de reserva do sistema caso fiquem indisponíveis.
- Animações: aparecem ao rolar a página, com barra de progresso, destaque do menu e efeitos de passar o mouse. São desativadas para quem usa "reduzir movimento" no aparelho.
- Compartilhamento: depois de definir o endereço final, acrescente no `<head>` uma imagem de capa (`og:image`) com o endereço completo.
- Para trocar fotos, substitua os arquivos em `assets/img/` mantendo os mesmos nomes.
