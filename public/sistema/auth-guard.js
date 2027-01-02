// Proteção das páginas administrativas/aluno — Equipe Gaditas 2027
// Exige login Firebase + registro em administradores/professores (ou alunos na área do aluno).
// A segurança real continua nas regras do Firestore (firestore.rules); isto evita
// abrir painel sem login e depender só do localStorage.
import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js';
import { sessaoAdministradorAtiva } from './admin-auth.js';

let pagina = location.pathname.split('/').pop() || 'index.html';
if (!pagina.includes('.')) pagina += '.html';
const paginasAluno = ['aluno-painel.html'];
const paginasEquipe = ['painel.html','aprovar-aluno.html','lista-alunos.html','alunos-inativos.html',
  'chamada.html','graduacoes.html','financeiro.html','estoque.html','relatorios.html','documentos.html',
  'gerenciar-cts.html','gerenciar-professores.html','gerenciar-usuarios.html','gerenciar-dados.html',
  'diagnostico.html','configuracoes.html','cadastro-professor.html','acompanhamento.html',
  'gerenciar-site.html','cobranca.html','pedidos.html','banco-dados.html','migrar-dados.html'];

if ((paginasAluno.includes(pagina) || paginasEquipe.includes(pagina)) && !sessaoAdministradorAtiva()) {
  document.documentElement.style.visibility = 'hidden';
  onAuthStateChanged(auth, async (user) => {
    try {
      if (!user) throw new Error('sem-login');
      const colecoes = paginasAluno.includes(pagina)
        ? ['alunos', 'administradores', 'professores']
        : ['administradores', 'professores'];
      let autorizado = false;
      for (const c of colecoes) {
        const snap = await getDoc(doc(db, c, user.uid));
        if (snap.exists()) { autorizado = true; break; }
      }
      if (!autorizado) throw new Error('sem-permissao');
      document.documentElement.style.visibility = '';
    } catch (e) {
      location.replace(paginasAluno.includes(pagina) ? 'aluno-login.html' : 'login.html');
    }
  });
}

// Sair de verdade: qualquer link/botão para login.html encerra a sessão admin.
import { encerrarSessaoAdministrador } from './admin-auth.js';
document.addEventListener('click', (e) => {
  const alvo = e.target.closest('a,button');
  if (!alvo) return;
  const href = alvo.getAttribute && (alvo.getAttribute('href') || '');
  if (alvo.id === 'btn-sair' || /login\.html/.test(href)) encerrarSessaoAdministrador();
}, true);
