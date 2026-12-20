const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const el={dataset:{},innerHTML:'',classList:{toggle(){},add(){},remove(){}},addEventListener(){},querySelector(){return {focus(){}}}};
let local={};const ctx=vm.createContext({console,document:{querySelector:()=>el,body:el},localStorage:{getItem:k=>local[k]||null,setItem:(k,v)=>local[k]=v},navigator:{},location:{protocol:'file:',hostname:''},setTimeout:()=>1,clearTimeout(){},window:{}});
for(const f of ['data.js','data-v5.js','editorial-v6.js','data-v62.js','app.js','v5.js','v6.js','v61.js','v62.js'])vm.runInContext(fs.readFileSync('dist/'+f,'utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);const act=(a,d={})=>run('handleV5Action('+JSON.stringify(a)+',{dataset:'+JSON.stringify(d)+'})');
assert.equal(run('QUESTIONS.length'),5000);assert.equal(run('QUESTIONS.filter(x=>x.ageRating===18).length'),2000);assert.equal(run('CONFESSIONS.length'),1000);assert.equal(run('CONFESSIONS.filter(x=>x.ageRating===18).length'),600);assert.equal(run('CHALLENGES.length'),1000);assert.equal(run('CHALLENGES.filter(x=>x.ageRating===18).length'),400);assert.equal(run('TRIVIA.length'),1000);assert.equal(run('Object.values(V5_BANKS).flat().length'),8800);assert.equal(run('Object.keys(V5_CARDS).length'),20);
assert.ok(run('TRIVIA.every(q=>q.options.length===4&&new Set(q.options).size===4&&q.options.includes(q.answer))'));
assert.ok(run('Object.values(V5_BANKS).every(b=>new Set(b.map(q=>q.id)).size===b.length)'));
run("draft=[{name:'A',color:0,face:'party0'},{name:'B',color:1,face:'party1'},{name:'FORA',color:2,face:'party2'}];start();saved.settings.adult=true;saved.settings.shots=true;st.v5BossAt=999;st.v5Until=999;st.v5RuleAt=999;st.v5CardAt=999;st.v5RivalAt=999;st.until=999;st.v6Alerts=[]");
run('v62StartRival([st.players[0].id,st.players[1].id])');assert.ok(el.innerHTML.includes('Duelo exclusivo'));assert.ok(!el.innerHTML.includes('FORA'));assert.equal(run('st.v5Rival.turn'),0);assert.equal(run('st.v5Rival.scores[0]'),0);
const round=run('st.round');
for(let i=0;i<10;i++){
 run('st.v6Alerts=[];render()');
 let question=run('st.v5Rival.question');let correct=run('tMap.get(st.v5Rival.question).options.indexOf(tMap.get(st.v5Rival.question).answer)');
 if(i%2===0){act('v62answer',{i:String(correct)});assert.equal(run('v62Reactions.get(st.players[0].id).kind'),'celebrate')}else{act('v62answer',{i:String((correct+1)%4)});assert.equal(run('v62Reactions.get(st.players[1].id).kind'),'penalty')}
 assert.equal(run('st.v5Rival.question'),question);
 const score=run('st.players[0].v5Score');act('v62answer',{i:String(correct)});assert.equal(run('st.players[0].v5Score'),score);
 run('st.v6Alerts=[]');act('v62next');
}
assert.equal(run('st.v5Rival'),null);assert.equal(run('st.players[0].v5Score'),65);assert.equal(run('st.players[1].v5Score'),0);assert.equal(run('st.players[1].penalties'),5);assert.equal(run('st.players[2].v5Score'),0);assert.equal(run('st.players[2].penalties'),0);assert.equal(run('st.round'),round);assert.equal(run('st.log.filter(x=>x.rival).length'),10);assert.equal(run('new Set(st.log.filter(x=>x.rival).map(x=>x.item)).size'),10);
assert.ok(run("st.v6Alerts.some(a=>a.title==='CONQUISTA DESBLOQUEADA'&&a.main==='Rei do x1')"));
run('st.v6Alerts=[];render();render()');assert.equal(run('st.v6Alerts.length'),0);
run("saved.settings.shots=false;v62StartRival([st.players[0].id,st.players[1].id]);st.v6Alerts=[]");const a=run('tMap.get(st.v5Rival.question).options.indexOf(tMap.get(st.v5Rival.question).answer)');act('v62answer',{i:String((a+1)%4)});assert.equal(run('v62Reactions.get(st.players[0].id).kind'),'relieved');assert.equal(run('st.players[0].penalties'),0);
run('st.v5Rival=null;st.v6Alerts=[];st.v5RivalAt=st.round;v5Tick()');assert.ok(run('st.v5Rival?.v62'));assert.equal(run("st.v6Alerts.filter(a=>a.title==='RIVALIDADE').length"),1);
run("st.v5Rival=null;st.v6Alerts=[];st.players[0].v5Inventory=['presente'];st.players[1].v5Inventory=[];st.players[2].v5Inventory=[]");
act('v5usecard',{id:run('st.players[0].id'),i:'0'});assert.equal(run('st.players[0].v5Inventory.length'),0);assert.equal(run('st.players[1].v5Inventory.length+st.players[2].v5Inventory.length'),1);
run("st.v5Rival=null;st.v6Alerts=[];v62StartRival([st.players[0].id,st.players[1].id])");const before=run('st.players.map(p=>p.v5Score).join(",")');for(let i=0;i<10;i++){run('st.v6Alerts=[]');act('v62skip');act('v62next')}assert.equal(run('st.players.map(p=>p.v5Score).join(",")'),before);assert.equal(run('st.log.at(-1).winner'),null);
console.log('PASS V6.2: 16,800 content items; exact ratios; 20 cards; quiz validity; exclusive 10-turn rivalry; point, penalty and tie logic; unique questions; achievement notification and dedup; avatar reactions; automatic start and gift exclusion.');
