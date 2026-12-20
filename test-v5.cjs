const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const el={dataset:{},innerHTML:'',classList:{toggle(){},add(){},remove(){}},addEventListener(){},querySelector(){return {focus(){}}}};
const ctx=vm.createContext({console,document:{querySelector:()=>el,body:el},localStorage:{getItem:()=>null,setItem(){}},navigator:{},location:{protocol:'file:',hostname:''},setTimeout:()=>1,clearTimeout(){},window:{}});
for(const file of ['data.js','data-v5.js','app.js','v5.js'])vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);
assert.equal(run('Object.values(V5_BANKS).flat().length'),4400);
assert.equal(run('Object.values(V5_BANKS).flat().filter(x=>x.ageRating===18).length'),2560);
assert.equal(run('new Set(Object.values(V5_BANKS).flat().map(x=>x.text)).size'),4400);
assert.equal(run('V5_BOSSES.length'),15);
assert.ok(run('V5_BOSSES.every(b=>b[4].length===8)'));
assert.equal(run('Object.keys(V5_MODES).length'),7);
assert.ok(el.innerHTML.includes('Coleção de bosses'));
run("draft=[{name:'A',color:0},{name:'B',color:1},{name:'C',color:2}];start()");
assert.equal(run('st.players.length'),3);
assert.equal(run('st.v5BossAt>=36&&st.v5BossAt<=61'),true);
assert.equal(run('v5Eligible("nofilter").length'),0);
assert.ok(run('!v5BossEligible().some(b=>b[0]==="proibidao")'));
for(const k of ['likely','flag','tribunal','lie','duel','three','prefer','kiss','cancel','cheat','price','twist','rules']){
 run("st.v5Event=null;v5StartEvent("+JSON.stringify(k)+");render()");
 assert.ok(el.innerHTML.includes(k==='rules'?'Regra ativa':'v5-event-card'),k);
 if(k!=='rules')assert.equal(run('st.v5Event.q.ageRating'),0);
}
run("saved.settings.adult=true;saved.settings.shots=true;st.v5Event=null;v5Create('nofilter');v5Complete(false,st.v5Event.ids,true)");
assert.equal(run('sum(st.players,p=>p.penalties)'),1);
run("st.players[0].v5Shield=1;addPenalty(st.players[0])");assert.equal(run('sum(st.players,p=>p.penalties)'),1);
run("st.v5Event=null;st.event=null;v5Encounter()");assert.ok(run('st.v5Boss.stage==="intro"'));assert.ok(el.innerHTML.includes('Enfrentar boss'));
run("handleV5Action('v5bossaccept',{dataset:{}})");assert.equal(run('st.v5Boss.stage'),'fight');
for(let i=0;i<5;i++)run("v5Complete(true,st.v5Event.ids)");
assert.equal(run('st.v5Boss.hp'),0);assert.equal(run('st.v5Boss.win'),true);assert.ok(el.innerHTML.includes('Boss derrotado'));
// Three missed phases, then five hits: victory on the eighth phase for all bosses.
for(const id of JSON.parse(run('JSON.stringify(V5_BOSSES.map(b=>b[0]))'))){
 run("st.v5Event=null;st.v5Boss={id:"+JSON.stringify(id)+",phase:0,hp:100,stage:'fight'};v5BossPhase()");
 for(let i=0;i<3;i++){run("handleV5Action('v5skip',{dataset:{}})");assert.equal(run('st.v5Boss.hp'),100);assert.equal(run('st.v5Boss.stage'),'fight')}
 for(let i=0;i<4;i++){run("v5Complete(true,st.v5Event.ids)");assert.equal(run('st.v5Boss.hp'),80-i*20);assert.equal(run('st.v5Boss.stage'),'fight')}
 assert.ok(el.innerHTML.includes('Fase 8/8'));
 run("v5Complete(true,st.v5Event.ids)");assert.equal(run('st.v5Boss.win'),true);assert.equal(run('st.v5Boss.phase'),8);
}
run("st.v5Event=null;st.v5Boss={id:'sabichao',phase:0,hp:100,stage:'fight'};v5BossPhase()");
for(let i=0;i<8;i++)run("v5Complete("+String(i>=4)+",st.v5Event.ids)");
assert.equal(run('st.v5Boss.win'),false);assert.equal(run('st.v5Boss.hp'),20);assert.equal(run('st.v5Boss.phase'),8);
run("st.v5Event=null;st.v5Boss={id:'mentiroso',phase:0,hp:100,stage:'fight'};v5BossPhase();handleV5Action('v5choice',{dataset:{i:'0'}});handleV5Action('v5reveal',{dataset:{i:'1'}})");
assert.equal(run('st.v5Boss.hp'),100);assert.equal(run('st.v5Boss.phase'),1);
run("st.v5Event=null;st.v5Boss=null;open('v5collection')");assert.ok(el.innerHTML.includes('Coleção de bosses'));
run("open('v5cards')");assert.ok(el.innerHTML.includes('Cartas especiais'));
run("open('setup')");assert.ok(el.innerHTML.includes('Estilo de partida'));
run("open('settings')");assert.ok(el.innerHTML.includes('Personalizado'));
run("open('game');handleV5Action('finish',{dataset:{}});modal.fn()");assert.ok(el.innerHTML.includes('Premiação da resenha'));
console.log('PASS: V5 4,400 unique cards, 7 presets, 15 bosses, age gate, all extra event renderers, penalties, shield, boss eight-stage victory and defeat and result page.');
