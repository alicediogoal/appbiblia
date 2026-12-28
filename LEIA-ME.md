# Maná

App de leitura da Bíblia com planos de leitura, estudos e anotações. Ele funciona como app Android (APK, feito com Capacitor) e como app web para iPhone (GitHub Pages).

## Onde está cada coisa

| Caminho | O que é |
| --- | --- |
| `www/index.html` | Estrutura da página |
| `www/css/app.css` | Visual (cores, fontes, espaçamentos) |
| `www/js/app.js` | Telas e funcionamento do app, além de estudos, dicionário e mapas |
| `www/dados/biblia.js` | Texto bíblico (Bíblia Livre) |
| `www/dados/introducoes.js` | Introdução de cada livro |
| `www/sw.js` | Uso offline da versão web. Ao lançar uma versão, mude o número em `V` |
| `icons/` | Ícones do app Android |
| `capacitor.config.json` | Nome e identificador do app Android. Não mude o `appId`, senão quem já tem o app instalado não recebe a atualização |
| `debug.keystore` | Chave que assina o APK de teste. Mantê-la permite que os testadores atualizem sem perder os dados |
| `www/privacidade.html`, `www/termos.html`, `www/creditos.html` | Política de Privacidade, Termos de Uso e Créditos (abrem em Ajustes e na web) |
| `www/fontes/` | Fontes do app, com as licenças |
| `CHANGELOG.md` | O que mudou em cada versão |
| `LICENSE` | Direitos do Maná e licenças de terceiros |
| `docs/PUBLICACAO.md` | Respostas de privacidade para as lojas e o que falta para publicar |

## Como gerar o app

- **Android:** a cada mudança enviada para a branch `main`, o robô "Gerar APK" monta o app. Em **Actions**, abra a execução mais recente e baixe **Mana-APK** em *Artifacts*.
- **iPhone (web):** o robô "Publicar versão web" atualiza o site sozinho, também a cada mudança na `main`.
- **No computador:** abra `www/index.html` no navegador. Se preferir, rode `npx serve www` e acesse o endereço que aparecer.

### Trocar o Maná antigo pelo novo no Android

Necessário uma vez só, para quem instalou um APK anterior ao `app.mana.leitura3`. Não desinstale o antigo antes do fim.

1. Instale o APK novo. Ficam dois ícones do Maná no celular.
2. No Maná antigo, em **Ajustes → Backup**, toque em **Copiar backup**.
3. No Maná novo, em **Ajustes → Backup**, cole o texto e toque duas vezes em **Substituir tudo**.
4. Confira anotações, marcações e plano no novo. Só então desinstale o antigo.

Não troque o `appId` nem o `debug.keystore` depois disso: qualquer uma das mudanças impede os testadores de atualizar.

## Texto bíblico

O texto é a **Bíblia Livre** (2018), de Diego Santos, Mario Sérgio e Marco Teles, uma atualização da tradução de João Ferreira de Almeida (1819). A licença é a [Creative Commons Atribuição 3.0 Brasil](https://creativecommons.org/licenses/by/3.0/br/), e a fonte é https://ebible.org/porbr2018/.

O app fez três ajustes no texto:
- Marcos 5:18 e 5:19 vinham juntos no texto-fonte e foram separados.
- Atos 28:29 recebeu uma nota, porque o versículo não existe no texto-base dessa tradução.
- As marcas de edição do arquivo original foram removidas.

## Play Store

Antes de publicar, leia `docs/PUBLICACAO.md`.

Para publicar na Play Store, será preciso gerar uma versão assinada (`.aab`) com uma chave de produção. Essa chave deve ficar guardada nos segredos do GitHub, nunca dentro do repositório.
