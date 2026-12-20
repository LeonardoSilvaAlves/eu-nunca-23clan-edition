const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const el={dataset:{},innerHTML:'',classList:{toggle(){},add(){},remove(){}},addEventListener(){},querySelector(){return {focus(){}}}};
const local={};const ctx=vm.createContext({console,document:{querySelector:()=>el,body:el},localStorage:{getItem:k=>local[k]||null,setItem:(k,v)=>local[k]=v},navigator:{},location:{protocol:'file:',hostname:''},setTimeout:()=>1,clearTimeout(){},window:{}});
const run=x=>vm.runInContext(x,ctx);
for(const [,f] of fs.readFileSync('dist/index.html','utf8').matchAll(/<script src="([^"?]+)/g)){
 if(['curation-v75.js','v75.js'].includes(f))continue;
 if(f==='editorial-v74.js')run('globalThis.beforeV74=JSON.stringify(TRIVIA.map(q=>[q.id,q.v72Text||q.shortText||q.text,q.answer,q.options]));globalThis.beforeAge=JSON.stringify(Object.values({QUESTIONS,CONFESSIONS,CHALLENGES,TRIVIA,...V5_BANKS}).flat().map(q=>[q.id,q.ageRating]))');
 vm.runInContext(fs.readFileSync('dist/'+f,'utf8'),ctx,{filename:f});
}
assert.equal(run('V74_AUDIT.total'),16800);assert.equal(run('V74_AUDIT.reviewed'),16800);assert.ok(run('V74_AUDIT.textChanged>=15000'));
assert.ok(run('Object.values(V74_AUDIT.stats).every(s=>s.commentChanged===s.count)'));
assert.ok(run('Object.values({QUESTIONS,CONFESSIONS,CHALLENGES,TRIVIA,...V5_BANKS}).every(b=>new Set(b.map(q=>q.text)).size===b.length&&b.every(q=>q.text.trim()&&q.comment.trim()&&q.v74Reviewed))'));
assert.equal(run('beforeV74'),run('JSON.stringify(TRIVIA.map(q=>[q.id,q.shortText,q.answer,q.options]))'));
assert.equal(run('beforeAge'),run('JSON.stringify(Object.values({QUESTIONS,CONFESSIONS,CHALLENGES,TRIVIA,...V5_BANKS}).flat().map(q=>[q.id,q.ageRating]))'));
assert.ok(run('V5_BANKS.prefer.every(q=>q.options.length===2&&q.options[0]!==q.options[1])'));
assert.ok(run('V5_BANKS.kiss.every(q=>new Set(q.options).size===3)'));
assert.ok(run('V5_BANKS.twist.every(q=>q.options.length===1)'));
assert.ok(run('CHALLENGES.every(q=>q.seconds>=25&&q.seconds<=60)'));
assert.ok(run('new Set(CHALLENGES.map(q=>q.v72Format)).size>=16'));
run("draft=[{name:'A',color:0},{name:'B',color:1},{name:'C',color:2}];start();saved.settings.adult=true;saved.settings.categories=CATS.slice();saved.settings.intensity=5;saved.settings.v5late=false;saved.settings.v5mode='resenha';saved.settings.v72AdultMix='balanced';st.v6Alerts=[];st.v5BossAt=999;st.v5Until=999;st.until=999;");
assert.ok(run('(()=>{let prev=false,adult=0;for(let i=0;i<150;i++){nextQuestion();const q=qMap.get(st.q),hot=v72IsAdult(q);if(prev&&hot||!q.v74Reviewed)return false;prev=hot;adult+=Number(hot);st.log.push({q:q.id,yes:[]})}return adult>10})()'));
run("screen='settings';v61SettingsTab='dados';v74Inspect=true;v74Bank='questions';v74Age='adult';render()");assert.ok(el.innerHTML.includes('Banco de cartas · V7.4'));assert.ok(el.innerHTML.includes('2.000 disponíveis'));assert.ok(el.innerHTML.includes('16.800'));
run("saved.settings.adult=false;render()");assert.ok(el.innerHTML.includes('Nenhuma carta disponível'));
console.log('PASS V7.4: '+run('V74_AUDIT.reviewed')+' reviewed; '+run('V74_AUDIT.textChanged')+' text replacements; all comments changed, IDs and age ratings stable, quiz unchanged, options coherent, cadence and deck viewer validated.');
