// Navegação das áreas Gaditas 2027: admin, financeiro, aluno e professor
(function () {
  const pagina = location.pathname.split('/').pop();
  const hubs = {
    admin: ['painel.html','aprovar-aluno.html','lista-alunos.html','alunos-inativos.html','chamada.html','graduacoes.html','acompanhamento.html','gerenciar-professores.html','gerenciar-cts.html','gerenciar-usuarios.html','gerenciar-site.html','documentos.html','financeiro.html','estoque.html','relatorios.html','configuracoes.html'],
    financeiro: ['financeiro.html','cobranca.html','estoque.html','pedidos.html','loja.html','relatorios.html','lista-alunos.html'],
    aluno: ['aluno-painel.html','galeria.html','sobre.html','index.html'],
  };
  const rotulos = {'painel.html':'Visão geral','aprovar-aluno.html':'Aprovar alunos','lista-alunos.html':'Alunos','alunos-inativos.html':'Inativos','chamada.html':'Chamada','graduacoes.html':'Graduações','acompanhamento.html':'Acompanhamento','gerenciar-professores.html':'Professores','gerenciar-cts.html':'Unidades','gerenciar-usuarios.html':'Usuários','gerenciar-site.html':'Site','documentos.html':'Documentos','financeiro.html':'Financeiro','cobranca.html':'Cobranças','estoque.html':'Estoque','pedidos.html':'Pedidos','loja.html':'Loja','relatorios.html':'Relatórios','configuracoes.html':'Configurações','aluno-painel.html':'Meu painel','galeria.html':'Galeria','sobre.html':'Sobre','index.html':'Início'};
  let tipo = null;
  if (hubs.financeiro.includes(pagina) && pagina !== 'loja.html') tipo = 'financeiro';
  else if (hubs.admin.includes(pagina)) tipo = 'admin';
  else if (pagina === 'aluno-painel.html') tipo = 'aluno';
  if (!tipo) return;
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Navegação da área ' + tipo);
  nav.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin:16px 0';
  hubs[tipo].forEach(href => {
    const a = document.createElement('a');
    a.href = href; a.textContent = rotulos[href] || href;
    a.style.cssText = 'background:' + (href === pagina ? '#e10600' : '#262626') + ';color:#fff;padding:10px 14px;border-radius:999px;text-decoration:none;font-weight:700';
    if (href === pagina) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
  const main = document.querySelector('main') || document.body;
  main.prepend(nav);
})();
