// componentes.js - Central de Componentes da Equipe Gaditas

class SidebarGaditas extends HTMLElement {
  connectedCallback() {
    const path = window.location.pathname;
    const paginaAtual = path.split('/').pop() || 'painel.html';

    // Recupera o nível de acesso do localStorage (definido no login)
    const ctLogado = localStorage.getItem("ct_professor") || "UNIDADE";
    const isAdmin = ctLogado === "GERAL";

    this.innerHTML = `
      <div class="sidebar">  
        <div class="sidebar-logo">EQUIPE <span>GADITAS</span></div>  
        
        <div class="menu-label">Principal</div>
        <nav class="menu">  
          <a href="painel.html" class="${paginaAtual === 'painel.html' ? 'ativa' : ''}">
            <i class="ph ph-squares-four"></i> <span>Visão Geral</span>
          </a>  
          <a href="aprovar-aluno.html" class="${paginaAtual === 'aprovar-aluno.html' ? 'ativa' : ''}">
            <i class="ph ph-user-plus"></i> <span>Aprovar Alunos</span>
          </a>  
          <a href="lista-alunos.html" class="${paginaAtual === 'lista-alunos.html' ? 'ativa' : ''}">
            <i class="ph ph-users"></i> <span>Lista de Alunos</span>
          </a>  
        </nav>

        <div class="menu-label">Gestão</div>
        <nav class="menu">
          <a href="financeiro.html" class="${paginaAtual === 'financeiro.html' ? 'ativa' : ''}">
            <i class="ph ph-currency-dollar"></i> <span>Financeiro</span>
          </a>  
          <a href="relatorios.html" class="${paginaAtual === 'relatorios.html' ? 'ativa' : ''}">
            <i class="ph ph-chart-bar"></i> <span>Relatórios</span>
          </a>  
          <a href="estoque.html" class="${paginaAtual === 'estoque.html' ? 'ativa' : ''}">
            <i class="ph ph-package"></i> <span>Estoque</span>
          </a>  
        </nav>

        <div class="menu-label">Operacional</div>
        <nav class="menu">
          <a href="graduacoes.html" class="${paginaAtual === 'graduacoes.html' ? 'ativa' : ''}">
            <i class="ph ph-medal"></i> <span>Graduações</span>
          </a>  
          <a href="chamada.html" class="${paginaAtual === 'chamada.html' ? 'ativa' : ''}">
            <i class="ph ph-check-square-offset"></i> <span>Chamada Digital</span>
          </a>  
          <a href="documentos.html" class="${paginaAtual === 'documentos.html' ? 'ativa' : ''}">
            <i class="ph ph-folder"></i> <span>Pasta Digital</span>
          </a>  
        </nav>

        ${isAdmin ? `
          <div class="menu-label">Administração</div>
          <nav class="menu">
            <a href="gerenciar-cts.html" class="${paginaAtual === 'gerenciar-cts.html' ? 'ativa' : ''}">
              <i class="ph ph-buildings"></i> <span>Gerenciar Unidades</span>
            </a>
            <a href="gerenciar-usuarios.html" class="${paginaAtual === 'gerenciar-usuarios.html' ? 'ativa' : ''}">
              <i class="ph ph-user-gear"></i> <span>Gerenciar Equipe</span>
            </a>
          </nav>
        ` : ''}

        <div class="menu-bottom">
          <nav class="menu">
            <a href="configuracoes.html" class="${paginaAtual === 'configuracoes.html' ? 'ativa' : ''}">
              <i class="ph ph-gear"></i> <span>Configurações</span>
            </a>
            <a href="#" id="btn-sair">
              <i class="ph ph-sign-out"></i> <span>Sair do Sistema</span>
            </a>
          </nav>
        </div>  
      </div>
    `;

    // Lógica de Logout
    const btnSair = this.querySelector('#btn-sair');
    if (btnSair) {
      btnSair.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.clear();
        window.location.href = "login.html";
      });
    }
  }
}

// Registrando o componente
if (!customElements.get('sidebar-gaditas')) {
    customElements.define('sidebar-gaditas', SidebarGaditas);
}