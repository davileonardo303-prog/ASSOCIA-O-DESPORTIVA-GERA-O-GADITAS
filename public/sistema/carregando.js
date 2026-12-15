// Proteção de carregamento: evita erro se o usuário clicar antes de o
// módulo Firebase terminar de carregar. Cada função real (window.nome = ...)
// substitui o placeholder assim que o módulo executa.
(function () {
  var nomes = ['abrirFicha','apagarProfessor','apagarRegistro','atualizarGrau',
    'carregarDadosBanco','copiarPix','executarDiagnostico','fazerLogout',
    'fecharFicha','finalizarChamada','gerenciarStatus','mudarAba',
    'realizarLogin','reativarAluno','remover','removerCT','salvarAluno',
    'salvarConfiguracaoSite','salvarNovaFoto','salvarNovoEvento','salvarProfessor'];
  nomes.forEach(function (nome) {
    if (typeof window[nome] !== 'function') {
      window[nome] = function (ev) {
        if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
        alert('Carregando o sistema, aguarde um instante e tente de novo.');
        return false;
      };
    }
  });
})();
