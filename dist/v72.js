'use strict';
/* V7.2: rhythm director, real challenge completion, meaningful achievement alerts. */
const V72_DEFAULT={v72AdultMix:'balanced',v72AchAlerts:'special'};
saved.settings={...V72_DEFAULT,...saved.settings};
if(!saved.settings.v72Migrated){if(saved.settings.v5mode==='proibidao'&&saved.settings.categories.length===1&&saved.settings.adult)saved.settings.categories=CATS.slice();saved.settings.v72Migrated=true;if(st?.v6Alerts)st.v6Alerts=st.v6Alerts.filter(a=>!['trophy','spark'].includes(a.icon));persist()}
const v72SpecialMap=new Map(Object.values(V5_BANKS).flat().map(q=>[q.id,q]));
function v72LogCard(x){if(x.q)return qMap.get(x.q);if(x.qref)return qMap.get(x.qref);return x.item&&(cMap.get(x.item)||dMap.get(x.item)||tMap.get(x.item)||v72SpecialMap.get(x.item))}
function v72Recent(g=st,n=12){return (g?.log||[]).slice(-80).map(v72LogCard).filter(Boolean).slice(-n)}
function v72IsAdult(q){return q?.ageRating===18}
function v72Spicy(){return saved.settings.v72AdultMix==='spicy'||saved.settings.v5late||saved.settings.v5mode==='proibidao'}
function v72NeedsBreak(recent=v72Recent()){const max=v72Spicy()?2:1;return recent.length>=max&&recent.slice(-max).every(v72IsAdult)}
function v72AgePool(pool,recent=v72Recent()){
 const mild=pool.filter(q=>!v72IsAdult(q)),hot=pool.filter(v72IsAdult);if(!saved.settings.adult)return mild;
 if(!hot.length||!mild.length)return pool;
 if(v72NeedsBreak(recent))return mild;
 const target=v72Spicy()?.45:.27,history=recent.slice(-7),count=history.filter(v72IsAdult).length;
 if(count>= (v72Spicy()?3:2))return mild;
 const chance=history.length&&count===0?Math.min(.65,target+.15):target;
 return Math.random()<chance?hot:mild;
}
function v72Family(q){return q?.v72Family||q?.v7Family||q?.stem||q?.id}
function v72Pick(pool,recent=[],limit=35){
 if(!pool.length)return null;
 const avoid=new Set(recent.slice(-limit).map(v72Family));const fresh=pool.filter(q=>!avoid.has(v72Family(q)));
 // Prefer genuinely different stories, then prefer written/quality-checked content.
 let candidates=fresh.length?fresh:pool;
 // V7.3: favor direct, demanding prompts inside the age class already selected.
 const stronger=candidates.filter(q=>globalThis.V74_AUDIT?q.v74Strong:q.v73Strong);if(stronger.length)candidates=stronger;
 const newStrong=candidates.filter(q=>q.v73Authored);if(!globalThis.V74_AUDIT&&newStrong.length&&Math.random()<.88)candidates=newStrong;
 const good=candidates.filter(q=>(q.v72Quality??2)>=2),ok=candidates.filter(q=>(q.v72Quality??2)>0);
 candidates=good.length?good:ok.length?ok:candidates;
 const curated=candidates.filter(q=>q.v72Curated),formats=recent.slice(-3).map(q=>q.v72Format).filter(Boolean);
 const diffFormat=candidates.filter(q=>q.v72Format&&!formats.includes(q.v72Format));
 if(diffFormat.length&&candidates.some(q=>q.v72Format))candidates=diffFormat;
 const authored=candidates.filter(q=>q.v72Handwritten);if(!globalThis.V74_AUDIT&&authored.length&&Math.random()<.40)candidates=authored;
 const direct=candidates.filter(q=>q.v72Curated||q.v7Curated);
 if(!globalThis.V74_AUDIT&&direct.length&&Math.random()<.72)candidates=direct;
 return pick(candidates);
}
function v72DeckPool(all,used,lookup){const known=new Set(used),available=all.filter(q=>!known.has(q.id));const valid=available.filter(q=>(q.v72Quality??2)>0);return valid.length?valid:all.some(q=>(q.v72Quality??2)>0)?all.filter(q=>(q.v72Quality??2)>0):available.length?available:all}
function v72TakeQuestion({forceMild=false,category=null}={}){
 if(!st)return false;v7Init();let all=eligible().filter(q=>!category||q.category===category);
 if(!all.length)return false;let pool=v72DeckPool(all,st.used,qMap);
 // Do not let deck exhaustion force an adult streak if unselected nonadult cards can be replayed.
 const recent=v72Recent(),mild=all.filter(q=>!v72IsAdult(q));
 if((forceMild||v72NeedsBreak(recent))&&mild.length&&!pool.some(q=>!v72IsAdult(q)))pool=mild;
 if(forceMild&&mild.length)pool=pool.filter(q=>!v72IsAdult(q));else pool=v72AgePool(pool,recent);
 if(!pool.length)return false;
 const prev=qMap.get(st.q),different=pool.filter(q=>q.category!==prev?.category);if(different.length)pool=different;
 const oldQs=st.used.slice(-70).map(x=>qMap.get(x)).filter(Boolean);const custom=pool.filter(q=>q.v7Custom);
 const q=custom.length&&Math.random()<.16?pick(custom):v72Pick(pool,[...oldQs,...recent],50);
 if(!q)return false;st.q=q.id;if(!st.used.includes(q.id))st.used.push(q.id);else {st.used=st.used.filter(x=>x!==q.id);st.used.push(q.id)}if(q.v7Custom)st.v7CustomItems[q.id]=q;qMap.set(q.id,q);return true;
}
nextQuestion=function(){return v72TakeQuestion()};
v5SetCategory=function(c){if(v72TakeQuestion({category:c})){selected.clear();notify('Categoria: '+c)}};
v5Eligible=function(type){return (V5_BANKS[type]||[]).filter(q=>saved.settings.adult||!v72IsAdult(q))};
v5Draw=function(type){
 const all=type==='quiz'?TRIVIA:v5Eligible(type);if(!all.length)return null;const used=st.v5Used[type]||[],map=type==='quiz'?tMap:v72SpecialMap;let pool=v72DeckPool(all,used,map);
 const recent=v72Recent();if(v72NeedsBreak(recent)&&all.some(q=>!v72IsAdult(q))&&!pool.some(q=>!v72IsAdult(q)))pool=all.filter(q=>!v72IsAdult(q));pool=v72AgePool(pool,recent);
 const q=v72Pick(pool,[...used.slice(-40).map(id=>map.get(id)).filter(Boolean),...recent]);if(!q)return null;(st.v5Used[type]??=[]).push(q.id);if(st.v5Used[type].length>all.length+50)st.v5Used[type]=st.v5Used[type].slice(-50);return q
};
let v72Manual=false;
const v72CreateOld=v5Create;v5Create=function(type,boss=false){
 if(type==='nofilter'&&!v72Manual&&v72NeedsBreak()){
  const alternatives=v5Allowed().filter(k=>k!=='nofilter'&&v5Eligible(k).some(q=>!v72IsAdult(q)));
  type=boss?'quiz':alternatives.length?pick(alternatives):'quiz';
 }
 return v72CreateOld(type,boss)
};
makeEvent=function(type){
 if(!st)return false;const who=choosePlayer();if(!who)return false;
 const active=enabledEvents();if(!type){const diff=active.filter(k=>k!==st.lastEvent);type=pick(diff.length?diff:active)}if(!active.includes(type))return false;
 const all=EVENT_BANKS[type].filter(q=>saved.settings.adult||!v72IsAdult(q));const used=st.usedEvents[type]||[];const map=type==='conf'?cMap:type==='challenge'?dMap:tMap;let pool=v72DeckPool(all,used,map);const recent=v72Recent();
 if(v72NeedsBreak(recent)&&all.some(q=>!v72IsAdult(q))&&!pool.some(q=>!v72IsAdult(q)))pool=all.filter(q=>!v72IsAdult(q));pool=v72AgePool(pool,recent);
 const q=v72Pick(pool,[...used.slice(-50).map(id=>map.get(id)).filter(Boolean),...recent]);if(!q)return false;
 who.draw++;st.lastDraw=who.id;st.lastEvent=type;(st.usedEvents[type]??=[]).push(q.id);if(st.usedEvents[type].length>all.length+50)st.usedEvents[type]=st.usedEvents[type].slice(-50);
 st.event={type,player:who.id,item:q.id,result:null,v6Reveal:true};st.events++;st.until=schedule();return true
};
// Normal round may have been preselected before a special event. Recheck when it is actually displayed.
function v72RebalancePending(){if(!st||screen!=='game'||v7Busy()||selected.size||!v72NeedsBreak())return false;const q=qMap.get(st.q);if(!v72IsAdult(q)||!eligible().some(x=>!v72IsAdult(x)))return false;return v72TakeQuestion({forceMild:true})}
// Use editorial display corrections without rewriting old IDs or answer records.
for(const q of [...QUESTIONS,...CONFESSIONS,...CHALLENGES,...TRIVIA,...Object.values(V5_BANKS).flat()])if(q.v72Text)q.shortText=q.v72Text;

/* Keep achievements in the collection, but only major milestones interrupt play. */
function v72AchievementInit(){if(!st)return;st.v72AchievementFeed??=[];st.v72AchievementPending??=[];st.v72LastMajor??=-999;st.v72LastMinor??=-999;}
function v72IsMajor(row){return ['Épica','Lendária'].includes(row[4])||row[0]==='boss1'}
v62Check=function(){
 if(!st)return;v61Init(st);v72AchievementInit();let changed=false;saved.v62Achievements??={};const key=String(st.id),prior=saved.v62Achievements[key];
 if(!prior){saved.v62Achievements[key]={...(st.v62AchievementSeen||{})};changed=true}
 const seen=saved.v62Achievements[key];st.v62AchievementSeen=seen;
 const unlocked=[];
 for(const row of v62AchievementRows()){const people=v62Unlocked(row).filter(p=>!seen[row[0]+':'+p.id]);if(!people.length)continue;
  for(const p of people)seen[row[0]+':'+p.id]=true;
  const entry={id:row[0],name:row[1],detail:row[2],rarity:row[4],people:people.map(p=>p.name),round:st.round};
  st.v72AchievementFeed.push(entry);if(prior&&v72IsMajor(row))st.v72AchievementPending.push(entry);unlocked.push(entry);changed=true;
 }
 st.v72AchievementFeed=st.v72AchievementFeed.slice(-60);st.v72AchievementPending=st.v72AchievementPending.slice(-12);
 const rank=gameLevel().name;if(st.v62Rank!==rank){st.v62Rank=rank;seen['rank:'+rank]=true;changed=true}
 // Never interrupt a duel, boss, draw, or another alert. At most one major notification per eight rounds.
 if(saved.settings.v72AchAlerts!=='quiet'&&screen==='game'&&!v7Busy()&&!modal&&!st.v6Alerts.length&&st.v72AchievementPending.length&&st.round-st.v72LastMajor>=8){
  const entries=st.v72AchievementPending.splice(0);const priority=x=>x.rarity==='Lendária'?3:x.rarity==='Épica'?2:1;entries.sort((a,b)=>priority(b)-priority(a));const a=entries[0];
  v6Alert('trophy','CONQUISTA DESBLOQUEADA',a.name,a.people.join(', ')+' · '+a.detail+(entries.length>1?' · +'+(entries.length-1)+' no álbum':''),a.rarity);st.v72LastMajor=st.round;changed=true
 }
 if(saved.settings.v72AchAlerts==='quiet'&&st.v72AchievementPending.length){st.v72AchievementPending=[];changed=true}
 if(changed)persist()
};
const v72AchOld=achievementsView;achievementsView=function(){let html=v72AchOld();const entries=(st?.v72AchievementFeed||[]).slice(-4).reverse();if(entries.length)html=html.replace('<section class="glass v62-ach-list">','<section class="v72-recent-ach"><h3>Últimas conquistas</h3>'+entries.map(a=>'<div><span>'+v6Icon('trophy')+' '+esc(a.name)+'</span><small>'+esc(a.people.join(', '))+' · '+esc(a.rarity)+'</small></div>').join('')+'</section><section class="glass v62-ach-list">');return html};
/* Accepting a challenge is not completing it. No points until host confirms the performance. */
const v72EventCardOld=eventCard;eventCard=function(){let html=v72EventCardOld();const e=st?.event,q=e&&eventItem(e);if(!q||e.result)return html;
 if(e.type==='conf')return html.replace('Vou confessar','Confessou');
 if(e.type!=='challenge')return html;
 const extra='<div class="v72-challenge-info">'+v6Icon('clock')+' <b>'+(q.seconds||30)+'s sugeridos</b><span>'+(e.v72Accepted?'Faça a prova e registre o resultado.':'Só vale ponto quando terminar a prova.')+'</span></div>';
 html=html.replace('<div class="actions event-action">',extra+'<div class="actions event-action">');
 if(e.v72Accepted)html=html.replace('Aceito o desafio','Concluí o desafio').replace('Recusar (+1 no contador)','Não concluí (+1 no contador)').replace('>Recusar<','>Não concluí<');else html=html.replace('Aceito o desafio','Topo fazer');
 html=html.replace(/(<button[^>]*data-action="eventrefuse"[^>]*>[^<]*<\/button><\/div>)/,'$1<div class="actions">'+btn('Pular sem registrar','eventskip','ghost small')+'</div>');
 return html;
};
const v72ResolveOld=resolveEvent;resolveEvent=function(action,choice){const e=st?.event;if(e?.type==='challenge'&&!e.result&&action==='accept'&&!e.v72Accepted){snapshot();e.v72Accepted=true;e.v72Started=Date.now();persist();render();v6Sfx('duel');return}return v72ResolveOld(action,choice)};
/* Make the selected modal action explicit; preserve old events and controls. */
const v72GameOld=gameView;gameView=function(){let html=v72GameOld();if(!st||v7Busy())return html;return html.replace('Quem já fez?','Quem já fez isso?').replace('>Avançar<','>Ninguém fez – próxima<')};

const v72SettingsOld=settingsView;
settingsView=function(){
 const s=saved.settings;let html=v72SettingsOld();
 html=html.replace(/<section class="glass v7-settings">[\s\S]*?<\/section>/,'');
 const part='<section class="v61-setting-card"><h3>Ritmo das perguntas</h3><div class="v61-setting-row"><span>Distribuição +18</span>'+v61Select('v72AdultMix',[['balanced','Alternado'],['spicy','Mais pesado']],s.v72AdultMix)+'</div><p class="v61-subtle">Alternado evita perguntas adultas consecutivas. Mais pesado permite até duas. Categorias exclusivamente +18 são exceção.</p>'+v61Toggle('v7Director','Diretor de partida','Distribui modalidades e jogadores.')+v61Toggle('v7Custom','Perguntas personalizadas','Inclui as perguntas do seu grupo.')+btn('Editar perguntas do grupo','v7custom','full')+'</section>';
 const ui='<section class="v61-setting-card"><h3>Notificações</h3><div class="v61-setting-row"><span>Conquistas</span>'+v61Select('v72AchAlerts',[['special','Só grandes conquistas'],['quiet','Somente no álbum']],s.v72AchAlerts)+'</div><p class="v61-subtle">Os marcos comuns continuam sendo registrados no álbum.</p>'+btn(v6Icon('fullscreen')+' '+(s.v7Tv?'Desativar modo TV':'Ativar modo TV'),'v7tv','full')+'</section>';
 const add=v61SettingsTab==='partida'?part:v61SettingsTab==='interface'?ui:'';
 html=html.replace(/<\/div><\/div>$/,add+'</div></div>');
 const status='<div class="v72-settings-summary"><span>'+v6Icon('dice')+' '+esc(V5_MODES[s.v5mode]?.name||'Resenha')+'</span><span>'+v6Icon('card')+' '+(s.categories?.length||0)+' categorias</span><span>'+v6Icon('shield')+' '+(s.adult?'Conteúdo adulto permitido':'Sem +18')+'</span></div>';
 return '<div class="v72-settings">'+html.replace('<div class="v61-settings">',status+'<div class="v61-settings">')+'</div>';
};
const v72ActionOld=handleV5Action;
handleV5Action=function(a,b){const manual=v72Manual;try{if(a==='v5manual')v72Manual=true;const result=v72ActionOld(a,b);if(a==='v5mode'&&b.dataset.mode==='proibidao'&&saved.settings.adult){saved.settings.categories=CATS.slice();persist();render()}return result}finally{v72Manual=manual}};
const v72RenderOld=render;render=function(){if(v72RebalancePending())persist();v72RenderOld()};render();
