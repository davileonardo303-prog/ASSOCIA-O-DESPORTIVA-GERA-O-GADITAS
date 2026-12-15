/* RÁDIO GADITAS — Muay Thai / luta / treino
   Música via embed oficial do YouTube (sem baixar nada).
   EDITE AQUI: adicione/troque faixas {id:"ID_DO_YOUTUBE", nome:"..."} */
window.GADITAS_RADIO=[
 {id:"n4IU_6r2Lug",nome:"Sarama — música tradicional do Muay Thai"},
 {id:"Kdb7zfuOgEQ",nome:"Wai Kru Ram Muay — música tradicional"},
 {id:"WIxz7qnCUR8",nome:"Muay Thai Lofi — Sarama Chill Beat"},
 {id:"BfNLjitUBjQ",nome:"Sarama e Khaek Chao Sen — banda tradicional"},
 {id:"qzRREW5jB7I",nome:"Warrior Phonk — treino de luta (1h)"},
 {id:"0lJHJfeuwMY",nome:"Forge Your Legacy — Boxing & MMA Workout"},
 {id:"rFHXXqNoqr4",nome:"Brazilian Phonk Workout Mix"},
 {id:"QxHZ-zUw3bg",nome:"Favela Bass — Brazilian Phonk (1h)"},
 {id:"9tcvLIFPvTU",nome:"Monster Energy Phonk — Training Mix"},
 {id:"iEBeaCKjKX0",nome:"Heaviest Phonk — Brutal Training Music"},
 {id:"GHrmcgWBqCo",nome:"808 Unbroken — Aggressive Dark Phonk"},
 {id:"-kqkPq1pId8",nome:"Gym Phonk Mix — Ritual of Iron (1h)"},
 {id:"6ynzWqdBgGU",nome:"Pregador Luo — Bate Pesadão"},
{id:"OnESOxnnstg",nome:"Pregador Luo — Metamorfose"},
{id:"hOpYofI5mDU",nome:"Pregador Luo — Família"},
{id:"FEz4qUeFHZU",nome:"Pregador Luo — Sou Memo"},
{id:"-Bw66FlRofM",nome:"Pregador Luo — Testemunhe"},
{id:"jBNXo5Qy-Do",nome:"Pregador Luo — Árvore de Bons Frutos"},
{id:"Gtq527Znw9E",nome:"Pregador Luo — Muita Treta"},
{id:"-2tD_SFmu_g",nome:"Pregador Luo — Já Posso Suportar"},
{id:"Ftq-7AjNlFo",nome:"Monster Gym Phonk — Intense Workout Mix"}
];
(function(){
var lista=window.GADITAS_RADIO.slice();
if(!lista.length||document.getElementById("gaditas-radio"))return;
/* embaralha: sempre música nova a cada visita */
for(var i=lista.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=lista[i];lista[i]=lista[j];lista[j]=t;}
var idx=0,player=null,pronto=false,tocando=false,querTocar=false;

var bar=document.createElement("div");
bar.id="gaditas-radio";bar.setAttribute("role","region");bar.setAttribute("aria-label","Rádio Gaditas Muay Thai");
bar.innerHTML=
 '<span class="radio-live" aria-hidden="true"></span>'+
 '<div class="radio-info"><strong>RÁDIO GADITAS</strong><span class="radio-faixa" aria-live="polite">Muay Thai • Luta • Treino — música sem parar</span></div>'+
 '<button type="button" class="radio-play" aria-label="Tocar rádio">▶ TOCAR RÁDIO</button>'+
 '<button type="button" class="radio-next" aria-label="Próxima música" title="Próxima música">⏭</button>'+
 '<button type="button" class="radio-lista-btn" aria-expanded="false">☰ PLAYLIST DA EQUIPE</button>'+
 '<label class="radio-vol">🔊<input type="range" min="0" max="100" value="70" aria-label="Volume da rádio"></label>'+
 '<div class="radio-playlist" aria-label="Playlist da equipe Gaditas"></div>'+
 '<div class="radio-yt" aria-hidden="true"><div id="gaditas-radio-player"></div></div>';
/* topo: logo abaixo da faixa de anúncios, se existir */
var ticker=document.querySelector(".gaditas-ticker");
if(ticker&&ticker.parentNode){ticker.parentNode.insertBefore(bar,ticker.nextSibling);}
else{document.body.insertBefore(bar,document.body.firstChild);}

var btn=bar.querySelector(".radio-play"),next=bar.querySelector(".radio-next"),
    faixa=bar.querySelector(".radio-faixa"),vol=bar.querySelector(".radio-vol input"),
    listaBtn=bar.querySelector(".radio-lista-btn"),playlistEl=bar.querySelector(".radio-playlist");

/* playlist própria visível: tocar na faixa toca na hora (celular + caixa de som) */
lista.forEach(function(f,i){
 var b=document.createElement("button");b.type="button";
 b.innerHTML='<span><span class="num">'+(i+1)+'.</span> '+f.nome+'</span><span>▶</span>';
 b.onclick=function(){idx=i;querTocar=true;mostrar();
  if(!player){btn.textContent="⏳ CARREGANDO…";carregarAPI();}
  else if(pronto){player.loadVideoById(lista[idx].id);}};
 playlistEl.appendChild(b);
});
listaBtn.onclick=function(){
 var aberta=playlistEl.classList.toggle("aberta");
 listaBtn.setAttribute("aria-expanded",aberta?"true":"false");
};

function mostrar(){faixa.textContent=(tocando?"♪ ":"")+lista[idx].nome+"  ("+(idx+1)+"/"+lista.length+")";
 var itens=playlistEl.children;for(var k=0;k<itens.length;k++)itens[k].classList.toggle("atual",k===idx);}
function atualizarBtn(){btn.textContent=tocando?"⏸ PAUSAR":"▶ TOCAR RÁDIO";btn.setAttribute("aria-label",tocando?"Pausar rádio":"Tocar rádio");bar.classList.toggle("tocando",tocando);mostrar();}

function carregarAPI(){
 if(window.YT&&window.YT.Player){criarPlayer();return;}
 var s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";document.head.appendChild(s);
 var antes=window.onYouTubeIframeAPIReady;
 window.onYouTubeIframeAPIReady=function(){if(antes)antes();criarPlayer();};
}
function criarPlayer(){
 if(player)return;
 player=new YT.Player("gaditas-radio-player",{
  width:"1",height:"1",videoId:lista[idx].id,
  playerVars:{autoplay:0,controls:0,rel:0,playsinline:1},
  events:{
   onReady:function(){pronto=true;player.setVolume(+vol.value);if(querTocar){player.playVideo();}},
   onStateChange:function(e){
    if(e.data===YT.PlayerState.PLAYING){tocando=true;atualizarBtn();}
    if(e.data===YT.PlayerState.PAUSED){tocando=false;atualizarBtn();}
    if(e.data===YT.PlayerState.ENDED){proxima();} /* infinita: troca sozinha */
   },
   onError:function(){proxima();} /* faixa indisponível: pula */
  }});
}
function proxima(){
 idx=(idx+1)%lista.length;mostrar();
 if(player&&pronto){player.loadVideoById(lista[idx].id);querTocar=true;}
}
btn.onclick=function(){
 if(!player){querTocar=true;btn.textContent="⏳ CARREGANDO…";carregarAPI();return;}
 if(tocando){player.pauseVideo();}
 else{querTocar=true;player.playVideo();}
};
next.onclick=function(){
 if(!player){querTocar=true;btn.textContent="⏳ CARREGANDO…";carregarAPI();return;}
 proxima();
};
vol.oninput=function(){if(player&&pronto)player.setVolume(+vol.value);};
mostrar();
})();
