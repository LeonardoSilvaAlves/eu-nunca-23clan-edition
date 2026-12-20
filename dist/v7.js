'use strict';
/* V7 — one-device party flow; all effects and content are local. */
const V7_EVENTS={
 sintonia:{name:'Sintonia de Amigos',icon:'brain',theme:'sintonia',desc:'Dois amigos, uma pergunta. Será que pensam igual?'},
 cumplices:{name:'Cúmplices',icon:'mask',theme:'cumplices',desc:'Um responde; o outro tenta adivinhar a resposta.'},
 revanche:{name:'Revanche',icon:'swords',theme:'revanche',desc:'O derrotado tem outra chance na arena.'},
 fantasma:{name:'Fantasma do Passado',icon:'ghost',theme:'fantasma',desc:'Uma história anterior volta com uma pergunta nova.'},
 jackpot:{name:'Jackpot',icon:'card',theme:'jackpot',desc:'Uma recompensa surpresa, sem prenda.'}
};
const V7_PAIRS=[
 ['O que salvaria um rolê entediante?','Karaokê','Jogo de cartas','Comida','Mudar de lugar'],
 ['Qual seria o maior desastre numa viagem em grupo?','Perder o ônibus','Esquecer a reserva','Brigar pela playlist','Acabar a bateria'],
 ['Qual tipo de filme vocês escolheriam?','Comédia','Terror','Ação','Drama'],
 ['Qual seria o pior superpoder?','Invisibilidade só no escuro','Voar a 1 km/h','Ler pensamentos de plantas','Falar com móveis'],
 ['Qual comida some primeiro da mesa?','Pizza','Batata frita','Churrasco','Sobremesa'],
 ['Quem vocês chamariam para uma aventura?','O engraçado','O organizado','O doido das ideias','O que sabe cozinhar'],
 ['Qual presente faria mais sucesso?','Ingresso para show','Viagem','Comida ilimitada','Um dia sem obrigações'],
 ['Qual desculpa é mais usada pelo grupo?','Tô chegando','Meu celular descarregou','Esqueci','Vou ver e te aviso'],
 ['Qual coisa mais dá vergonha?','Tropeçar','Acenar errado','Mandar áudio errado','Errar o nome'],
 ['Qual é a melhor fase de um rolê?','A chegada','As histórias','A música','O pós-rolê'],
 ['Qual seria a profissão de um vilão do grupo?','Influencer','Detetive','Advogado','DJ'],
 ['Qual aplicativo vocês apagariam por um dia?','Instagram','TikTok','WhatsApp','YouTube'],
 ['Qual é a qualidade que salva uma amizade?','Lealdade','Bom humor','Sinceridade','Paciência'],
 ['Qual desses encontros seria mais engraçado?','Karaokê ruim','Museu estranho','Piquenique no vento','Cinema com filme horrível'],
 ['Qual seria o pior lugar para encontrar um ex?','Padaria','Festa de amigo','Elevador','Fila do cinema'],
 ['Qual seria o mascote oficial do grupo?','Gato','Pato','Cogumelo','Guaxinim'],
 ['Qual seria o nome do reality do grupo?','A Casa do Caos','Sem Contexto','Deu Ruim','Ninguém se Salva'],
 ['Qual amigo vocês preferem numa viagem?','O pontual','O fotógrafo','O bom de mapa','O que leva comida'],
 ['Qual invenção é mais necessária?','Localizador de chave','Cancelador de áudio','Tradutor de indireta','Botão de desfazer'],
 ['Qual seria a melhor vingança inofensiva?','Um meme','Um apelido','Uma imitação','Uma música zoeira']
];
const V7_CREATIVE=[
 'Invente o pior slogan possível para uma pizzaria.',
 'Faça uma narração épica de alguém procurando as chaves.',
 'Dê um nome de filme para a resenha de hoje e explique o pôster.',
 'Venda um objeto imaginário que ninguém compraria.',
 'Faça uma previsão absurda para a próxima viagem do grupo.',
 'Invente uma cantada tão ruim que vire piada.',
 'Crie uma desculpa absurda para chegar atrasado.',
 'Imite um apresentador anunciando a última batata frita.',
 'Inventem um nome para uma dupla musical que não deu certo.',
 'Descreva um supervilão cujo único poder é perder o ônibus.',
 'Faça uma propaganda de cinco segundos para um chinelo mágico.',
 'Crie um título de notícia sobre o maior mico de um personagem fictício.'
];
const V7_ESTIMATES=[
 ['Quantos minutos tem um dia?',1440,[1200,1440,1800,2400]],
 ['Quantos segundos tem uma hora?',3600,[1800,2400,3600,4200]],
 ['Quantos quadrados tem um tabuleiro de xadrez (casas individuais)?',64,[48,56,64,72]],
 ['Quantos centímetros tem um metro?',100,[10,50,100,1000]],
 ['Quantos graus tem uma volta completa?',360,[90,180,270,360]],
 ['Quantos dias tem um ano bissexto?',366,[364,365,366,367]],
 ['Quantos lados tem um dodecágono?',12,[8,10,12,14]],
 ['Quantos jogadores há em campo num time de futebol que começa completo?',11,[9,10,11,12]],
 ['Quantos minutos tem três horas e meia?',210,[150,180,210,240]],
 ['Quantas cartas há num baralho padrão sem coringas?',52,[40,48,52,56]]
];
const V7_DEFAULT={v7Director:true,v7Tv:false,v7Custom:true};
saved.settings={...V7_DEFAULT,...saved.settings};saved.v7Questions??=[];
function v7Init(g=st){if(!g)return;g.v7Event??=null;g.v7Recent??=[];g.v7LastSpecial??=g.round;g.v7UsedPairs??=[];g.v7CustomItems??={};}
function v7Busy(){return !!(st?.event||st?.v5Event||st?.v5Boss||st?.v5Rival||st?.v7Event)}
function v7CustomObject(q){return {id:q.id,text:q.text,shortText:q.text,comment:q.comment||'Essa veio da própria mesa.',category:q.category,subcategory:'Do grupo',intensity:q.intensity,ageRating:q.ageRating,stem:q.id,v7Family:q.id,v7Custom:true,fresh:true}}
function v7RegisterCustom(){for(const q of saved.v7Questions){if(!qMap.has(q.id))qMap.set(q.id,v7CustomObject(q))}if(st){v7Init();for(const q of Object.values(st.v7CustomItems))if(!qMap.has(q.id))qMap.set(q.id,q)}}
v7RegisterCustom();
const v7EligibleOld=eligible;eligible=function(){return [...v7EligibleOld(),...(saved.settings.v7Custom?saved.v7Questions.map(v7CustomObject).filter(q=>saved.settings.categories.includes(q.category)&&(saved.settings.adult||q.ageRating!==18)&&q.intensity<=saved.settings.intensity):[])]};
function v7Family(q){return q?.v7Family||q?.stem||q?.id}
function v7Distinct(pool,ids,map,limit=26){const recent=new Set(ids.slice(-limit).map(id=>v7Family(map.get(id))));const clean=pool.filter(q=>!recent.has(v7Family(q)));return clean.length?clean:pool}
const v7OldNext=nextQuestion;nextQuestion=function(){
 if(!st)return false;v7Init();const all=eligible();if(!all.length)return false;const used=new Set(st.used);let pool=all.filter(q=>!used.has(q.id));if(!pool.length){const set=new Set(all.map(q=>q.id));st.used=st.used.filter(id=>!set.has(id));pool=all.filter(q=>q.id!==st.q);if(!pool.length)pool=all}
 pool=v7Distinct(pool,st.used,qMap);
 const prev=qMap.get(st.q);const lastSkipped=[...st.log].reverse().find(x=>x.q&&x.skipped);if(lastSkipped){const reject=v7Family(qMap.get(lastSkipped.q));const other=pool.filter(q=>v7Family(q)!==reject);if(other.length)pool=other}
 const diff=pool.filter(q=>q.category!==prev?.category);if(diff.length)pool=diff;
 const curated=pool.filter(q=>q.v7Curated),custom=pool.filter(q=>q.v7Custom);
 if(custom.length&&Math.random()<.22)pool=custom;else if(saved.settings.adult&&saved.settings.v5late&&Math.random()<.75&&pool.some(q=>q.ageRating===18))pool=pool.filter(q=>q.ageRating===18);else if(curated.length&&Math.random()<.72)pool=curated;
 const q=pick(pool);st.q=q.id;st.used.push(q.id);if(q.v7Custom)st.v7CustomItems[q.id]=q;qMap.set(q.id,q);return true
};
const v7DrawOld=v5Draw;v5Draw=function(type){if(type==='quiz')return v7DrawOld(type);const pool=v5Eligible(type);if(!pool.length)return null;const used=st.v5Used[type]||[],set=new Set(used);let candidates=pool.filter(q=>!set.has(q.id));if(!candidates.length){st.v5Used[type]=[];candidates=pool}
 const map=new Map(pool.map(q=>[q.id,q]));candidates=v7Distinct(candidates,used,map,18);
 if(st.v5Boss&&['ex','redflag','proibidao'].includes(st.v5Boss.id)){const themed=candidates.filter(q=>q.theme==='relationship'||(saved.settings.adult&&q.ageRating===18));if(themed.length)candidates=themed}
 if(saved.settings.adult&&saved.settings.v5late&&Math.random()<.75&&candidates.some(q=>q.ageRating===18))candidates=candidates.filter(q=>q.ageRating===18);
 const q=pick(candidates);(st.v5Used[type]||=[]).push(q.id);return q
};
function v7Pair(){const eligible=st.players.filter(p=>!p.noConf);if(eligible.length<2)return null;const a=v5Player(),b=a&&v5Player([a.id]);return a&&b?[a.id,b.id]:null}
function v7LastRival(){return [...(st?.log||[])].reverse().find(x=>x.type==='rivalry'&&x.winner&&x.ids?.length===2&&x.ids.every(id=>st.players.some(p=>p.id===id&&!p.noConf)))}
function v7Past(){return [...(st?.log||[])].reverse().filter(x=>x.q&&!x.skipped&&x.yes?.some(id=>st.players.some(p=>p.id===id&&!p.noConf))&&qMap.get(x.q)&&(saved.settings.adult||qMap.get(x.q).ageRating!==18))}
function v7Allowed(){if(!st||!saved.settings.v5enabled)return [];const n=st.players.filter(p=>!p.noConf).length;return Object.keys(V7_EVENTS).filter(k=>k==='jackpot'?n>0&&saved.settings.v5cards:k==='fantasma'?v7Past().length>0:k==='revanche'?saved.settings.v5rivalry&&!!v7LastRival():n>=2)}
function v7RecordSpecial(type){v7Init();st.v7LastSpecial=st.round;st.v7Recent.push({type,round:st.round});st.v7Recent=st.v7Recent.slice(-12)}
function v7Start(type){
 if(!st||v7Busy()||!v7Allowed().includes(type))return false;v7Init();snapshot();const def=V7_EVENTS[type];
 if(type==='revanche'){const old=v7LastRival();const loser=old.ids.find(id=>id!==old.winner);const ok=v62StartRival([loser,old.winner]);if(ok){st.v5Rival.revanche=true;v7RecordSpecial(type);persist();render()}return ok}
 let e={type,stage:0,ids:[],result:null,round:st.round};
 if(type==='sintonia'||type==='cumplices'){e.ids=v7Pair();if(!e.ids)return false;let options=V7_PAIRS.map((_,i)=>i).filter(i=>!st.v7UsedPairs.includes(i));if(!options.length){st.v7UsedPairs=[];options=V7_PAIRS.map((_,i)=>i)}e.pair=pick(options);st.v7UsedPairs.push(e.pair)}
 if(type==='fantasma'){const entries=v7Past().filter(x=>!st.v7Recent.some(y=>y.q===x.q));const old=pick(entries.length?entries:v7Past());const p=pick(st.players.filter(p=>!p.noConf&&old.yes.includes(p.id)));e.ids=[p.id];e.q=old.q;e.follow=pick(['O que aconteceu depois?','O que você faria diferente hoje?','Qual foi a reação mais engraçada de alguém?','Conta um detalhe que ficou de fora da história.'])}
 if(type==='jackpot'){const p=v5Player();if(!p)return false;e.ids=[p.id];e.reward=pick(['card','shield','points']);e.card=e.reward==='card'?v6CardPick():null}
 st.v7Event=e;v7RecordSpecial(type);if(e.q)st.v7Recent.at(-1).q=e.q;persist();open('game');v6Sfx('v7-'+type);return true
}
function v7FinishEvent(ok,skipped=false){
 const e=st?.v7Event;if(!e||e.result)return false;snapshot();
 if(ok&&e.type!=='jackpot')for(const id of e.ids){const p=v5P(id);if(p){v61GrantBase(p);v62React(p,'celebrate')}}
 if(!ok)for(const id of e.ids)v62React(v5P(id),'relieved');
 e.result={ok,skipped};st.events++;st.log.push({type:'v7-'+e.type,ids:e.ids.slice(),player:e.ids[0],ok,skipped,qref:e.q||null});if(ok)st.v5XP+=15;persist();render();v6Sfx(ok?'right':'page');return true
}
function v7PairAnswer(i){
 const e=st?.v7Event;if(!e||!['sintonia','cumplices'].includes(e.type)||e.result||!Number.isInteger(i)||i<0||i>3)return false;
 if(e.stage===0){snapshot();e.first=i;e.stage=1;persist();render();v6Sfx('v7-switch');return true}
 if(e.stage!==2)return false;e.second=i;return v7FinishEvent(e.first===e.second)
}
function v7Jackpot(){
 const e=st?.v7Event;if(!e||e.type!=='jackpot'||e.result)return false;const p=v5P(e.ids[0]);if(!p)return false;
 snapshot();if(e.reward==='card'){v5Reward(p,e.card);e.label=V5_CARDS[e.card][1]}else if(e.reward==='shield'){p.v5Shield++;e.label='1 imunidade'}else{p.v5Score+=15;e.label='+15 pontos'}
 e.result={ok:true,skipped:false};st.events++;st.log.push({type:'v7-jackpot',ids:e.ids.slice(),player:p.id,ok:true,reward:e.reward});v62React(p,'celebrate');persist();render();v6Sfx('v7-jackpot');return true
}
function v7Close(){if(!st?.v7Event?.result)return false;snapshot();st.v7Event=null;persist();render();return true}
function v7EventView(){
 const e=st.v7Event,d=V7_EVENTS[e.type],names=e.ids.map(id=>v5P(id)).filter(Boolean);if(!d||!names.length)return '<section class="glass">'+btn('Voltar','v7cancel','primary')+'</section>';
 let content='<div class="v7-event-emblem">'+v6Icon(d.icon)+'</div><div class="v7-event-title">'+esc(d.name)+'</div><div class="v7-event-people">'+names.map(p=>'<div>'+avatar(p)+'<strong>'+esc(p.name)+'</strong></div>').join('<span class="v7-link">'+v6Icon('spark')+'</span>')+'</div>';
 if(e.type==='sintonia'||e.type==='cumplices'){
  const q=V7_PAIRS[e.pair],opts=q.slice(1);
  if(e.result){content+='<h2>'+ (e.result.skipped?'Evento pulado':e.result.ok?'A sintonia é real!':'Não foi dessa vez!')+'</h2>'+(!e.result.skipped?'<div class="v7-pair-result"><div><small>'+esc(names[0].name)+'</small><b>'+esc(opts[e.first])+'</b></div><div><small>'+esc(names[1].name)+'</small><b>'+esc(opts[e.second])+'</b></div></div>':'')+(e.result.ok?'<div class="v7-outcome">+10 pontos para cada um</div>':'')}
  else if(e.stage===1){content+='<h2>Resposta guardada!</h2><p>Agora '+esc(names[1].name)+': '+(e.type==='cumplices'?'tente adivinhar o que '+esc(names[0].name)+' escolheu.':'escolha sem saber a resposta anterior.')+'</p>'+btn('Pronto','v7pairready','primary full')}
  else{content+='<div class="v7-turn-label">'+esc(names[e.stage===0?0:1].name)+' · '+(e.stage===0?'1ª resposta':e.type==='cumplices'?'Palpite':'2ª resposta')+'</div><h2>'+esc(q[0])+'</h2><div class="v7-choice-grid">'+opts.map((o,i)=>btn(esc(o),'v7pairanswer','v7-choice','data-i="'+i+'"')).join('')+'</div><p class="muted">A primeira resposta fica escondida até a revelação. Sem combinar!</p>'}
 }else if(e.type==='fantasma'){
  const q=qMap.get(e.q);content+='<p class="v7-echo">“'+esc(q?.shortText||q?.text||'Uma história anterior')+'”</p><h2>'+esc(e.follow)+'</h2>'+(e.result?'<div class="v7-outcome">'+(e.result.ok?'+10 pontos pela história':'História pulada')+'</div>':btn('Contou a história','v7eventok','primary full'))
 }else if(e.type==='jackpot'){
  content+='<div class="v7-jackpot-prize">'+v6Icon(e.result?'trophy':'card')+'</div><h2>'+esc(e.result?(e.result.skipped?'Jackpot pulado':e.label):'O que será que veio?')+'</h2>'+(e.result?'<p>Recompensa registrada na partida.</p>':btn('Revelar recompensa','v7jackpot','primary full'))
 }
 return '<section class="match-screen v7-special"><div class="v7-special-top"><span>RODADA '+st.round+'</span>'+btn(v6Icon('bars')+' Placar','stats','ghost small')+'</div><section class="v7-event-panel v7-theme-'+d.theme+' '+(e.result?'resolved':'')+'">'+content+(e.result?btn('Voltar à resenha','v7close','primary full'):btn('Pular evento','v7eventskip','ghost full'))+'</section></section>';
}
const v7EventsOld=v5EventsView;v5EventsView=function(){const html=v7EventsOld();return html.replace('<div class="v5-event-grid">','<div class="v5-event-grid">'+v7Allowed().map(k=>btn('<span>'+v6Icon(V7_EVENTS[k].icon)+'</span><b>'+V7_EVENTS[k].name+'</b><small>'+esc(V7_EVENTS[k].desc)+'</small>','v7event','v5-event-tile v7-tile','data-type="'+k+'"')).join(''))};
const v7TickOld=v5Tick;v5Tick=function(){
 if(!st)return;v7Init();if(st.v7Event)return;
 if(v7Busy()){v7TickOld();return}
 const bossDue=saved.settings.v5bosses&&st.round>=st.v5BossAt,rivalDue=saved.settings.v5rivalry&&st.round>=st.v5RivalAt;
 if(saved.settings.v7Director&&saved.settings.v5enabled&&!bossDue&&!rivalDue&&st.round>=st.v5Until){
  const recent=new Set(st.v7Recent.slice(-3).map(x=>x.type));const available=v7Allowed().filter(k=>!recent.has(k));const gap=st.round-st.v7LastSpecial;
  if(available.length&&gap>=2&&(gap>=7||Math.random()<.58)){
   const type=pick(available);st.v5Until=st.round+rand(...v5Interval());if(v7Start(type))return
  }
 }
 const prior=st.v5Event;v7TickOld();if(st.v5Event&&!prior)v7RecordSpecial(st.v5Event.type);persist()
};
const v7AdvanceOld=advance;advance=function(type){if(st?.v7Event)return false;return v7AdvanceOld(type)};

/* Rivalry: both rivals receive same mode and comparable tasks in a round. */
const v7Modes=['quiz','challenge','estimate','creative','quiz'];
const v7RivalStartOld=v62StartRival;v62StartRival=function(ids,migrate=false){
 const ok=v7RivalStartOld(ids,migrate);if(ok){const r=st.v5Rival;r.v7=true;r.v7Tasks={};r.v7Used=[];r.v7Mode=v7Modes[0];const a=st.v6Alerts.findLast(x=>x.title==='RIVALIDADE');if(a)a.detail='5 rodadas: quiz, desafio, palpite e criatividade. Só os dois rivais participam!';v7RecordSpecial('rivalry');persist();render()}return ok
};
function v7MakeTask(r){
 const round=Math.floor(r.turn/2),mode=v7Modes[round];r.v7Mode=mode;r.v7Tasks??={};
 if(mode==='quiz')return null;
 if(r.v7Tasks[r.turn])return r.v7Tasks[r.turn];
 let task;
 if(mode==='challenge'){const pool=CHALLENGES.filter(q=>q.ageRating!==18&&!r.v7Used.includes(q.id));const q=pick(pool);task={id:q.id,text:q.shortText||q.text}}
 else if(mode==='estimate'){const pool=V7_ESTIMATES.map((a,i)=>({a,i})).filter(x=>!r.v7Used.includes('est'+x.i));const {a,i}=pick(pool);task={id:'est'+i,text:a[0],answer:String(a[1]),options:a[2].map(String)}}
 else{const pool=V7_CREATIVE.map((text,i)=>({id:'creative'+i,text})).filter(q=>!r.v7Used.includes(q.id));task=pick(pool)}
 r.v7Used.push(task.id);r.v7Tasks[r.turn]=task;return task
}
function v7RivalAnswer(index,skip=false){
 const r=st?.v5Rival;if(!r?.v7||r.result)return false;const task=v7MakeTask(r);if(!task)return v62RivalAnswer(index,skip);
 const p=v5P(r.ids[r.turn%2]);if(!p)return false;
 if(!skip&&r.v7Mode==='estimate'&&(!Number.isInteger(index)||index<0||index>=task.options.length))return false;
 if(!skip&&r.v7Mode!=='estimate'&&![0,1].includes(index))return false;
 snapshot();const choice=skip?null:r.v7Mode==='estimate'?task.options[index]:index===0?'Concluído':'Não concluiu';const ok=!skip&&(r.v7Mode==='estimate'?choice===task.answer:index===0);
 if(ok){v61GrantBase(p);st.v5XP+=15;r.scores[r.turn%2]+=10;if(r.v7Mode==='challenge')p.challenges++;if(r.v7Mode==='estimate')p.correct++}
 else if(!skip&&r.v7Mode==='estimate')p.wrong++;
 r.result={ok,choice,skipped:skip,penalty:false};if(!skip)st.events++;
 st.log.push({type:'rival-'+r.v7Mode,player:p.id,ids:[p.id],item:task.id,ok,skipped:skip,choice,rival:true});
 v62React(p,ok?'celebrate':skip?'relieved':'sad');persist();render();v6Sfx(ok?'right':skip?'page':'wrong');return true
}
const v7RivalNextOld=v62RivalNext;v62RivalNext=function(){const r=st?.v5Rival,was=r?.v7,old=r?.turn,revenge=r?.revanche;const ok=v7RivalNextOld();if(ok&&was){if(st.v5Rival){v7MakeTask(st.v5Rival);persist();render()}else if(old===9){if(revenge){const log=[...st.log].reverse().find(x=>x.type==='rivalry');if(log)log.revanche=true}persist();render()}}return ok};
const v7RivalAnswerOld=v62RivalAnswer;v62RivalAnswer=function(i,skip=false){const r=st?.v5Rival;const ok=v7RivalAnswerOld(i,skip);if(ok&&r?.v7&&r.result&&!r.result.ok&&!skip)v62React(v5P(r.ids[r.turn%2]),'sad');return ok};
const v7RivalViewOld=v62RivalView;v62RivalView=function(){const r=st.v5Rival;if(!r?.v7)return v7RivalViewOld();const mode=v7Modes[Math.floor(r.turn/2)],label={quiz:'Quiz',challenge:'Desafio',estimate:'Palpite',creative:'Criatividade'}[mode];let html=v7RivalViewOld().replace('Duelo exclusivo',r.revanche?'Revanche':'Duelo de modalidades').replace('PERGUNTA '+(r.turn+1)+'/10',label.toUpperCase()+' · '+(r.turn+1)+'/10');
 if(mode==='quiz')return html;
 const task=v7MakeTask(r),p=v5P(r.ids[r.turn%2]),result=r.result;
 const opts=mode==='estimate'?task.options:['Concluiu','Não concluiu'];const panel='<section class="question special quiz v62-rival-question v7-rival-task"><div class="eyebrow">'+esc(p.name)+' · '+label.toUpperCase()+'</div><h2>'+esc(task.text)+'</h2><p class="muted">'+(mode==='estimate'?'Escolha seu palpite.':mode==='creative'?'A mesa decide se a ideia cumpriu a prova.':'O jogador faz a prova; a mesa registra se concluiu.')+'</p><div class="v62-options">'+opts.map((x,i)=>btn(esc(x),'v7rivalanswer','v62-option '+(result&&((mode==='estimate'&&x===task.answer)||(mode!=='estimate'&&i===0&&result.ok))?'correct':''),'data-i="'+i+'" '+(result?'disabled':''))).join('')+'</div>'+(result?'<div class="v62-outcome '+(result.ok?'correct':'')+'">'+(result.skipped?'Prova pulada':result.ok?'Mandou bem! +10 pontos':mode==='estimate'?'Resposta: '+esc(task.answer):'Prova não concluída')+'</div>'+btn(r.turn===9?'Ver vencedor':'Próximo rival','v62next','primary full'):btn('Pular prova','v7rivalskip','ghost full'))+'</section>';
 return html.replace(/<section class="question special quiz v62-rival-question">[\s\S]*?<\/section>/,panel);
};

/* Boss abilities: base damage remains 20; a themed opportunity at specified phase earns +10. */
const V7_BOSSES={
 demonio:['Caos alternado','Toda fase par troca de modalidade.',[1,3,5,7],['duel','quiz','cancel','prefer']],
 ex:['Memórias mal resolvidas','O Ex abre dilemas de relacionamento. A fase de traição vale golpe crítico.',[1,4,6],['cheat','flag','prefer','twist']],
 fofoca:['Arquivo secreto','Traz uma história antiga à tona na terceira fase; responder rende crítico.',[2,5],['three','lie','twist','tribunal']],
 palhaco:['Última piada','Desafios de criatividade valem golpe crítico.',[0,3,6],['cancel','duel','price','prefer']],
 sabichao:['Prova surpresa','Quiz começa com fatos simples e termina com perguntas de raciocínio.',[3,6,7],['quiz']],
 juiz:['Sentença final','As defesas aceitas nas fases marcadas valem golpe crítico.',[0,3,6],['tribunal','flag','cancel','cheat']],
 fantasma:['Assombração','Uma pergunta da partida retorna na fase 3.',[2,5],['twist','lie','three','prefer']],
 mentiroso:['Bluff duplo','As rodadas de verdade ou mentira valem crítico nas fases marcadas.',[1,4,7],['lie','three']],
 redflag:['Alerta vermelho','Dilemas de limites e relacionamento alternam com defesa.',[1,3,5],['flag','cheat','tribunal','prefer']],
 soberano:['Campeão da mesa','Um representante sorteado assume as provas individuais.',[2,5,7],['quiz','tribunal','duel','cancel']],
 mercenario:['Oferta irrecusável','Provas de preço e escolha alternam; as fases destacadas dão crítico.',[1,4,6],['price','prefer','quiz','duel']],
 proibidao:['Sem filtro','Dilemas adultos, apenas quando habilitados, e golpes críticos destacados.',[2,4,7],['nofilter','kiss','prefer','twist']],
 manipulador:['Mudança de planos','Tipos de prova mudam de última hora nas fases 3 e 6.',[2,5],['twist','lie','three','tribunal']],
 apostador:['Sorte grande','Algumas fases sorteadas têm golpe crítico, sem prêmio por bebida.',[1,4,6],['duel','quiz','prefer','three']],
 supremo:['Fase dois','Ao chegar a 40 HP, muda o tema visual, as provas e libera críticos.',[4,5,6,7],['duel','quiz','tribunal','twist','lie']]
};
function v7BossDamage(b,e,ids){if(!b)return V5_BOSS_DAMAGE;const spec=V7_BOSSES[b.id];if(!spec)return 20;const bonus=spec[2].includes(b.phase)||(b.id==='supremo'&&b.hp<=40);return 20+(bonus?10:0)}
const v7BossPhaseOld=v5BossPhase;v5BossPhase=function(){
 const b=st?.v5Boss,def=b&&v5BossDef(),spec=b&&V7_BOSSES[b.id];if(!b||!def||!spec)return v7BossPhaseOld();
 let type=def[4][b.phase];if(['demonio','mentiroso','juiz','redflag','mercenario','proibidao'].includes(b.id))type=spec[3][b.phase%spec[3].length];
 if(b.id==='manipulador'&&[2,5].includes(b.phase))type=pick(spec[3].filter(k=>k!==type));
 if(b.id==='supremo'&&b.hp<=40)type=spec[3][b.phase%spec[3].length];
 if(type!=='quiz'&&!v5Eligible(type).length)type='quiz';
 if(!v5Create(type,true)){if(!v5Create('likely',true))v5Create('prefer',true)}
 const e=st.v5Event;if(!e)return;
 if(['fofoca','fantasma'].includes(b.id)&&b.phase===2){const previous=v7Past()[0],q=previous&&qMap.get(previous.q);if(q&&e.ids.length){e.type='twist';e.q={id:'v7-boss-echo-'+q.id,text:'Lembra dessa? '+(q.shortText||q.text),comment:'Uma história do grupo voltou.',options:['O que faria diferente hoje?'],ageRating:q.ageRating};e.stage=0}}
 if(b.id==='sabichao'&&e.type==='quiz'){const pool=TRIVIA.filter(q=>!st.v5Used.quiz?.includes(q.id));const numeric=pool.filter(q=>/matem|racioc|ciência/i.test(q.category||''));const easy=pool.filter(q=>/geograf|cultura|geral/i.test(q.category||''));const options=b.phase>=4?numeric:easy;if(options.length){const q=pick(options);e.q=q;(st.v5Used.quiz??=[]).push(q.id)}}
 if(b.id==='soberano'){const valid=st.players.filter(p=>!p.noConf);if(!valid.some(p=>p.id===b.champion))b.champion=valid.length?v5Player()?.id:null;if(b.champion&&e.ids.length===1)e.ids=[b.champion]}
 e.v7Critical=spec[2].includes(b.phase)||(b.id==='supremo'&&b.hp<=40);e.v7BossAbility=spec[0];
};
const v7BossHeaderOld=v5BossHeader;v5BossHeader=function(){const b=st?.v5Boss,s=b&&V7_BOSSES[b.id];const html=v7BossHeaderOld();if(!s||b.stage!=='fight')return html;return html+'<div class="v7-boss-ability '+(b.hp<=40?'v7-boss-enraged':'')+'"><span>'+v6Icon('bolt')+' '+esc(s[0])+'</span><small>'+ (v7BossDamage(b,st.v5Event,[])===30?'Golpe crítico: 30 HP nesta fase':'Golpe normal: 20 HP')+(b.champion&&v5P(b.champion)?' · Campeão: '+esc(v5P(b.champion).name):'')+'</small></div>'};
const v7BossViewOld=v5BossView;v5BossView=function(){const b=st?.v5Boss,s=b&&V7_BOSSES[b.id];let html=v7BossViewOld();if(!s)return html;return html.replace('v5-boss-screen ','v5-boss-screen v7-boss-cinematic '+(b.stage==='end'?(b.win?'v7-boss-win':'v7-boss-loss'):'v7-boss-intro')+' ').replace('<p class="muted">8 fases • 20 HP por acerto • 5 acertos para vencer.</p>','<div class="v7-boss-brief"><b>'+esc(s[0])+'</b><p>'+esc(s[1])+'</p><small>Até 8 fases · 20 HP por acerto · oportunidades de crítico de 30 HP</small></div>')};

/* Achievements: recognizable anecdotes, not alcohol consumption. */
const v7AchOld=v62AchievementRows;v62AchievementRows=function(){return [...v7AchOld(),
 ['v7-sintonia','Telepatia de boteco','Acertar uma Sintonia','person','Rara',p=>st.log.some(x=>x.type==='v7-sintonia'&&x.ok&&x.ids.includes(p.id))],
 ['v7-cumplices','Dupla do Caô','Acertar Cúmplices','person','Rara',p=>st.log.some(x=>x.type==='v7-cumplices'&&x.ok&&x.ids.includes(p.id))],
 ['v7-revenge','O Retorno do Humilhado','Vencer uma revanche','person','Épica',p=>st.log.some(x=>x.type==='rivalry'&&x.revanche&&x.winner===p.id)],
 ['v7-jackpot','Sortudo do caralho','Abrir um Jackpot','person','Épica',p=>st.log.some(x=>x.type==='v7-jackpot'&&x.player===p.id)],
 ['v7-ghost','Arquivo que não morre','Contar uma história do passado','person','Comum',p=>st.log.some(x=>x.type==='v7-fantasma'&&x.player===p.id&&x.ok)],
 ['v7-judge','Advogado do Inferno','Vencer três tribunais','person','Rara',p=>st.log.filter(x=>x.type==='v5-tribunal'&&x.ok&&x.ids?.includes(p.id)).length>=3],
 ['v7-rival-creative','Improviso criminoso','Concluir uma prova de criatividade na rivalidade','person','Rara',p=>st.log.some(x=>x.type==='rival-creative'&&x.ok&&x.player===p.id)],
 ['v7-boss-rival','Protagonista da noite','Vencer rivalidade e derrotar um boss na mesma partida','person','Lendária',p=>st.log.some(x=>x.type==='rivalry'&&x.winner===p.id)&&st.v5BossLog.some(x=>x.win)],
 ['v7-quizstreak','CPF na Receita','Acertar cinco quizzes seguidos','person','Épica',p=>{let streak=0;for(const x of st.log.filter(x=>['quiz','v5-quiz'].includes(x.type)&&x.player===p.id&&!x.skipped)){streak=x.ok?streak+1:0;if(streak>=5)return true}return false}],
 ['v7-bluff','Puro Caô','Enganar a mesa no Detector','person','Rara',p=>st.log.some(x=>x.type==='v5-lie'&&!x.ok&&!x.skipped&&x.ids?.includes(p.id))],
 ['v7-twist','Roteirista da Globo','Completar três Plot Twists','person','Rara',p=>st.log.filter(x=>x.type==='v5-twist'&&x.ok&&x.ids?.includes(p.id)).length>=3]
 ]};

const v7MetricsOld=v61Metrics;v61Metrics=function(g){const m=v7MetricsOld(g),extra=(g.log||[]).filter(x=>String(x.type||'').startsWith('v7-')||String(x.type||'').startsWith('rival-'));m.events+=extra.filter(x=>!x.skipped).length;m.eventSkips+=extra.filter(x=>x.skipped).length;return m};

/* Custom content editor, accessible from the lobby and settings; no external data. */
let v7Back='home';
function v7CustomView(){return '<div class="title-row"><h2>Perguntas do grupo</h2>'+btn('Voltar','v7customback','ghost small')+'</div><section class="glass v7-custom-form"><h3>Crie uma pergunta</h3><label>Eu nunca...<textarea id="v7text" maxlength="220" placeholder="Ex.: perdi um ônibus por causa de uma resenha"></textarea></label><label>Comentário (opcional)<input id="v7comment" maxlength="150" placeholder="A piada da mesa"></label><div class="v7-form-row"><label>Categoria<select id="v7category">'+CATS.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select></label><label>Intensidade<select id="v7intensity">'+[1,2,3,4,5].map(i=>'<option '+(i===3?'selected':'')+'>'+i+'</option>').join('')+'</select></label></div><label class="label"><input id="v7adult" type="checkbox"> Pergunta para maiores de 18</label>'+btn('Adicionar ao baralho','v7customadd','primary full')+'<p class="muted">Fica salva neste navegador e entra no sorteio quando a categoria e a intensidade estiverem habilitadas.</p></section><section class="glass"><h3>'+saved.v7Questions.length+' perguntas personalizadas</h3>'+(!saved.v7Questions.length?'<p class="muted">Nenhuma criada ainda.</p>':saved.v7Questions.map(q=>'<div class="v7-custom-item"><div><b>'+esc(q.text)+'</b><small>'+esc(q.category)+(q.ageRating===18?' · +18':'')+'</small></div>'+btn(v6Icon('close'),'v7customdelete','ghost small','data-id="'+esc(q.id)+'" aria-label="Remover pergunta"')+'</div>').join(''))+'</section>'}
function v7AddCustom(raw,comment,category,intensity,adult){
 let text=String(raw||'').trim().replace(/\s+/g,' ');if(!text||text.length>220||saved.v7Questions.length>=250||!CATS.includes(category))return false;
 text=/^eu nunca\b/i.test(text)?text:'Eu nunca '+text.charAt(0).toLowerCase()+text.slice(1);if(!/[.!?]$/.test(text))text+='.';
 if(saved.v7Questions.some(q=>q.text.toLowerCase()===text.toLowerCase()))return false;
 const q={id:'custom-'+Date.now()+'-'+rand(1000,9999),text,comment:String(comment||'').trim().slice(0,150),category,intensity:Math.max(1,Math.min(5,Number(intensity)||3)),ageRating:adult||category===CATS[6]?18:0};
 saved.v7Questions.push(q);qMap.set(q.id,v7CustomObject(q));persist();return true
}
const v7HomeOld=homeView;homeView=function(){return v7HomeOld().replace('</div></section>',menuButton(v6Icon('scroll'),'Perguntas do grupo','v7custom')+'</div></section>')};
const v7SetupOld=setupView;setupView=function(){return v7SetupOld().replace('<div class="grid2">','<div class="v7-lobby-actions">'+btn(v6Icon('scroll')+' Perguntas do grupo','v7custom','ghost')+btn(v6Icon('fullscreen')+' '+(saved.settings.v7Tv?'Desativar TV':'Modo TV'),'v7tv','ghost')+'</div><div class="grid2">')};
const v7SettingsOld=settingsView;settingsView=function(){return v7SettingsOld()+'<section class="glass v7-settings"><h3>Dinâmica da resenha</h3><label class="label"><input type="checkbox" data-setting="v7Director" '+(saved.settings.v7Director?'checked':'')+'> Diretor inteligente</label><p class="muted">Alterna eventos e reduz repetições automaticamente.</p><label class="label"><input type="checkbox" data-setting="v7Custom" '+(saved.settings.v7Custom?'checked':'')+'> Incluir perguntas do grupo</label>'+btn('Editar perguntas personalizadas','v7custom','ghost full')+btn((saved.settings.v7Tv?'Desativar':'Ativar')+' modo TV','v7tv','ghost full')+'</section>'};
const v7PauseOld=pauseView;pauseView=function(){return v7PauseOld().replace('</div></section>',menuButton(v6Icon('fullscreen'),saved.settings.v7Tv?'Sair do modo TV':'Modo TV','v7tv')+'</div></section>')};
const v7GameOld=gameView;gameView=function(){if(st?.v7Event)return v7EventView();return v7GameOld()};
const v7ActionOld=handleV5Action;handleV5Action=function(a,b){
 if(a==='v6dismiss'){const ok=v7ActionOld(a,b);if(!st?.v6Alerts?.length){const r=st?.v5Rival,e=st?.event;if(r?.v7&&r.result&&!r.result.ok&&!r.result.skipped)v62React(v5P(r.ids[r.turn%2]),'sad');else if(e?.type==='quiz'&&e.result&&!e.result.ok&&!e.result.skipped)v62React(v5P(e.player),'sad')}return ok}
 if(a==='v7tv'){saved.settings.v7Tv=!saved.settings.v7Tv;persist();render();notify(saved.settings.v7Tv?'Modo TV ativado':'Modo TV desativado');return true}
 if(a==='v7custom'){v7Back=screen;open('v7custom');return true}
 if(a==='v7customback'){open(v7Back);return true}
 if(a==='v7customadd'){const val=id=>document.querySelector('#'+id);if(v7AddCustom(val('v7text')?.value,val('v7comment')?.value,val('v7category')?.value, val('v7intensity')?.value,val('v7adult')?.checked)){render();notify('Pergunta adicionada!')}else notify('Digite uma pergunta nova e confira o limite de 250.');return true}
 if(a==='v7customdelete'){const q=saved.v7Questions.find(x=>x.id===b.dataset.id);if(q)confirmDialog('Remover pergunta?','Ela não será sorteada novamente.','Remover',()=>{if(st&&(st.used.includes(q.id)||st.q===q.id)){v7Init();st.v7CustomItems[q.id]=v7CustomObject(q)}saved.v7Questions=saved.v7Questions.filter(x=>x.id!==q.id);persist();render()});return true}
 if(a==='v7event'){if(!v7Start(b.dataset.type))notify('Evento indisponível agora.');return true}
 if(a==='v7pairanswer'){v7PairAnswer(Number(b.dataset.i));return true}
 if(a==='v7pairready'){if(st?.v7Event?.stage===1){st.v7Event.stage=2;persist();render()}return true}
 if(a==='v7eventok'){v7FinishEvent(true);return true}
 if(a==='v7eventskip'){v7FinishEvent(false,true);return true}
 if(a==='v7jackpot'){v7Jackpot();return true}
 if(a==='v7close'){v7Close();return true}
 if(a==='v7cancel'){if(st){st.v7Event=null;persist();open('game')}return true}
 if(a==='v7rivalanswer'){v7RivalAnswer(Number(b.dataset.i));return true}
 if(a==='v7rivalskip'){v7RivalAnswer(null,true);return true}
 if(st?.v5Rival?.v7&&a==='v62skip'){v7RivalAnswer(null,true);return true}
 if(st?.v7Event&&(['next','skip','pick','manualevent','v5manual','v5usecard','v5events','v5cards','v5ruleview','v5rulebreak','all','none','edit','undo','v62rival'].includes(a)||a.startsWith('v5power'))){notify('Termine o evento atual primeiro.');return true}
 return v7ActionOld(a,b)
};
const v7SettingsChangedOld=settingsChanged;settingsChanged=function(){if(st?.v7Event?.type==='fantasma'&&!saved.settings.adult&&qMap.get(st.v7Event.q)?.ageRating===18)st.v7Event=null;v7SettingsChangedOld()};

/* Expression states: use newly illustrated atlases; each face keeps its grid position. */
const v7AvatarOld=avatar;avatar=function(p){
 const active=st?.event||st?.v5Event,drawn=active?.v6Reveal&&(active.ids||[active.player]).includes(p.id)||st?.v7Event&&!st.v7Event.result&&st.v7Event.ids.includes(p.id);
 const pose=drawn?'drawn':st?.v5Boss?.stage==='fight'||st?.v5Rival?.ids?.includes(p.id)?'focus':'idle';
 return v7AvatarOld(p).replace('v62-avatar','v62-avatar v7-avatar').replace('data-reaction=','data-pose="'+pose+'" data-reaction=')
};
const v7PopupOld=v6Popup;v6Popup=function(){let html=v7PopupOld();const a=st?.v6Alerts?.[0];if(!html||!a)return html;if(['trophy','card'].includes(a.icon)){const matches=st.players.filter(p=>a.icon==='card'?a.main.startsWith(p.name+' recebeu'):a.detail.split(' · ')[0].split(', ').includes(p.name));if(matches.length)html=html.replace('<h3>', '<div class="v7-alert-people">'+matches.slice(0,4).map(p=>'<div>'+avatar(p).replace(/data-reaction="[^"]*"/,'data-reaction="celebrate"')+'<b>'+esc(p.name)+'</b></div>').join('')+'</div><h3>')}return html};
const v7ResolveOld=resolveEvent;resolveEvent=function(a,c){const e=st?.event;v7ResolveOld(a,c);if(e?.type==='quiz'&&e.result&&!e.result.ok&&a!=='skip')v62React(v5P(e.player),'sad')};
const v7RewardOld=v5Reward;v5Reward=function(p,key){v7RewardOld(p,key);if(p&&saved.settings.v5cards)v62React(p,'celebrate')};
const v7SfxOld=v6Sfx;
Object.assign(V61_SOUNDS,{
 'v7-sintonia':{notes:[60,67,64,72,76],step:.21,type:'sine',bass:48,dur:1.7},
 'v7-cumplices':{notes:[48,51,55,58,67],step:.24,type:'triangle',bass:36,dur:1.9},
 'v7-revanche':{notes:[43,43,50,55,58,62],step:.18,type:'sawtooth',bass:31,dur:1.6},
 'v7-fantasma':{notes:[52,55,58,51,47,43],step:.27,type:'sine',bass:35,dur:2.1},
 'v7-jackpot':{notes:[48,55,60,64,67,72,76,79,84],step:.18,type:'triangle',bass:36,dur:2.5},
 'v7-switch':{notes:[60,67,72],step:.09,type:'sine',bass:48,dur:.5}
});
let v7DuckToken=0;v6Sfx=function(name){v7SfxOld(name);if(!saved.settings.sound||!saved.settings.music||!musicCtx||!musicBus||Number(saved.settings.v6Fx??55)<=0||['page','tick','right','wrong','v7-switch'].includes(name))return;
 const t=++v7DuckToken,volume=Math.max(0,Math.min(100,Number(saved.settings.volume)||0))/100*.6;try{musicBus.gain.setTargetAtTime(volume*.3,musicCtx.currentTime,.055);setTimeout(()=>{if(t===v7DuckToken&&musicCtx&&musicBus)updateVolume()},Math.max(400,(V61_SOUNDS[name]?.dur||1)*1000))}catch{}
};
const v7PlayOld=playStep;playStep=function(t,i){
 if(st?.v5Boss?.stage==='fight'){v7PlayOld(t,i);if(st.v5Boss.hp<=40&&i%8===0)toneAt(t,29,.24,.12,'triangle',-4);return}
 if(st?.v5Rival||st?.v7Event){const k=i%16,round=Math.floor(i/16)%4,root=[36,39,41,34][round];if([0,3,7,10,14].includes(k))toneAt(t,root,.19,.19,'sine',-8);if([4,12].includes(k))noiseAt(t,.11,.075,1600);if(k%2===0)noiseAt(t,.03,.025,6500);if([1,5,9,13].includes(k))toneAt(t,root+24+[0,3,7,10][Math.floor(k/4)],.12,.07,'triangle',-3);return}
 v7PlayOld(t,i)
};
let v7LastVisual='';
const v7RenderOld=render;render=function(){
 if(st){v7Init();v7RegisterCustom();if(st.v7Event&&st.v7Event.ids.some(id=>!v5P(id))){st.v7Event=null;persist()}}
 v7RenderOld();
 if(screen==='v7custom'){const dialog=app.querySelector?.('.modal')?.outerHTML||'';app.innerHTML=header()+'<main class="body">'+v7CustomView()+'</main>'+dialog;}
 document.body.classList.toggle('v7-tv',!!saved.settings.v7Tv);
 document.body.classList.toggle('v7-playing',screen==='game');
 const key=screen==='game'?(st?.v7Event?'v7-'+st.v7Event.type:st?.v5Boss?'boss-'+st.v5Boss.id+'-'+st.v5Boss.stage+'-'+st.v5Boss.phase:st?.v5Rival?'rival-'+st.v5Rival.turn:st?.v5Event?'special-'+st.v5Event.type+'-'+(st.v5Event.q?.id||''):st?.event?'event-'+st.event.item:'q-'+st?.q):screen;
 if(key!==v7LastVisual){v7LastVisual=key;const panel=app.querySelector?.('.v7-event-panel,.v5-event-card,.question,.v5-boss-screen,.v62-rival');panel?.classList?.add('v7-enter');if(st?.v5Boss?.stage==='fight'&&st.v5Boss.phase>0){app.querySelector?.('.v6-boss-fight')?.classList?.add(st.v6BossPhases?.[st.v5Boss.phase-1]?'v7-boss-hit':'v7-boss-attack')}}
};
render();
