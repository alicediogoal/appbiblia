# Versões

## Android (junto com a 1.12.1)
- Todo APK passa a ser assinado com a mesma chave, então as próximas versões instalam por cima da anterior. Antes, cada APK saía com uma chave aleatória e o celular recusava com "conflito com um pacote já existente". O robô agora confere a assinatura e falha se ela estiver errada.
- O app Android tem um identificador novo (`app.mana.leitura3`). Ele instala **ao lado** do Maná antigo, sem apagar nada. A troca é feita uma vez só: veja "Trocar o Maná antigo pelo novo no Android" no `LEIA-ME.md`.

## 1.12.1
- Backup em arquivo: **Salvar arquivo** e restaurar escolhendo o arquivo. Copiar e colar o texto continua funcionando.
- Backup cortado no caminho não é mais recusado: **Juntar** recupera os itens que vieram inteiros e avisa o que veio. **Substituir tudo** não aceita backup cortado, para não apagar dados.

## 1.12.0
- Visual novo: **Amanhecer** de dia (6h às 18h) e **Noite estrelada** à noite. A troca é automática e pode ser fixada em Ajustes → Aparência.
- Planos de leitura com o tema **Oliveira**: cada dia lido vira uma folha. A lista abre perto do dia atual, com um botão para ver os dias anteriores.
- Ícones no menu de baixo e imagem do versículo com os novos fundos.
- Nada muda nos dados guardados: progresso, anotações e marcações continuam iguais.

## 1.11.0
- Política de Privacidade, Termos de Uso e Créditos e licenças, dentro do app (Ajustes → Sobre) e na versão web.
- As fontes passam a vir dentro do app: nenhum pedido é feito a servidores de terceiros e o visual não muda sem internet.
- Texto e imagem de versículo compartilhados levam o crédito da Bíblia Livre, como pede a licença.
- App Android sem depuração pelo computador e sem conteúdo inseguro.
- `LICENSE`, `.gitignore` de segurança e guia de publicação em `docs/PUBLICACAO.md`.

## 1.10.0
- Texto bíblico trocado pela Bíblia Livre (Almeida 1819 atualizada, licença CC BY 3.0 BR). O crédito aparece em Ajustes.
- Marcações de trecho feitas no texto anterior passam a marcar o versículo inteiro, porque as posições das letras mudaram. Nenhuma marcação é apagada e as notas são mantidas.
- Versículos salvos passam a mostrar o texto novo.
- Código reorganizado: saiu do `mana-android.zip` e foi separado em arquivos (`www/css`, `www/js`, `www/dados`).
- Os robôs do GitHub geram o APK e o site direto do repositório, sem zip.

## 1.9.3
- Última versão distribuída dentro de `mana-android.zip`.
