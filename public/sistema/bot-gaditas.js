// Bot de dúvidas Equipe Gaditas 2027
// Responde SOMENTE com dados existentes no site. Sem chave de API no cliente.
// Para IA generativa depois: criar backend (ex.: Cloudflare Worker) com a chave
// no servidor e trocar responderLocal() por fetch('/api/bot') mantendo esta base
// como contexto/fallback. Nunca colocar chave de IA neste arquivo.
(function () {
  const INSTAGRAM = 'https://www.instagram.com/gaditas_fight';
  const base = [
    { k: ['modalidade','muay','mma','luta livre','treino','aula','esporte'],
      r: 'A Equipe Gaditas trabalha com Muay Thai, Luta Livre e MMA, para iniciantes e atletas de competição.' },
    { k: ['onde','unidade','endereço','endereco','local','campo grande','bangu','seropédica','seropedica','fica'],
      r: 'As unidades citadas no site são Campo Grande, Bangu e Seropédica (RJ). O endereço exato e o horário de cada unidade ainda não estão publicados no site — confirme pelo Instagram @gaditas_fight antes de ir.' },
    { k: ['horário','horario','hora','quando','dia'],
      r: 'Os horários das aulas ainda não estão publicados no site. Para não te passar informação errada, confirme o horário da sua unidade pelo Instagram @gaditas_fight.' },
    { k: ['preço','preco','mensalidade','valor','custa','pagamento','plano'],
      r: 'Valores e planos ainda não estão publicados no site. Chame a equipe pelo Instagram @gaditas_fight para receber a tabela atual da sua unidade.' },
    { k: ['matrícula','matricula','inscrição','inscricao','cadastro','entrar','começar','comecar','inscrever'],
      r: 'Para começar: fale com a equipe pelo Instagram @gaditas_fight para confirmar unidade e horário. Depois, o cadastro de aluno é feito na página "Cadastro de Aluno" do site e passa por aprovação da equipe.' },
    { k: ['mestre','professor','daniel','liderança','lideranca','quem'],
      r: 'A Equipe Gaditas é liderada pelo Mestre Daniel, com instrutores qualificados nas unidades.' },
    { k: ['graduação','graduacao','faixa','pra jied','prajied','nível','nivel','evolução','evolucao'],
      r: 'A evolução dos atletas é acompanhada pela equipe e registrada no sistema de graduações. As cerimônias de troca de cores aparecem na Galeria do site. Critérios e datas de graduação são informados pelo professor da sua unidade.' },
    { k: ['iniciante','nunca','primeira','idade','criança','crianca','menor'],
      r: 'A equipe recebe praticantes de todos os níveis, de iniciantes a profissionais de competição. Para menores de idade, a matrícula precisa da autorização do responsável — confirme os documentos com a equipe pelo Instagram @gaditas_fight.' },
    { k: ['aluno','área do aluno','area do aluno','painel','login','senha'],
      r: 'Aluno cadastrado entra pela "Área do Aluno" no menu do site. Professor usa o "Painel Professor". Se esqueceu a senha, peça a redefinição à equipe.' },
    { k: ['instagram','contato','telefone','whatsapp','falar','rede social'],
      r: 'O contato publicado no site é o Instagram @gaditas_fight. Ainda não há WhatsApp/telefone publicado no site.' },
    { k: ['galeria','foto','evento','campeonato'],
      r: 'Fotos de treinos, graduações e campeonatos estão na página Galeria do site.' },
    { k: ['sobre','história','historia','equipe','gaditas'],
      r: 'A Equipe Gaditas é um centro de treino de artes marciais no Rio de Janeiro focado em disciplina, respeito e excelência técnica no Muay Thai, Luta Livre e MMA — formando atletas e transformando vidas.' },
    { k: ['oi','olá','ola','bom dia','boa tarde','boa noite'],
      r: 'Olá! Sou o assistente da Equipe Gaditas. Posso ajudar com modalidades, unidades, matrícula, graduação e contato. O que você quer saber?' },
  ];
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function responderLocal(pergunta) {
    const p = ' ' + norm(pergunta) + ' ';
    let melhor = null, pontos = 0;
    for (const item of base) {
      let n = 0;
      for (const k of item.k) if (p.includes(norm(k))) n++;
      if (n > pontos) { pontos = n; melhor = item; }
    }
    if (melhor) return melhor.r;
    return 'Ainda não tenho essa informação no site, e não vou inventar. Fale com a equipe pelo Instagram @gaditas_fight que eles te respondem certinho. Posso ajudar com: modalidades, unidades, matrícula, graduação ou contato.';
  }
  // Ponto de integração futura com IA via backend (sem chave no navegador):
  // async function responderIA(q){ const r = await fetch('/api/bot',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pergunta:q})}); if(!r.ok) throw 0; return (await r.json()).resposta; }

  const btn = document.createElement('button');
  btn.id = 'gaditas-bot-btn'; btn.type = 'button';
  btn.innerHTML = '<span class="gad-dot" aria-hidden="true"></span><span class="gad-btn-text"><strong>Atendimento Gaditas</strong><small>Tire dúvidas &amp; agende aula grátis</small></span><span class="gad-btn-icon" aria-hidden="true">💬</span>';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'gaditas-bot');
  const caixa = document.createElement('section');
  caixa.id = 'gaditas-bot'; caixa.setAttribute('role', 'dialog');
  caixa.setAttribute('aria-label', 'Assistente de dúvidas da Equipe Gaditas');
  caixa.innerHTML = '<header><div><strong>Assistente Gaditas</strong><br><small>Tire dúvidas sobre a equipe</small></div>' +
    '<button type="button" id="gaditas-bot-fechar" aria-label="Fechar assistente de dúvidas">&times;</button></header>' +
    '<div id="gaditas-bot-msgs" aria-live="polite"></div>' +
    '<div class="gad-chips"></div>' +
    '<form id="gaditas-bot-form"><label class="sr-only" for="gaditas-bot-input">Sua pergunta</label>' +
    '<input id="gaditas-bot-input" autocomplete="off" placeholder="Escreva sua dúvida...">' +
    '<button type="submit">Enviar</button></form>';
  document.body.append(btn, caixa);
  const msgs = caixa.querySelector('#gaditas-bot-msgs');
  function add(texto, quem) {
    const d = document.createElement('div');
    d.className = 'gad-msg ' + quem; d.textContent = texto;
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }
  let agendamento = null;
  function iniciarAgendamento() {
    if (agendamento) return;
    agendamento = { etapa: 'nome', nome: '', modalidade: '', unidade: '' };
    add('Perfeito! Vou agendar sua aula experimental grátis. Qual é o seu nome?', 'bot');
  }
  function avancarAgendamento(q) {
    if (!agendamento) { add(responderLocal(q), 'bot'); return; }
    if (agendamento.etapa === 'nome') {
      agendamento.nome = q.trim(); agendamento.etapa = 'modalidade';
      add('Prazer, ' + agendamento.nome + '! Qual modalidade você quer experimentar? Muay Thai, Luta Livre ou MMA?', 'bot');
    } else if (agendamento.etapa === 'modalidade') {
      agendamento.modalidade = q.trim(); agendamento.etapa = 'unidade';
      add('Ótima escolha! Em qual unidade? Campo Grande, Bangu ou Seropédica?', 'bot');
    } else if (agendamento.etapa === 'unidade') {
      agendamento.unidade = q.trim();
      const pedido = { nome: agendamento.nome, modalidade: agendamento.modalidade, unidade: agendamento.unidade, criadoEm: new Date().toISOString() };
      try { localStorage.setItem('gaditas-aula-experimental', JSON.stringify(pedido)); } catch (e) {}
      agendamento = null;
      add('✅ Pedido registrado, ' + pedido.nome + '!\nModalidade: ' + pedido.modalidade + '\nUnidade: ' + pedido.unidade + '\nPara a equipe confirmar o dia e horário, complete o cadastro de aluno ou chame no Instagram @gaditas_fight. Cadastro: cadastro-aluno.html?aula=experimental', 'bot');
    }
  }
  function perguntar(q) {
    if (!q.trim()) return;
    add(q, 'user');
    if (agendamento) { setTimeout(() => avancarAgendamento(q), 250); return; }
    if (/aula experimental|aula gr[aá]tis|agendar/i.test(q)) { setTimeout(iniciarAgendamento, 250); return; }
    setTimeout(() => add(responderLocal(q), 'bot'), 250);
  }
  window.GaditasBot = {
    abrir: function (mensagem) {
      if (!caixa.classList.contains('aberto')) btn.click();
      if (mensagem) perguntar(mensagem);
    }
  };
  document.querySelectorAll('[data-gaditas-aula]').forEach(function (el) {
    el.addEventListener('click', function () { window.GaditasBot.abrir('Quero agendar uma aula experimental grátis'); });
  });
  const chips = caixa.querySelector('.gad-chips');
  ['🥋 Aula experimental grátis', 'Modalidades', 'Onde fica?', 'Como me matriculo?', 'Graduação', 'Contato'].forEach(t => {
    const c = document.createElement('button'); c.type = 'button'; c.textContent = t;
    c.onclick = () => perguntar(t); chips.appendChild(c);
  });
  caixa.querySelector('#gaditas-bot-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = caixa.querySelector('#gaditas-bot-input');
    perguntar(input.value); input.value = ''; input.focus();
  });
  let abertoUmaVez = false;
  function fecharBot() {
    if (!caixa.classList.contains('aberto')) return;
    caixa.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }
  caixa.querySelector('#gaditas-bot-fechar').addEventListener('click', fecharBot);
  btn.onclick = () => {
    const abrir = !caixa.classList.contains('aberto');
    caixa.classList.toggle('aberto', abrir);
    btn.setAttribute('aria-expanded', String(abrir));
    if (abrir && !abertoUmaVez) {
      abertoUmaVez = true;
      add('Olá! Sou o assistente da Equipe Gaditas. Pergunte sobre modalidades, unidades, matrícula ou graduação — ou toque numa opção abaixo.', 'bot');
    }
    if (abrir) caixa.querySelector('#gaditas-bot-input').focus();
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fecharBot();
  });
})();
