/* EDITE AQUI os anúncios da faixa (uma frase por linha) */
window.GADITAS_ANUNCIOS=[
 "🥊 Muay Thai • Luta Livre • MMA — Equipe Gaditas",
 "📍 Unidades: Campo Grande • Bangu • Seropédica",
 "🎁 Aula experimental grátis — agende no atendimento",
 "📸 Siga @gaditas_fight no Instagram",
 "🏆 Associação Desportiva Gaditas — tradição e disciplina"
];
(function(){var a=window.GADITAS_ANUNCIOS;if(!a||!a.length)return;
var bar=document.createElement("div");bar.className="gaditas-ticker";bar.setAttribute("role","region");bar.setAttribute("aria-label","Anúncios da equipe");
bar.innerHTML='<span class="ticker-label">📣 GADITAS</span><div class="ticker-viewport"><div class="ticker-track" aria-live="off">'+a.concat(a).map(function(t){return "<span>"+t+"</span>"}).join("")+'</div></div><button class="ticker-pause" aria-label="Pausar anúncios">⏸</button>';
document.body.insertBefore(bar,document.body.firstChild);
var btn=bar.querySelector(".ticker-pause"),track=bar.querySelector(".ticker-track");
btn.onclick=function(){var p=track.style.animationPlayState==="paused";track.style.animationPlayState=p?"running":"paused";btn.textContent=p?"⏸":"▶";btn.setAttribute("aria-label",p?"Pausar anúncios":"Continuar anúncios")};
})();
