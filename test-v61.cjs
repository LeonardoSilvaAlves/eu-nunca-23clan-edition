const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const el={dataset:{},innerHTML:'',classList:{toggle(){},add(){},remove(){}},addEventListener(){},querySelector(){return {focus(){}}}};
let local={};const ctx=vm.createContext({console,document:{querySelector:()=>el,body:el},localStorage:{getItem:k=>local[k]||null,setItem:(k,v)=>local[k]=v},navigator:{},location:{protocol:'file:',hostname:''},setTimeout:()=>1,clearTimeout(){},window:{}});
for(const f of ['data.js','data-v5.js','editorial-v6.js','app.js','v5.js','v6.js','v61.js'])vm.runInContext(fs.readFileSync('dist/'+f,'utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);const act=(a,d={})=>run('handleV5Action('+JSON.stringify(a)+',{dataset:'+JSON.stringify(d)+'})');
run("draft=[{name:'A',color:0,face:'party0'},{name:'B',color:1},{name:'C',color:2}];start();saved.settings.adult=true;saved.settings.shots=true;st.v5BossAt=999;st.v5Until=999;st.v5RuleAt=999;st.v5CardAt=999;st.v5RivalAt=999;st.until=999");
const owner=run('st.players[0].id');
for(const key of ['migue','convocacao','arquivo','sabichao','parceiro','duplo']){
 run("st.event=null;st.v5Event=null;st.v5Queue=0;st.v6Alerts=[];st.players[0].v5Inventory=["+JSON.stringify(key)+"]");
 act('v5usecard',{id:owner,i:'0'});
 assert.equal(run('st.players[0].v5Inventory.length'),0,key);
 assert.ok(run('st.event?st.event.player!==st.players[0].id:!st.v5Event?.ids?.includes(st.players[0].id)'),key);
 if(key==='duplo'){run('if(st.v5Event)v5Complete(true,st.v5Event.ids)');assert.ok(run('!st.v5Event?.ids?.includes(st.players[0].id)'))}
}
run("st.event=null;st.v5Event=null;st.v5Queue=0;st.players[0].v5Inventory=['troca'];makeEvent('conf');st.event.player=st.players[1].id");
act('v5usecard',{id:owner,i:'0'});assert.equal(run('st.event.player'),run('st.players[2].id'));
run("st.event=null;st.players[1].noConf=true;st.players[2].noConf=true;st.players[0].v5Inventory=['migue']");
act('v5usecard',{id:owner,i:'0'});assert.equal(run('st.players[0].v5Inventory.length'),1);
run("st.players.forEach(p=>{p.noConf=false;p.penalties=0;p.v5Shield=0;p.v5Score=0;p.conf=0;p.challenges=0;p.correct=0;p.wrong=0});st.log=[];st.v6Alerts=[];st.event=null;st.v5Event=null;st.v5Rules={q:{text:'Teste',comment:'Teste'},expires:st.round+4,violations:0};st.completed=0;st.skipped=0;st.v5XP=0;st.v5BossLog=[]");
act('v5rulebreak',{id:owner});assert.equal(run('st.players[0].penalties'),1);assert.equal(run('st.players[0].v5Score'),0);assert.equal(run('st.v5Rules.violations'),1);
run('st.players[0].v5Shield=1');act('v5rulebreak',{id:owner});assert.equal(run('st.players[0].penalties'),1);assert.equal(run('st.players[0].v5Shield'),0);
run("selected=new Set([st.players[0].id]);advance('confirm')");assert.equal(run('st.players[0].penalties'),2);assert.equal(run('st.players[0].v5Score'),0);
run("makeEvent('conf');st.event.player=st.players[0].id;resolveEvent('accept')");assert.equal(run('st.players[0].v5Score'),10);assert.equal(run('st.players[0].conf'),1);
run("st.event=null;makeEvent('challenge');st.event.player=st.players[0].id;resolveEvent('refuse')");assert.equal(run('st.players[0].v5Score'),10);assert.equal(run('st.players[0].penalties'),3);
run("st.event=null;makeEvent('quiz');st.event.player=st.players[0].id;resolveEvent('quiz',eventItem(st.event).answer)");assert.equal(run('st.players[0].v5Score'),20);assert.equal(run('st.players[0].correct'),1);
run("st.event=null;v5Create('likely');v5Complete(true,[st.players[0].id])");assert.equal(run('st.players[0].v5Score'),20);
assert.equal(run('v61Metrics(st).points'),20);assert.equal(run('v61Metrics(st).shots'),3);assert.equal(run('v61Metrics(st).rounds'),1);assert.equal(run('v61Metrics(st).rules'),2);assert.equal(run('v61Metrics(st).events'),4);
run("open('stats')");assert.ok(el.innerHTML.includes('Como ganhar pontos?'));assert.ok(el.innerHTML.includes('Pontos totais'));
run("open('settings')");for(const t of ['partida','eventos','audio','interface','dados']){act('v61tab',{tab:t});assert.ok(el.innerHTML.includes('v61-settings-content'))}
run("open('setup')");act('v6avatar',{i:'0'});assert.ok(el.innerHTML.includes('Cogumelo viajante'));act('v61avatarpick',{i:'3'});assert.equal(run('draft[0].face'),'party3');
assert.equal(run('V61_FACES.length'),12);assert.equal(run('Object.keys(V5_CARDS).length'),10);
assert.ok(run('Object.keys(V61_SOUNDS).length>=25'));assert.equal(run('v61Rank(250).name'),'Resenha engatada');
console.log('PASS V6.1: six random card mechanics, owner exclusion, no eligible target, rule counts + shield, points != shots, actual KPIs, settings tabs, avatar selector, audio tracks and rank labels.');
