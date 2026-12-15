# Publicação nas lojas: privacidade e cuidados legais

Este guia reúne as respostas que o Maná deve dar nos formulários da Google Play e da App Store, e o que ainda precisa ser feito por quem publica. Ele vale para a versão 1.11.0 em diante.

## Como o Maná trata dados (base para todas as respostas)

- Não há cadastro, conta, servidor próprio, anúncios nem ferramentas de estatística.
- Tudo o que a pessoa faz (planos, anotações, marcações, orações, preferências) fica só no aparelho, no `localStorage` (chave `mana`).
- O app não faz nenhum pedido de rede a terceiros. As fontes ficam em `www/fontes/` desde a 1.11.0.
- A única permissão do Android é `POST_NOTIFICATIONS`, para o lembrete diário, que é criado no próprio aparelho.
- Compartilhar e backup só entregam texto ao app que a pessoa escolhe.

Se algo disso mudar (por exemplo, sincronização na nuvem, login, anúncios, pagamento ou estatísticas), atualize `www/privacidade.html`, este guia e os formulários das lojas **antes** de publicar a versão.

## Endereços públicos

Depois que a branch `main` for atualizada, o robô do GitHub Pages publica:

- Política de Privacidade: `https://alicediogoal.github.io/appbiblia/privacidade.html`
- Termos de Uso: `https://alicediogoal.github.io/appbiblia/termos.html`
- Créditos e licenças: `https://alicediogoal.github.io/appbiblia/creditos.html`

Use o primeiro endereço no campo "Política de privacidade" das duas lojas.

## Google Play Console

**Segurança dos dados (Data safety)**

| Pergunta | Resposta |
| --- | --- |
| O app coleta ou compartilha algum dos tipos de dados do usuário exigidos? | **Não** |
| (Por isso as perguntas sobre criptografia e exclusão de dados não se aplicam.) | |

O Google considera que dados processados só no aparelho, sem sair dele, não são "coletados".

**Outras declarações do Conteúdo do app**

| Item | Resposta |
| --- | --- |
| Política de privacidade | endereço acima |
| Anúncios | O app **não** contém anúncios |
| Acesso ao app | Todos os recursos estão disponíveis sem login |
| Classificação do conteúdo (IARC) | Responder ao questionário com sinceridade. Não há violência, sexo, linguagem imprópria, jogos de azar nem interação entre usuários |
| Público-alvo | Recomendado: **13 anos ou mais**. Marcar faixas abaixo de 13 coloca o app nas regras do programa "Famílias", com exigências extras de revisão |
| App de notícias / governo / saúde / finanças | Não |

**Conta pessoal:** o Google mostra na página da loja o nome de desenvolvedor e o e-mail de contato. Quando o app tiver compras, o Google também pode exigir e mostrar um endereço. Use um e-mail criado só para o Maná.

## App Store (Apple), quando for publicar no iPhone

| Item | Resposta |
| --- | --- |
| App Privacy ("Etiquetas de privacidade") | **Data Not Collected** (nenhum dado coletado) |
| Privacy Policy URL | endereço acima |
| Exclusão de conta | não se aplica, porque não há conta |
| Faixa etária | responder ao questionário; deve resultar em 4+ |

## Proteções que já estão no app

- Sem chamadas a servidores de terceiros (fontes embutidas, licença OFL incluída).
- Política de Privacidade, Termos de Uso e Créditos dentro do app (Ajustes → Sobre) e na web.
- Crédito da Bíblia Livre (exigido pela licença CC BY 3.0 BR) em Ajustes, nos créditos, no texto compartilhado e na imagem do versículo.
- Botão "Apagar meus dados" em Ajustes (direito de eliminação da LGPD).
- `LICENSE` deixando claro que o código e os conteúdos próprios do Maná não são de uso livre, mesmo com o repositório visível.
- `.gitignore` impede que a chave de produção, senhas e arquivos de configuração de serviços sejam enviados ao GitHub por engano.
- O app Android não permite inspecionar o conteúdo pelo computador (`webContentsDebuggingEnabled: false`) nem carregar conteúdo inseguro (`allowMixedContent: false`).

## O que depende de quem publica

1. **E-mail de contato.** As páginas de privacidade e termos têm o marcador `[E-MAIL DE CONTATO]`, que precisa ser trocado antes de publicar.
2. **Origem dos conteúdos.** Estudos, introduções, dicionário, mapas e logotipo precisam ser criação própria (ou ter licença). Qualquer trecho copiado de livros, sites ou outros apps deve ser reescrito ou removido.
3. **Texto antigo no histórico.** Versões anteriores à 1.10.0 usavam um texto próximo de traduções da SBB. Ele continua no histórico deste repositório público. Deixar o repositório privado esconde esse histórico (o site gratuito do iPhone pelo GitHub Pages passa a exigir plano pago do GitHub).
4. **Nome "Maná".** Antes de investir em divulgação, pesquisar a marca no INPI (busca.inpi.gov.br) e nas lojas, e considerar registrar.
5. **Chave de produção.** Criar a chave de assinatura da Play Store, guardar uma cópia fora do computador e colocá-la só nos segredos do GitHub. Perder essa chave impede atualizar o app.
6. **Código de testador.** A chave que gera os códigos (`ESEC` em `www/js/app.js`) está visível no repositório. Serve para a fase de testes, mas a cobrança de assinatura precisa ser validada pela loja e por um servidor, não por essa chave.
7. **Revisão jurídica.** Estes textos seguem a LGPD e as regras das lojas, mas não substituem a revisão de um advogado, que é recomendada antes de começar a cobrar.
