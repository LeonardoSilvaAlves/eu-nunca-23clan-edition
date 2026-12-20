const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const el={dataset:{},innerHTML:'',classList:{toggle(){},add(){},remove(){}},addEventListener(){},querySelector(){return {focus(){}}}};
let local={};const ctx=vm.createContext({console,document:{querySelector:()=>el,body:el},localStorage:{getItem:k=>local[k]||null,setItem:(k,v)=>local[k]=v},navigator:{},location:{protocol:'file:',hostname:''},setTimeout:()=>1,clearTimeout(){},window:{}});
const files=['data.js','data-v5.js','editorial-v6.js','data-v62.js','editorial-v7.js','app.js','v5.js','v6.js','v61.js','v62.js','v7.js'];
for(const f of files)vm.runInContext(fs.readFileSync('dist/'+f,'utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);const act=(a,d={})=>run('handleV5Action('+JSON.stringify(a)+',{dataset:'+JSON.stringify(d)+'})');
assert.equal(run('QUESTIONS.length'),5000);
assert.equal(run('QUESTIONS.filter(q=>q.v7Curated).length'),130);
assert.equal(run('QUESTIONS.filter(q=>q.ageRating===18).length'),2000);
assert.equal(run('Object.values(V5_BANKS).flat().length'),8800);
assert.equal(run('Object.keys(V5_CARDS).length'),20);
assert.equal(run('Object.keys(V7_BOSSES).length'),15);
run("draft=[{name:'A',color:0,face:'party0'},{name:'B',color:1,face:'party1'},{name:'FORA',color:2,face:'party2',noConf:true}];start();saved.settings.adult=true;saved.settings.shots=true;st.v5BossAt=999;st.v5Until=999;st.v5RuleAt=999;st.v5CardAt=999;st.v5RivalAt=999;st.until=999;st.v6Alerts=[]");
const ids=JSON.parse(run('JSON.stringify(st.players.map(p=>p.id))'));
assert.ok(run('v7Start("sintonia")'));assert.equal(run('st.v7Event.ids.length'),2);assert.ok(!run('st.v7Event.ids.includes(st.players[2].id)'));
assert.ok(el.innerHTML.includes('Sintonia de Amigos'));act('v7pairanswer',{i:'1'});assert.ok(el.innerHTML.includes('Resposta guardada!'));assert.ok(!el.innerHTML.includes('v7pairanswer'));act('v7pairanswer',{i:'1'});assert.equal(run('st.v7Event.stage'),1);
act('v7pairready');act('v7pairanswer',{i:'1'});assert.equal(run('st.v7Event.result.ok'),true);assert.equal(run('st.players[0].v5Score'),10);assert.equal(run('st.players[1].v5Score'),10);assert.equal(run('st.players[2].v5Score'),0);
assert.ok(run("st.v6Alerts.some(a=>a.main==='Telepatia de boteco')"));assert.equal(run('v7FinishEvent(true)'),false);act('v7close');
run('st.v6Alerts=[]');assert.ok(run('v7Start("cumplices")'));act('v7pairanswer',{i:'0'});act('v7pairready');act('v7pairanswer',{i:'2'});assert.equal(run('st.v7Event.result.ok'),false);assert.equal(run('st.players[0].penalties+st.players[1].penalties'),0);act('v7close');
run('st.v6Alerts=[];st.log.push({q:st.q,yes:[st.players[0].id],penalties:[]})');
assert.ok(run('v7Start("fantasma")'));assert.equal(run('st.v7Event.ids[0]'),ids[0]);assert.ok(el.innerHTML.includes('Fantasma do Passado'));act('v7eventok');assert.equal(run('st.players[0].v5Score'),20);act('v7close');
run('st.v6Alerts=[]');assert.ok(run('v7Start("jackpot")'));run('st.v7Event.reward="points";st.v7Event.ids=[st.players[1].id]');const pre=run('st.players[1].v5Score');act('v7jackpot');assert.equal(run('st.players[1].v5Score'),pre+15);act('v7jackpot');assert.equal(run('st.players[1].v5Score'),pre+15);act('v7close');
run('st.v6Alerts=[]');assert.ok(run('v62StartRival([st.players[0].id,st.players[1].id])'));assert.equal(run('st.v5Rival.v7'),true);const rround=run('st.round'),beforeA=run('st.players[0].v5Score'),beforeB=run('st.players[1].v5Score');let modes=[];
for(let i=0;i<10;i++){
 run('st.v6Alerts=[];render()');const mode=run('v7Modes[Math.floor(st.v5Rival.turn/2)]');modes.push(mode);assert.ok(!el.innerHTML.includes('FORA'));
 if(mode==='quiz'){const ans=run('tMap.get(st.v5Rival.question).options.indexOf(tMap.get(st.v5Rival.question).answer)');if(i%2===0)act('v62answer',{i:String(ans)});else act('v62skip')}
 else if(mode==='estimate'){const ans=run('v7MakeTask(st.v5Rival).options.indexOf(v7MakeTask(st.v5Rival).answer)');if(i%2===0)act('v7rivalanswer',{i:String(ans)});else act('v7rivalskip')}
 else {if(i%2===0)act('v7rivalanswer',{i:'0'});else act('v7rivalskip')}
 assert.ok(run('st.v5Rival.result'));run('st.v6Alerts=[]');act('v62next');
}
assert.equal(new Set(modes).size,4);assert.equal(run('st.v5Rival'),null);assert.equal(run('st.players[0].v5Score'),beforeA+65);assert.equal(run('st.players[1].v5Score'),beforeB);assert.equal(run('st.round'),rround);assert.equal(run('st.players[2].v5Score'),0);
run('st.v6Alerts=[]');assert.ok(run('v7Start("revanche")'));assert.equal(run('st.v5Rival.ids[0]'),ids[1]);assert.equal(run('st.v5Rival.revanche'),true);
for(let i=0;i<10;i++){run('st.v6Alerts=[]');const mode=run('v7Modes[Math.floor(st.v5Rival.turn/2)]');if(i%2===1){if(mode==='quiz')act('v62skip');else act('v7rivalskip')}else if(mode==='quiz')act('v62answer',{i:String(run('tMap.get(st.v5Rival.question).options.indexOf(tMap.get(st.v5Rival.question).answer)'))});else if(mode==='estimate')act('v7rivalanswer',{i:String(run('v7MakeTask(st.v5Rival).options.indexOf(v7MakeTask(st.v5Rival).answer)'))});else act('v7rivalanswer',{i:'0'});run('st.v6Alerts=[]');act('v62next')}
assert.ok(run("st.log.filter(x=>x.type==='rivalry').at(-1).revanche"));assert.ok(run("st.v6Alerts.some(a=>a.main==='O Retorno do Humilhado')"));
run('st.v6Alerts=[];st.v5Until=st.round;st.v7LastSpecial=st.round-9;st.v7Recent=[];v5Tick()');assert.ok(run('!!(st.v7Event||st.v5Rival)'));run('st.v7Event=null;st.v5Rival=null;st.v6Alerts=[];st.v5Event=null');
assert.ok(run("v7AddCustom('uma pergunta da galera','teste','Aquecimento',2,false)"));assert.ok(run("v7AddCustom('segredo adulto','','Proibidão +18',5,false)"));assert.equal(run("v7AddCustom('uma pergunta da galera','teste','Aquecimento',2,false)"),false);
assert.ok(run('qMap.has(saved.v7Questions[0].id)'));run('saved.settings.adult=false');assert.ok(!run('eligible().some(q=>q.id===saved.v7Questions[1].id)'));run('saved.settings.adult=true; saved.settings.categories=CATS.slice()');assert.ok(run('eligible().some(q=>q.id===saved.v7Questions[1].id)'));
act('v7custom');assert.ok(el.innerHTML.includes('Perguntas do grupo'));assert.ok(el.innerHTML.includes('uma pergunta da galera'));act('v7customback');
act('v7tv');assert.equal(run('saved.settings.v7Tv'),true);act('v7tv');assert.equal(run('saved.settings.v7Tv'),false);
run("st.v5Event=null;st.v5Boss={id:'sabichao',phase:0,hp:100,stage:'fight'};v5BossPhase()");assert.equal(run('st.v5Event.type'),'quiz');assert.equal(run('v7BossDamage(st.v5Boss,st.v5Event,[])'),20);run('v5Complete(true,st.v5Event.ids)');assert.equal(run('st.v5Boss.hp'),80);
run("st.v5Boss={id:'juiz',phase:3,hp:100,stage:'fight'};st.v5Event=null;v5BossPhase()");assert.equal(run('v7BossDamage(st.v5Boss,st.v5Event,[])'),30);run('v5Complete(true,st.v5Event.ids)');assert.equal(run('st.v5Boss.hp'),70);
for(const id of JSON.parse(run('JSON.stringify(Object.keys(V7_BOSSES))'))){run('st.v5Boss={id:'+JSON.stringify(id)+',phase:0,hp:100,stage:"fight"};st.v5Event=null;st.v6Alerts=[];v5BossPhase()');assert.ok(run('st.v5Event&&st.v5Event.boss'));for(let i=0;i<8&&run('st.v5Boss.stage==="fight"');i++){run('v5Complete(true,st.v5Event.ids);st.v6Alerts=[]')}assert.equal(run('st.v5Boss.win'),true,id)}
assert.ok(run('v62AchievementRows().length>=54'));assert.ok(run('avatar(st.players[0]).includes("v7-avatar")'));
console.log('PASS V7: 130 curated cards, original deck counts, duo privacy/matching, opt-out, echo, jackpot idempotence, 4-modality rivalry and revenge, director, custom questions and age filter, TV toggle, 15 boss wins/critical damage, achievements and avatar markup.');
