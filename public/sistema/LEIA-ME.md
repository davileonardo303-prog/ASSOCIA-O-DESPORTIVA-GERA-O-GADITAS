# Equipe Gaditas — Site 2027

Sistema web estático (HTML/CSS/JS) integrado ao Firebase/Firestore,
preparado para hospedagem na Cloudflare Pages.

## Estrutura
- Públicas: `index.html`, `sobre.html`, `galeria.html`, `loja.html`, `404.html`
- Acesso: `login.html`, `aluno-login.html`, `cadastro-aluno.html`,
  `cadastro-professor.html`, `recuperar.html`
- Aluno: `aluno-painel.html`
- Equipe/admin: `painel.html`, `aprovar-aluno.html`, `lista-alunos.html`,
  `alunos-inativos.html`, `chamada.html`, `graduacoes.html`,
  `acompanhamento.html`, `gerenciar-professores.html`, `gerenciar-cts.html`,
  `gerenciar-usuarios.html`, `gerenciar-site.html`, `documentos.html`
- Financeiro/loja: `financeiro.html`, `cobranca.html`, `estoque.html`,
  `pedidos.html`, `relatorios.html`
- Utilitários: `banco-dados.html`, `gerenciar-dados.html`,
  `migrar-dados.html`, `diagnostico.html`, `configuracoes.html`

## Bot de dúvidas
`bot-gaditas.js` responde só com dados existentes no site, sem chave de API
no navegador. Para IA generativa, criar backend (ex.: Cloudflare Worker)
com a chave no servidor e endpoint `/api/bot`, mantendo a base local como
fallback.

## Segurança
- Publicar `firestore.rules` no Firebase Console e testar com contas reais.
- `_headers` aplica cabeçalhos de segurança na Cloudflare Pages.
- Nunca publicar arquivos de chave/senha junto do site.
- A configuração web do Firebase fica em `firebase-config.js`; a proteção
  real dos dados são as regras do Firestore + Authentication.

## Pendências de conteúdo oficial
Endereços completos, horários, valores/planos, WhatsApp e PDFs de termos
(maior/menor) não estavam no ZIP e não foram inventados.
