'use strict';
/* V6: local, version-compatible game experience. All music is original synthesis. */
const V6_ICONS={
 dice:'M4 4h16v16H4z M8 8h.01 M16 16h.01 M12 12h.01 M16 8h.01 M8 16h.01',
 wheel:'M12 2v20 M2 12h20 M5 5l14 14 M19 5L5 19 M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20',
 shield:'M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6',
 crown:'M3 6l5 5 4-7 4 7 5-5-2 13H5z M5 22h14',
 card:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M12 7l3 5-3 5-3-5z',
 scroll:'M5 4h12a3 3 0 0 1 3 3v2h-5V7a3 3 0 0 0-6 0v12H5a2 2 0 0 1-2-2v-2h6 M9 19h10a2 2 0 0 0 2-2v-2h-9 M12 10h6',
 swords:'M3 3l4 1 13 13-3 3L4 7z M21 3l-4 1-5 5 M3 21l6-6 M15 21l6-6',
 flame:'M13 2c1 5-4 6-2 10 2-1 3-3 3-5 4 3 6 6 5 10a7 7 0 0 1-14 0c-1-5 3-8 8-15z',
 scale:'M12 3v18 M5 21h14 M4 6h16 M5 6l-3 7h6z M19 6l-3 7h6z',
 heart:'M12 21L3 12a5 5 0 0 1 7-7l2 2 2-2a5 5 0 0 1 7 7z M12 7l-3 5 6 2-3 7',
 spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
 bolt:'M13 2L4 14h7l-1 8 10-13h-8z',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
 flag:'M5 22V3 M5 4h14l-3 5 3 5H5',
 mask:'M3 5c6 0 7 2 9 2s3-2 9-2v8c-2 6-6 7-9 3-3 4-7 3-9-3z M6 10l3 1 M15 11l3-1',
 swap:'M3 7h17l-4-4 M20 17H3l4 4',
 money:'M3 5h18v14H3z M12 8v8 M9 10h4a2 2 0 0 1 0 4h-4',
 trophy:'M7 3h10v8a5 5 0 0 1-10 0z M7 5H3v3a4 4 0 0 0 4 4 M17 5h4v3a4 4 0 0 1-4 4 M12 16v5 M7 21h10',
 skull:'M5 17v-2a8 8 0 1 1 14 0v2h-4v4H9v-4z M8 11h.01 M16 11h.01 M12 15h.01',
 music:'M9 18V5l11-2v13 M9 18a3 3 0 1 1-3-3 M20 16a3 3 0 1 1-3-3',
 play:'M7 3l15 9-15 9z', pause:'M8 4v16 M16 4v16', close:'M5 5l14 14 M19 5L5 19',
 gear:'M12 3l2 3 4-1 1 4 3 3-3 3-1 4-4-1-2 3-2-3-4 1-1-4-3-3 3-3 1-4 4 1z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
 clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6v6l4 2',
 help:'M8 7a4 4 0 1 1 5 4v3 M12 18h.01', home:'M3 11l9-8 9 8v10h-6v-7H9v7H3z',
 bars:'M4 21V11h4v10 M10 21V3h4v18 M16 21v-7h4v7',
 fullscreen:'M9 3H3v6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',
 person:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-3a8 8 0 0 1 16 0v3',
 ghost:'M4 21V10a8 8 0 1 1 16 0v11l-4-3-4 3-4-3z M9 10h.01 M15 10h.01',
 brain:'M12 5c-5-6-11 3-7 6-3 4 0 9 5 8l2 2 2-2c5 1 8-4 5-8 4-3-2-12-7-6z M12 5v16 M5 11h4 M15 11h4',
 check:'M4 12l5 5 11-11', ring:'M9 3h6l3 4-6 6-6-6z M8 13a6 6 0 1 0 8 0', lips:'M3 12l6-5 3 2 3-2 6 5-5 5H8z M3 12h18'
};
function v6Icon(n){return '<svg class="v6-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(V6_ICONS[n]||V6_ICONS.spark)+'"/></svg>'}
const V6_GLYPHS={'👀':'eye','🚩':'flag','⚖':'scale','🕵':'eye','⚔':'swords','🎭':'mask','🔀':'swap','💋':'lips','🤡':'mask','💔':'heart','💸':'money','🌀':'wheel','🔥':'flame','📜':'scroll','🎰':'wheel','❔':'help','🔄':'swap','🎡':'wheel','🧠':'brain','😈':'flame','🐍':'eye','👻':'ghost','🤥':'mask','👑':'crown','🎲':'dice','💀':'skull','🛡':'shield','👁':'eye','🃏':'card','⚡':'bolt','🤫':'mask','🏆':'trophy','💍':'ring','🚫':'close','✦':'spark','◈':'dice','♜':'crown','▶':'play','Ⅱ':'pause','⚙':'gear','⌂':'home','◷':'clock','▥':'bars','⛶':'fullscreen','♫':'music','♪̸':'music','◇':'card'};
const v6ReplaceIcons=html=>html.replace(/(>)([^<>]+)(?=<)/g,(m,a,t)=>a+Object.entries(V6_GLYPHS).reduce((s,[glyph,icon])=>s.split(glyph).join(v6Icon(icon)),t));
const V6_RARITY={rei:'Rara',imune:'Rara',troca:'Comum',migue:'Comum',coringa:'Épica',duplo:'Lendária'};
const V6_FACES=['person','skull','ghost','flame','crown','mask','bolt','eye','shield','brain'];
const v6OldAvatar=avatar;avatar=p=>p.face&&V6_FACES.includes(p.face)?'<div class="avatar v6-avatar" style="--avatar:'+COLORS[(p.color||0)%COLORS.length]+'">'+v6Icon(p.face)+'</div>':v6OldAvatar(p);
const v6OldInit=v5Init;v5Init=function(g){v6OldInit(g);if(g){g.v6Alerts??=[];g.v6Draws??={};g.v6BossPhases??=[]}};
v5Init(st);
function v6Alert(icon,title,main,detail,rarity=''){if(!st)return;v5Init(st);st.v6Alerts.push({icon,title,main,detail,rarity});}
const v6RewardOld=v5Reward;v5Reward=function(p,key){if(!p||!saved.settings.v5cards)return;key=key||v6CardPick();v6RewardOld(p,key);saved.v6Cards??={};saved.v6Cards[key]=(saved.v6Cards[key]||0)+1;v6Alert('card','CARTA CONQUISTADA',p.name+' recebeu '+V5_CARDS[key][1],V5_CARDS[key][2],V6_RARITY[key]);};
function v6CardPick(){const list=['troca','troca','migue','migue','rei','imune','coringa','duplo'];return pick(list)}
const v6RuleOld=v5SetRule;v5SetRule=function(){v6RuleOld();if(st.v5Rules)v6Alert('scroll','NOVA REGRA',st.v5Rules.q.text,st.v5Rules.q.comment+' · '+(st.v5Rules.expires-st.round)+' rodadas. Quebra registrada no contador do modo com álcool.');};
const v6TickOld=v5Tick;v5Tick=function(){const prior=st?.v5Rival;v6TickOld();if(st?.v5Rival&&!prior&&!st.v5Rival.v62){const r=st.v5Rival;v6Alert('swords','RIVALIDADE',r.ids.map(id=>v5P(id)?.name||'').join(' × '),'5 rodadas para fazer mais pontos.');persist();render()}};
const v6PlayerOld=v5Player;v5Player=function(exclude=[]){v5Init(st);const valid=st.players.filter(p=>!p.noConf&&!exclude.includes(p.id));if(!valid.length)return null;let list=valid.filter(p=>p.id!==st.v6LastPlayer);if(!list.length)list=valid;const min=Math.min(...list.map(p=>(p.draw||0)+(st.v6Draws[p.id]||0)));const p=pick(list.filter(p=>(p.draw||0)+(st.v6Draws[p.id]||0)<=min+1));st.v6Draws[p.id]=(st.v6Draws[p.id]||0)+1;st.v6LastPlayer=p.id;return p};
const v6CreateOld=v5Create;v5Create=function(type,boss=false){if(type==='duel'&&st.players.filter(p=>!p.noConf).length<2)type='prefer';if(!st.players.some(p=>!p.noConf)&&['single','lie','duel','three','kiss','twist','quiz'].includes(V5_TYPES[type]?.kind||type))type='prefer';const ok=v6CreateOld(type,boss);if(ok&&st.v5Event.ids.length)st.v5Event.v6Reveal=true;return ok};
const v6MakeOld=makeEvent;makeEvent=function(type){const ok=v6MakeOld(type);if(ok)st.event.v6Reveal=true;return ok};
const v6BossStartOld=v5Encounter;v5Encounter=function(){if(st&&!st.v5Boss)st.v6BossPhases=[];v6BossStartOld()};
const v6CompleteOld=v5Complete;v5Complete=function(ok=true,ids=[],penalty=false){const boss=st?.v5Boss;if(boss?.stage==='fight'){st.v6BossPhases??=[];st.v6BossPhases[boss.phase]=ok}v6Sfx(boss?.stage==='fight'?(ok?'damage':'wrong'):(ok?'right':'wrong'));v6CompleteOld(ok,ids,penalty)};
const v6BossFinishOld=v5BossFinish;v5BossFinish=function(skip=false){v6BossFinishOld(skip);v6Sfx(st?.v5Boss?.win?'victory':'defeat')};
const v6HeaderOld=v5BossHeader;v5BossHeader=function(){const b=v5BossDef(),s=st.v5Boss;if(!b||!s||s.stage!=='fight')return v6HeaderOld();return '<div class="v6-boss-fight rarity-'+esc(b[3].toLowerCase())+'">'+v5BossArt(b)+'<div class="v6-boss-info"><strong>'+esc(b[1])+'</strong><div class="row"><span>Fase '+(s.phase+1)+'/8</span><b>'+s.hp+' / 100 HP</b></div><div class="v5-hp"><i style="width:'+s.hp+'%"></i></div><div class="v6-phases">'+Array.from({length:8},(_,i)=>'<span class="'+(i<s.phase?(st.v6BossPhases?.[i]?'hit':'miss'):i===s.phase?'active':'')+'">'+(i<s.phase?(st.v6BossPhases?.[i]?v6Icon('check'):v6Icon('close')):i+1)+'</span>').join('')+'</div><small>Faltam '+Math.ceil(s.hp/20)+' acertos · '+(8-s.phase)+' chances</small></div></div>'};
const V6_SHORT={likely:'Provável',flag:'Red Flag',tribunal:'Tribunal',lie:'Detector',duel:'Duelo',three:'V ou M',prefer:'Prefere?',kiss:'Beija/casa',cancel:'Cancelado',cheat:'Traição?',price:'Quanto?',twist:'Plot twist',nofilter:'Sem filtro'};
const V6_COLORS=['#8c3655','#335a9f','#966226','#266c70','#6e499b','#a14b34','#2d7290','#734267','#4e7a49','#8b6741','#4c4f8b','#a53f6d','#436b86','#69602f','#655092','#3e8474'];
function v6Options(e){if(e.type==='category')return [...new Set(eligible().map(q=>q.category))].map(k=>({key:k,label:k}));const extras=Object.entries(EVENT_CONFIG).filter(([k])=>enabledEvents().includes(k)&&st.players.some(p=>!p.noConf)).map(([k])=>({key:'base:'+k,label:{conf:'Confissão',challenge:'Desafio',quiz:'Quiz'}[k]}));return [...v5Allowed().map(k=>({key:k,label:V5_TYPES[k].name})),...extras]}
function v6Wheel(e){const list=e.v6Wheel?.list||v6Options(e),n=list.length;if(!n)return '<p>Nenhuma opção habilitada.</p>'+btn('Voltar','v5skip','full');const step=360/n;const g='conic-gradient('+list.map((x,i)=>V6_COLORS[i%V6_COLORS.length]+' '+(i*step)+'deg '+((i+1)*step)+'deg').join(',')+')';return '<div class="v6-wheel-wrap"><div class="v6-pointer"></div><div class="v6-wheel '+(e.v6Wheel?'settled':'')+'" style="--wheel-angle:'+(e.v6Wheel?.angle||0)+'deg;background:'+g+'">'+list.map((o,i)=>'<span class="v6-wheel-label" style="--a:'+((i+.5)*step)+'deg">'+esc(V6_SHORT[o.key]||o.label)+'</span>').join('')+'<div class="v6-hub">'+v6Icon('wheel')+'</div></div></div>'+(e.v6Wheel?'<div class="v6-wheel-result"><strong>'+esc(list[e.v6Wheel.index].label)+'</strong></div>'+btn('Continuar','v6wheelgo','primary full'):btn('Girar roleta','v6wheelspin','primary full'))};
function v6Mystery(e){return '<div class="v6-mystery '+(e.v6Mystery?'opened':'')+'">'+v6Icon(e.v6Mystery?'spark':'card')+'<strong>'+(e.v6Mystery?esc(e.v6Mystery.label):'?')+'</strong></div>'+btn(e.v6Mystery?'Jogar evento':'Virar carta',e.v6Mystery?'v6mysterygo':'v6mysteryflip','primary full')};
const v6EventOld=v5EventView;v5EventView=function(){const e=st.v5Event;if(e&&['roulette','category','mystery'].includes(e.type)){const label={roulette:'Roleta do caos',category:'Roleta de categorias',mystery:'Rodada misteriosa'}[e.type];return v5Shell('<section class="v5-event-card v6-random"><div class="v5-event-label">'+v6Icon(e.type==='mystery'?'card':'wheel')+' '+label+'</div>'+(e.type==='mystery'?v6Mystery(e):v6Wheel(e))+btn('Pular','v5skip','ghost full')+'</section>')}let html=v6EventOld();if(e?.type==='tribunal'&&e.stage===0){html=html.replace(/<div class="v5-choices">.*?<\/div>/,btn('Ouvir a defesa','v6defend','primary full')).replace('O jogador se defende. A galera decide se é culpado.','Leia a acusação para o jogador.');}if(e?.type==='tribunal'&&e.stage===1)html=html.replace('O jogador se defende. A galera decide se é culpado.','A mesa vota: inocente ou culpado?');return html};
function v6Dispatch(key){st.v5Event=null;if(key.startsWith('base:'))makeEvent(key.slice(5));else v5Create(key);persist();render()}
const v6ModeOld=v5ModePanel;v5ModePanel=function(){const m=v5mode();return v6ModeOld().replace('</div><details','</div><p class="v6-mode-info">'+esc(m.name)+' · eventos a cada '+v5Interval().join('–')+' rodadas · bosses a cada '+v5Range().join('–')+' rodadas</p><details')};
const v6SetupOld=setupView;setupView=function(){let html=v6SetupOld();return html.replace(/(<div class="playerline">)(.*?)(<input aria-label="Nome do jogador (\d+)")/g,(m,a,b,c,i)=>a+btn(b,'v6avatar','v6-avatar-button','data-i="'+(Number(i)-1)+'" aria-label="Trocar avatar"')+c)};
const v6HomeOld=homeView;homeView=function(){return v6HomeOld().replace('</div></section>',menuButton(v6Icon('card'),'Álbum de cartas','v6album')+'</div></section>')};
const v6GameOld=gameView;gameView=function(){const html=v6GameOld();const r=st?.v5Rival;if(!r||!r.ids.every(id=>v5P(id)))return html;const points=r.ids.map((id,i)=>({name:v5P(id).name,score:v5P(id).v5Score-r.scores[i]}));return html.replace(/(<div class="arena-hud">)/,'<div class="v6-rival-score">'+v6Icon('swords')+' <b>'+esc(points[0].name)+'</b> '+points[0].score+' × '+points[1].score+' <b>'+esc(points[1].name)+'</b><small> · '+Math.max(0,r.end-st.round)+' rodadas</small></div>$1')};
const v6ResultOld=v5ResultView;v5ResultView=function(){return v6ResultOld().replace('v5-result"','v5-result v6-ceremony"')};
const v6CardsOld=v5CardsView;v5CardsView=function(){return v6CardsOld().replace(/<b>([^<]+)<\/b><small>/g,(m,x)=>{const k=Object.keys(V5_CARDS).find(k=>x.includes(V5_CARDS[k][1]));return k?'<b>'+x+'</b><span class="v6-rarity">'+V6_RARITY[k]+'</span><small>':m})};
function v6Album(){return '<div class="v6-album"><div class="title-row"><h2>Álbum de cartas</h2>'+btn('Menu','home','small')+'</div><div class="v6-album-grid">'+Object.entries(V5_CARDS).map(([k,c])=>{const n=saved.v6Cards?.[k]||0;return '<div class="v6-collect '+(n?'':'locked')+'"><div class="v6-collect-icon">'+v6Icon(n?V6_GLYPHS[c[0]]||'card':'help')+'</div><span class="v6-rarity">'+V6_RARITY[k]+'</span><h3>'+esc(c[1])+'</h3><p>'+esc(c[2])+'</p><b>'+(n?'Encontrada '+n+'×':'Não descoberta')+'</b></div>'}).join('')+'</div></div>'}
function v6Popup(){if(!st||screen!=='game')return '';const alert=st.v6Alerts?.[0];let e=st.event||st.v5Event;const drawn=e?.v6Reveal&&!e.result;if(!alert&&!drawn)return '';let body;if(alert){body='<div class="v6-popup-icon">'+v6Icon(alert.icon)+'</div><span class="v6-rarity">'+esc(alert.rarity||'EVENTO ESPECIAL')+'</span><h2>'+esc(alert.title)+'</h2><h3>'+esc(alert.main)+'</h3><p>'+esc(alert.detail)+'</p>'}else{const ids=e.ids||[e.player],people=ids.map(v5P).filter(Boolean);if(!people.length)return '';body='<div class="v6-popup-icon">'+v6Icon('dice')+'</div><span class="v6-rarity">SORTEIO</span><div class="v6-draw-preview">'+st.players.slice(0,12).map(p=>'<span>'+avatar(p)+'</span>').join('')+'</div><div class="v6-draw-reel">'+people.map(p=>'<div>'+avatar(p)+'<h2>'+esc(p.name)+'</h2></div>').join('')+'</div><h3>'+(people.length===2?'Duelo!':'É a sua vez!')+'</h3>'}return '<div class="v6-overlay"><section class="v6-popup '+(alert?.icon==='trophy'?'v62-ach-popup':alert?.icon==='spark'?'v62-rank-popup':'')+'" role="dialog" aria-modal="true" aria-label="'+(alert?'Novo evento':'Jogador sorteado')+'">'+body+btn('Continuar','v6dismiss','primary full')+'</section></div>'}
let v6SeenPopup='',v6SpinTimer=null;
const v6RenderOld=render;render=function(){v6RenderOld();if(screen==='v6album')app.innerHTML=header()+'<main class="v6-album-page">'+v6Album()+'</main>';const popup=v6Popup();app.innerHTML=v6ReplaceIcons(app.innerHTML)+popup;if(popup){app.querySelector?.('main')?.setAttribute?.('inert','');app.querySelector?.('header')?.setAttribute?.('inert','');}const sig=popup?(st.v6Alerts?.[0]?.title+':'+st.v6Alerts?.[0]?.main+':'+(st.event?.player||st.v5Event?.ids?.join(',')||'')):'';if(sig&&sig!==v6SeenPopup)v6Sfx(st.v6Alerts?.[0]?.icon==='trophy'?'achievement':st.v6Alerts?.[0]?.icon==='spark'?'rank':st.v6Alerts?.[0]?.icon==='card'?'card':st.v6Alerts?.[0]?.icon==='scroll'?'rule':st.v6Alerts?.[0]?.icon==='swords'?'duel':('draw-'+(st.event?.type||st.v5Event?.type||'generic')));v6SeenPopup=sig;};
const v6SettingsOld=settingsView;settingsView=function(){return v6SettingsOld()+'<section class="glass"><h3>Efeitos sonoros</h3><label class="settings-row">Volume dos efeitos <input type="range" min="0" max="100" value="'+(saved.settings.v6Fx??55)+'" data-setting="v6Fx"></label><label class="label"><input type="checkbox" data-setting="v6Vibrate" '+(saved.settings.v6Vibrate?'checked':'')+'> Vibração nos eventos (quando disponível)</label></section>'};
const v6ActionOld=handleV5Action;handleV5Action=function(a,b){const e=st?.v5Event;if(a==='v6album'){open('v6album');return true}if(a==='v6avatar'){const p=draft[Number(b.dataset.i)];if(p){p.face=V6_FACES[(V6_FACES.indexOf(p.face)+1)%V6_FACES.length];render()}return true}if(a==='v6dismiss'){if(st.v6Alerts?.length)st.v6Alerts.shift();else if(st.event)st.event.v6Reveal=false;else if(e)e.v6Reveal=false;persist();render();return true}
if(a==='v6wheelspin'&&e){if(e.v6Wheel)return true;const list=v6Options(e);if(!list.length)return true;const index=rand(0,list.length-1);e.v6Wheel={list,index,angle:1800-(index+.5)*360/list.length};persist();render();const wheel=app.querySelector?.('.v6-wheel');const next=app.querySelector?.('[data-action="v6wheelgo"]');if(wheel?.animate&&saved.settings.motion&&!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){next.disabled=true;const result=app.querySelector('.v6-wheel-result');if(result)result.style.visibility='hidden';const anim=wheel.animate([{transform:'rotate(0deg)'},{transform:'rotate('+e.v6Wheel.angle+'deg)'}],{duration:3400,easing:'cubic-bezier(.12,.6,.08,1)'});for(let j=0;j<14;j++)setTimeout(()=>{if(st?.v5Event===e)v6Sfx('tick')},Math.round(3150*(j/14)**1.7));anim.onfinish=()=>{next.disabled=false;if(result)result.style.visibility='visible';v6Sfx('right')}}else v6Sfx('right');return true}
if(a==='v6wheelgo'&&e?.v6Wheel){snapshot();const key=e.v6Wheel.list[e.v6Wheel.index].key;if(e.type==='category'){st.v5Event=null;v5SetCategory(key);persist();render()}else v6Dispatch(key);return true}
if(a==='v6mysteryflip'&&e){const list=v6Options(e);if(list.length){e.v6Mystery=pick(list);persist();v6Sfx('card');render()}return true}
if(a==='v6mysterygo'&&e?.v6Mystery){snapshot();v6Dispatch(e.v6Mystery.key);return true}
if(a==='v6defend'&&e?.type==='tribunal'){e.stage=1;persist();render();return true}
if(a==='v5choice'&&e?.type==='tribunal'&&e.stage===0)return true;

if(a==='v5bossaccept')v6Sfx('boss');else if(a==='v5usecard')v6Sfx('card');else if(a==='v5rulebreak')v6Sfx('rule');else if(a==='v5quiz')v6Sfx(e?.q.options[Number(b.dataset.i)]===e?.q.answer?'right':'wrong');else if(a==='next'||a==='skip'||a==='eventnext')v6Sfx('page');
return v6ActionOld(a,b)};
/* 15 original boss arrangements: tempo, chords, rhythm, voicing, timbre and melody. */
const V6_TRACKS={
 demonio:[142,[38,34,41,36],'triangle','sawtooth',[0,3,6,8,11,14],[0,2,6,9,12],[0,3,7,6,12,10,7,3],.85],
 ex:[86,[45,41,48,43],'sine','triangle',[0,7,11],[2,6,10,14],[7,12,10,7,5,3,0,3],.45],
 fofoca:[116,[43,46,48,40],'triangle','sine',[0,5,8,13],[1,4,7,10,13],[0,3,6,7,10,9,5,2],.62],
 palhaco:[150,[48,43,46,41],'triangle','square',[0,4,8,12],[0,3,6,9,12,15],[0,4,7,12,11,8,6,3],.55],
 sabichao:[124,[48,50,45,43],'square','triangle',[0,6,8,14],[2,4,6,10,12,14],[0,7,12,14,19,14,12,7],.63],
 juiz:[76,[36,34,41,31],'triangle','sawtooth',[0,8,12],[0,8],[0,7,3,12,10,7,3,0],.25],
 fantasma:[68,[38,39,33,34],'sine','sine',[0,12],[3,7,13],[0,1,7,6,13,12,1,0],.18],
 mentiroso:[103,[40,43,37,42],'triangle','square',[0,3,9,13],[1,6,11,15],[0,6,3,9,7,1,8,3],.55],
 redflag:[162,[36,39,34,37],'sine','square',[0,3,6,8,11,14],[0,2,4,6,8,10,12,14],[0,12,7,3,6,10,13,7],.92],
 soberano:[96,[38,34,41,36],'triangle','sawtooth',[0,4,10,12],[0,4,8,12],[0,7,12,15,14,10,7,3],.48],
 mercenario:[94,[43,40,38,41],'triangle','triangle',[0,5,8,11,14],[3,7,10,15],[0,3,7,10,12,10,5,3],.66],
 proibidao:[130,[36,36,39,34],'sine','square',[0,3,7,8,10,14],[0,4,7,11,14],[0,7,3,12,10,7,6,3],.87],
 manipulador:[128,[40,37,38,43],'sawtooth','triangle',[0,4,8,12],[1,3,5,7,9,11,13,15],[0,1,5,8,7,13,10,6],.72],
 apostador:[112,[48,45,41,43],'triangle','sine',[0,6,10,13],[1,4,7,9,12,15],[0,4,7,10,14,12,9,5],.56],
 supremo:[154,[33,36,31,34],'sawtooth','square',[0,2,5,8,10,13],[0,3,6,8,11,14],[0,7,1,8,3,10,6,13],.98]
};
const v6AmbientOld=playStep;let v6TrackLast='';
playStep=function(t,i){const s=st?.v5Boss,b=s&&v5BossDef();if(!b||s.stage!=='fight'){v6AmbientOld(t,i);return}const [bpm,roots,bass,lead,kicks,melody,notes,drive]=V6_TRACKS[b[0]],k=i%16,bar=Math.floor(i/16)%4,root=roots[bar],low=s.hp<=40;if(kicks.includes(k)){toneAt(t,33,.16,.22,'sine',-10);toneAt(t,root+(k===14?12:0),60/bpm*.6,.13,bass)}if(k===4||k===12)noiseAt(t,.12,.06+drive*.03,1000+drive*2200);if(k%2===0||low)noiseAt(t,.035,.012+drive*.01,6500);if(melody.includes(k)){const j=(melody.indexOf(k)+bar*2)%notes.length;toneAt(t,root+24+notes[j],60/bpm*(drive>.7?.22:.6),.05,lead)}if(k===0||(!drive&&k===8)){[0,3,7].forEach((n,j)=>toneAt(t+j*.015,root+12+n,Math.min(1.6,60/bpm*3),.025,drive>.65?'triangle':'sine'))}if(low&&k===15)toneAt(t,root+36,.08,.04,'triangle')};
musicTick=function(){if(!musicCtx||musicCtx.state!=='running')return;const id=st?.v5Boss?.stage==='fight'?st.v5Boss.id:'ambient',now=musicCtx.currentTime;if(id!==v6TrackLast){v6TrackLast=id;musicStep=0;musicNext=now+.05;musicBus?.gain.setTargetAtTime(0,now,.04);musicBus?.gain.setTargetAtTime((Number(saved.settings.volume)||0)/100*.6,now+.1,.12)}const bpm=V6_TRACKS[id]?.[0]||104;if(musicNext<now-.1)musicNext=now+.05;while(musicNext<now+.12){playStep(musicNext,musicStep);musicStep=(musicStep+1)%64;musicNext+=60/bpm/4}};
const V6_FX={page:[[67,.04],[74,.06]],draw:[[52,.07],[55,.07],[60,.07],[67,.13]],card:[[60,.08],[64,.08],[67,.08],[76,.22]],rule:[[36,.16],[48,.12],[55,.22]],right:[[69,.08],[76,.14]],wrong:[[55,.12],[46,.2]],boss:[[33,.25],[36,.18],[31,.4]],damage:[[43,.10],[31,.14]],victory:[[60,.1],[64,.1],[67,.1],[72,.3]],defeat:[[60,.15],[55,.15],[48,.3]],tick:[[74,.025]],spin:[[55,.06],[57,.06],[59,.06],[61,.06],[63,.06],[65,.06]]};
let v6FxCtx;
function v6Sfx(name){if(!saved.settings.sound)return;try{if(saved.settings.v6Vibrate&&['boss','rule','card','victory'].includes(name))navigator.vibrate?.(45);const A=window.AudioContext||window.webkitAudioContext;if(!A)return;v6FxCtx??=new A();const ctx=v6FxCtx;ctx.resume?.().catch(()=>{});const volume=Number(saved.settings.v6Fx??55)/100*.13;let at=ctx.currentTime+.012;for(const [note,d] of V6_FX[name]||V6_FX.page){const o=ctx.createOscillator(),g=ctx.createGain();o.type=['damage','boss','rule'].includes(name)?'triangle':'sine';o.frequency.value=midi(note);o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),at+.007);g.gain.exponentialRampToValueAtTime(.0001,at+d);o.start(at);o.stop(at+d+.01);at+=d*.85}}catch{}}
beep=function(){v6Sfx('page')};
const v6ResolveOld=resolveEvent;resolveEvent=function(a,c){const e=st?.event;if(e&&!e.result&&a!=='skip')v6Sfx(e.type==='quiz'?(eventItem(e).answer===c?'right':'wrong'):(a==='accept'?'right':'wrong'));v6ResolveOld(a,c)};
render();
