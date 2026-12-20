'use strict';
/* V6.2: reactive avatars, exclusive rivalry, achievement journal and extra cards. */
const v62Reactions=new Map();
const v62OldAvatar=avatar;
avatar=function(p){
 const face=p.face||V61_FACES[Math.max(0,st?.players?.findIndex(x=>x.id===p.id)??0)%V61_FACES.length];
 return v62OldAvatar({...p,face}).replace('class="avatar v61-avatar"','class="avatar v61-avatar v62-avatar" data-v62-player="'+esc(p.id||'')+'" data-reaction="'+(v62Reactions.get(p.id)?.kind||'idle')+'"');
};
const v62EventCardOld=eventCard;eventCard=function(){const html=v62EventCardOld(),p=st?.event&&v5P(st.event.player);return p?html.replace(/<span class="sorteado-avatar"[^>]*>.*?<\/span>/,avatar(p)):html};
function v62React(p,kind){
 if(!p)return;const token={kind};v62Reactions.set(p.id,token);
 let visible=false;for(const el of document.querySelectorAll?.('[data-v62-player]')||[])if(el.dataset.v62Player===p.id){el.dataset.reaction=kind;visible=true}
 if(!visible&&screen==='game'&&!st?.v5Rival?.v62&&!st?.v6Alerts?.length){const main=app.querySelector?.('main');main?.insertAdjacentHTML?.('beforeend','<div class="v62-reaction-toast" data-v62-reaction-toast="'+esc(p.id)+'" role="status">'+avatar(p)+'<b>'+esc(p.name)+'</b><span>'+({celebrate:'Mandou bem!',penalty:'Prenda registrada',relieved:'Se livrou!',sad:'Não foi dessa vez!'})[kind]+'</span></div>')}
 setTimeout(()=>{if(v62Reactions.get(p.id)!==token)return;v62Reactions.delete(p.id);for(const el of document.querySelectorAll?.('[data-v62-reaction-toast]')||[])if(el.dataset.v62ReactionToast===p.id)el.remove();for(const el of document.querySelectorAll?.('[data-v62-player]')||[])if(el.dataset.v62Player===p.id)el.dataset.reaction='idle'},3200);
}
function v62Counts(){return new Map((st?.players||[]).map(p=>[p.id,p.penalties||0]))}
const v62AdvanceOld=advance;advance=function(type){if(st?.v5Rival?.v62)return;const before=v62Counts(),round=st?.round;v62AdvanceOld(type);if(type==='confirm'&&st?.round!==round)for(const p of st.players)v62React(p,(p.penalties||0)>(before.get(p.id)||0)?'penalty':'relieved')};
const v62ResolveOld=resolveEvent;resolveEvent=function(action,choice){const e=st?.event,prior=e?.result;v62ResolveOld(action,choice);if(e?.result&&!prior)v62React(v5P(e.player),e.result.ok?'celebrate':e.result.penalty?'penalty':'relieved')};
const v62CompleteOld=v5Complete;v5Complete=function(ok=true,ids=[],penalty=false){const event=st?.v5Event,before=v62Counts();v62CompleteOld(ok,ids,penalty);if(event)for(const id of new Set([...ids,...(event.ids||[])])){const p=v5P(id);if(p)v62React(p,(p.penalties||0)>(before.get(id)||0)?'penalty':ok&&ids.includes(id)?'celebrate':'relieved')}};
const v62RuleOld=v61RuleBreak;v61RuleBreak=function(id){const p=v5P(id),before=p?.penalties||0;v62RuleOld(id);if(p)v62React(p,p.penalties>before?'penalty':'relieved')};
function v62RivalQuestion(r){let blocked=new Set([...r.used,...(st.usedEvents.quiz||[])]);let pool=TRIVIA.filter(q=>!blocked.has(q.id));if(!pool.length)pool=TRIVIA.filter(q=>!r.used.includes(q.id));return pick(pool.length?pool:TRIVIA)}
function v62StartRival(ids=null,migrate=false){
 if(!st||st.event||st.v5Event||st.v5Boss||st.v5Rival?.v62)return false;
 const eligible=st.players.filter(p=>!p.noConf);if(eligible.length<2){st.v5Rival=null;st.v5RivalAt=st.round+rand(20,32);return false}
 const a=ids&&eligible.find(p=>p.id===ids[0])||pick(eligible),b=ids&&eligible.find(p=>p.id===ids[1]&&p.id!==a.id)||pick(eligible.filter(p=>p.id!==a.id));
 if(!migrate)snapshot();
 const r={v62:true,ids:[a.id,b.id],scores:[0,0],turn:0,used:[],result:null,question:null};st.v5Rival=r;
 const q=v62RivalQuestion(r);r.question=q.id;r.used.push(q.id);
 st.v5RivalAt=st.round+rand(20,32);
 if(migrate)st.v6Alerts=st.v6Alerts.filter(x=>x.title!=='RIVALIDADE');
 v6Alert('swords','RIVALIDADE',a.name+' × '+b.name,'5 rodadas, 10 perguntas no total. Só os dois rivais jogam!','DUELO EXCLUSIVO');persist();render();return true;
}
function v62RivalAnswer(index,skip=false){
 const r=st?.v5Rival;if(!r?.v62||r.result)return false;
 const q=tMap.get(r.question),p=v5P(r.ids[r.turn%2]);if(!q||!p||(!skip&&(!Number.isInteger(index)||index<0||index>=q.options.length)))return false;
 snapshot();const choice=skip?null:q.options[index],ok=!skip&&choice===q.answer,before=p.penalties||0;
 if(ok){p.correct++;v61GrantBase(p);r.scores[r.turn%2]+=10}else if(!skip){p.wrong++;addPenalty(p)}
 r.result={ok,choice,skipped:skip,penalty:(p.penalties||0)>before};
 st.usedEvents.quiz.push(q.id);if(!skip)st.events++;
 st.log.push({type:'quiz',item:q.id,player:p.id,ok,choice,skipped:skip,penalty:r.result.penalty,rival:true});
 v62React(p,ok?'celebrate':r.result.penalty?'penalty':'relieved');persist();render();
 if(!st.v6Alerts.length)v6Sfx(ok?'victory':skip?'page':'defeat');return true;
}
function v62RivalNext(){
 const r=st?.v5Rival;if(!r?.v62||!r.result)return false;snapshot();
 if(r.turn===9){
  const winner=r.scores[0]===r.scores[1]?null:v5P(r.ids[r.scores[0]>r.scores[1]?0:1]);
  if(winner){winner.v5Score+=15;v62React(winner,'celebrate')}
  st.log.push({type:'rivalry',winner:winner?.id||null,ids:[...r.ids],scores:[...r.scores]});
  const detail=v5P(r.ids[0]).name+' '+r.scores[0]+' × '+r.scores[1]+' '+v5P(r.ids[1]).name;
  st.v5Rival=null;v6Alert('swords','RIVALIDADE ENCERRADA',winner?winner.name+' venceu!':'Empate!',detail+(winner?' · +15 pts de bônus':''),'PLACAR FINAL');
 }else{r.turn++;r.result=null;const q=v62RivalQuestion(r);r.question=q.id;r.used.push(q.id)}
 persist();render();return true;
}
function v62RivalView(){
 const r=st.v5Rival,q=tMap.get(r.question),turn=r.turn%2,p=v5P(r.ids[turn]);
 if(!q||!p)return '<section class="glass">'+btn('Voltar à partida','v62leave','primary')+'</section>';
 const result=r.result;return '<section class="match-screen v62-rival"><div class="v62-rival-top"><div><span>RIVALIDADE</span><h2>Duelo exclusivo</h2></div><b>RODADA '+(Math.floor(r.turn/2)+1)+'/5</b></div><div class="v62-scoreboard">'+r.ids.map((id,i)=>{const x=v5P(id);return '<div class="v62-rival-player '+(turn===i?'active':'')+'">'+avatar(x)+'<b>'+esc(x.name)+'</b><strong>'+r.scores[i]+'</strong><small>'+ (turn===i?'VEZ DE JOGAR':'AGUARDANDO')+'</small></div>'}).join('<div class="v62-versus">'+v6Icon('swords')+'</div>')+'</div><div class="v62-turn-track">'+Array.from({length:10},(_,i)=>'<span class="'+(i<r.turn||(i===r.turn&&result)?'done':i===r.turn?'active':'')+'"></span>').join('')+'</div><section class="question special quiz v62-rival-question"><div class="eyebrow">'+esc(p.name)+' · PERGUNTA '+(r.turn+1)+'/10</div><h2>'+esc(q.shortText||q.text)+'</h2><div class="v62-options">'+q.options.map((opt,i)=>btn(esc(opt),'v62answer','v62-option '+(result?(opt===q.answer?'correct':opt===result.choice?'wrong':'') :''),'data-i="'+i+'" '+(result?'disabled':''))).join('')+'</div>'+(result?'<div class="v62-outcome '+(result.ok?'correct':'')+'">'+v6Icon(result.ok?'trophy':'info')+' '+(result.ok?'Acertou! +10 pontos':result.skipped?'Pergunta pulada':'Resposta: '+esc(q.answer))+'</div>'+btn(r.turn===9?'Ver vencedor':'Próximo rival','v62next','primary full'):btn('Pular pergunta','v62skip','ghost full'))+'</section><div class="v62-rival-foot">'+btn(v6Icon('bars')+' Placar geral','stats','small ghost')+btn('Encerrar duelo','v62leave','small ghost')+'</div></section>';
}
const v62OldGame=gameView;gameView=function(){return st?.v5Rival?.v62?v62RivalView():v62OldGame()};
const v62EventsOld=v5EventsView;v5EventsView=function(){let html=v62EventsOld();if(saved.settings.v5rivalry&&st.players.filter(p=>!p.noConf).length>=2&&!st.v5Rival)html=html.replace('<div class="v5-event-grid">','<div class="v5-event-grid">'+btn('<span>'+v6Icon('swords')+'</span><b>Rivalidade</b>','v62rival','v5-event-tile'));return html};
const V62_EXTRA_ACH=[
 ['quiz1','Crânio da mesa','1 quiz certo','person','Comum',p=>p.correct>=1],
 ['quiz5','Nerd do rolê','5 quizzes certos','person','Rara',p=>p.correct>=5],
 ['quiz15','Enciclopédia ambulante','15 quizzes certos','person','Épica',p=>p.correct>=15],
 ['challenge1','Topou o desafio','1 desafio concluído','person','Comum',p=>p.challenges>=1],
 ['challenge5','Sem vergonha nenhuma','5 desafios concluídos','person','Rara',p=>p.challenges>=5],
 ['rival1','Rei do x1','Vencer uma rivalidade','person','Épica',p=>st.log.some(x=>x.type==='rivalry'&&x.winner===p.id)],
 ['rival3','Dono da arena','Vencer 3 rivalidades','person','Lendária',p=>st.log.filter(x=>x.type==='rivalry'&&x.winner===p.id).length>=3],
 ['score100','MVP','100 pontos','person','Rara',p=>p.v5Score>=100],
 ['score300','Lenda dos pontos','300 pontos','person','Épica',p=>p.v5Score>=300],
 ['boss1','Caçador de bosses','Derrotar um boss','group','Rara',()=>st.v5BossLog.some(x=>x.win)],
 ['boss3','Esquadrão do caos','Derrotar três bosses','group','Épica',()=>st.v5BossLog.filter(x=>x.win).length>=3],
 ['supremo','Lenda da resenha','Derrotar Caos Supremo','group','Lendária',()=>st.v5BossLog.some(x=>x.win&&x.id==='supremo')],
 ['cards3','Estratégia de mestre','Ter três cartas na mão','person','Rara',p=>p.v5Inventory.length>=3]
];
function v62AchievementRows(){
 return [...ACH.map(([name,k,n],i)=>['original'+i,name,n+' '+k,k==='rodadas'?'group':'person',n>=15?'Épica':n>=5?'Rara':'Comum',p=>(k==='respostas'?p.yes:k==='confissões'?p.conf:k==='sorteios'?p.draw:st.completed)>=n]),...V62_EXTRA_ACH];
}
function v62Unlocked(row){return row[3]==='group'?(row[5]()?[{id:'group',name:'O grupo'}]:[]):st.players.filter(row[5])}
function v62Check(){
 if(!st)return;v61Init(st);let changed=false;saved.v62Achievements??={};const key=String(st.id);const prior=saved.v62Achievements[key];
 if(!prior){saved.v62Achievements[key]={...(st.v62AchievementSeen||{})};changed=true}
 const seen=saved.v62Achievements[key];st.v62AchievementSeen=seen;
 for(const row of v62AchievementRows()){const earned=v62Unlocked(row).filter(p=>!seen[row[0]+':'+p.id]);if(!earned.length)continue;for(const p of earned)seen[row[0]+':'+p.id]=true;changed=true;
 if(prior)v6Alert('trophy','CONQUISTA DESBLOQUEADA',row[1],earned.map(p=>p.name).join(', ')+' · '+row[2],row[4]);
 }
 const rank=gameLevel().name;if(st.v62Rank&&rank!==st.v62Rank&&!seen['rank:'+rank]){seen['rank:'+rank]=true;v6Alert('spark','NOVA ETAPA DA RESENHA',rank,'O grupo avançou de nível.','PROGRESSÃO');changed=true}
 if(st.v62Rank!==rank){st.v62Rank=rank;changed=true}if(changed)persist();
}
achievementsView=function(){const rows=v62AchievementRows();return '<div class="title-row"><h2>Conquistas</h2>'+btn('Estatísticas','stats','small ghost')+'</div><div class="v62-ach-summary">'+v6Icon('trophy')+' <strong>'+rows.filter(r=>v62Unlocked(r).length).length+' / '+rows.length+'</strong> desbloqueadas nesta partida</div><section class="glass v62-ach-list">'+rows.map(r=>{const earned=v62Unlocked(r);return '<div class="achievement '+(earned.length?'':'locked')+'"><span class="symbol">'+v6Icon(earned.length?'trophy':'lock')+'</span><div class="grow"><b>'+esc(r[1])+'</b><div class="muted smalltext">'+esc(r[2])+(earned.length?' · '+esc(earned.map(p=>p.name).join(', ')):'')+'</div></div><span class="v6-rarity">'+r[4]+'</span></div>'}).join('')+'</section>'};
V61_SOUNDS.achievement={notes:[55,60,64,67,72,76,79,84],step:.23,type:'triangle',bass:43,dur:2.6};
V61_SOUNDS.rank={notes:[48,55,60,67,72,76],step:.3,type:'sine',bass:36,dur:2.5};
const V62_CARDS={
 flash:['⚡','Flash','Sorteia outro jogador para um quiz relâmpago do baralho de eventos.','Rara','v5quiz'],
 virada:['🔄','Virada','Troca a pergunta atual por outra inédita.','Comum','reroll'],
 escudo:['🛡','Escudo coletivo','Concede uma imunidade a todos os outros jogadores.','Lendária','group-shield'],
 presente:['🃏','Presente surpresa','Dá uma carta aleatória a outro jogador.','Rara','gift'],
 confidente:['👁','Confidente','Sorteia outra pessoa para Sem filtro (ou Confissão sem +18).','Rara','nofilter'],
 tribunalextra:['⚖','Intimação','Sorteia outra pessoa para Tribunal.','Épica','tribunal'],
 rebobina:['🌀','Segunda chance','Sorteia nova pergunta da categoria atual.','Comum','same-cat'],
 blindado:['🛡','Blindado','Concede duas imunidades ao dono.','Épica','double-shield'],
 duelista:['⚔','Desafiante','Inicia rivalidade entre dois outros jogadores.','Lendária','rivals'],
 misterio:['🎭','Caixa misteriosa','Sorteia uma modalidade e outra pessoa.','Épica','random']
};
for(const [k,c] of Object.entries(V62_CARDS)){V5_CARDS[k]=c.slice(0,3);V6_RARITY[k]=c[3]}
const v62PickOld=v6CardPick;v6CardPick=function(){return Math.random()<.46?pick(Object.keys(V62_CARDS)):v62PickOld()};
function v62UseCard(id,i){
 const owner=v5P(id),key=owner?.v5Inventory[i],card=V62_CARDS[key];if(!card)return false;
 if(st.event||st.v5Event||st.v5Boss||st.v5Rival){notify('Termine o evento antes de usar esta carta.');return true}
 const others=v61Others(id),type=card[4];if(!['reroll','same-cat','double-shield'].includes(type)&&others.length<(type==='rivals'?2:1)){notify('Não há outros jogadores disponíveis. Carta guardada.');return true}
 const oldQ=qMap.get(st.q);if(type==='same-cat'&&!eligible().some(q=>q.category===oldQ?.category&&!st.used.includes(q.id))){notify('Sem outra pergunta inédita nesta categoria.');return true}
 snapshot();owner.v5Inventory.splice(i,1);
 if(type==='double-shield')owner.v5Shield+=2;
 else if(type==='group-shield')others.forEach(p=>p.v5Shield++);
 else if(type==='gift')v5Reward(pick(others),v6CardPick());
 else if(type==='reroll')nextQuestion();
 else if(type==='same-cat'){const q=pick(eligible().filter(x=>x.category===oldQ.category&&!st.used.includes(x.id)));st.q=q.id;st.used.push(q.id)}
 else if(type==='rivals'){const a=pick(others),b=pick(others.filter(p=>p.id!==a.id));open('game');v62StartRival([a.id,b.id]);return true}
 else {const p=pick(others);const t=type==='random'?pick(['quiz','conf','challenge',...(saved.settings.adult?['nofilter']:[]),'tribunal']):type==='nofilter'&&!saved.settings.adult?'conf':type;if(['quiz','conf','challenge'].includes(t)){const choose=choosePlayer;choosePlayer=()=>p;try{makeEvent(t)}finally{choosePlayer=choose}}else{v5Create(t==='v5quiz'?'quiz':t);if(st.v5Event)st.v5Event.ids=[p.id]}}
 persist();open('game');return true;
}
const v62OldAction=handleV5Action;handleV5Action=function(a,b){
 if(a==='v6dismiss'){const handled=v62OldAction(a,b);if(!st?.v6Alerts?.length){const r=st?.v5Rival,e=st?.event;if(r?.v62&&r.result)v62React(v5P(r.ids[r.turn%2]),r.result.ok?'celebrate':r.result.penalty?'penalty':'relieved');else if(e?.result)v62React(v5P(e.player),e.result.ok?'celebrate':e.result.penalty?'penalty':'relieved')}return handled}
 if(a==='v62rival'){open('game');v62StartRival();return true}
 if(st?.v5Rival?.v62){
  if(a==='v62answer'){v62RivalAnswer(Number(b.dataset.i));return true}
  if(a==='v62skip'){v62RivalAnswer(null,true);return true}
  if(a==='v62next'){v62RivalNext();return true}
  if(a==='v62leave'){confirmDialog('Encerrar a rivalidade?','Pontos já conquistados ficam registrados; sem bônus de vitória.','Encerrar',()=>{snapshot();st.v5Rival=null;persist();open('game')});return true}
  if(['next','skip','pick','manualevent','v5manual','v5usecard','v5rulebreak','v5events','v5cards','v5ruleview','all','none','undo','edit'].includes(a)||a.startsWith('v5power')){notify('Só os rivais jogam até o fim do duelo.');return true}
 }
 if(a==='v5usecard'&&v62UseCard(b.dataset.id,Number(b.dataset.i)))return true;
 return v62OldAction(a,b);
};
const v62RenderOld=render;render=function(){
 if(st){v61Init(st);if(screen==='game'&&st.v5Rival&&!st.v5Rival.v62&&!st.event&&!st.v5Event&&!st.v5Boss){if(v62StartRival(st.v5Rival.ids,true))return}
 if(st.v5Rival?.v62&&st.v5Rival.ids.some(id=>!v5P(id))){st.v5Rival=null;persist()}
 v62Check()}
 v62RenderOld();
};
render();
