const assert = require('node:assert/strict');
const fs = require('node:fs');
const dir = __dirname + '/dist/';
const css = fs.readFileSync(dir+'v7.css','utf8');
const sw = fs.readFileSync(dir+'sw.js','utf8');
const names = fs.readFileSync(dir+'v61.js','utf8');
for (const state of ['idle','win','shock','sad','focus','relief']) {
 const asset = 'v71-avatars-'+state+'.webp';
 const data = fs.readFileSync(dir+asset);
 assert.equal(data.toString('ascii',0,4),'RIFF');
 assert.equal(data.toString('ascii',8,12),'WEBP');
 assert.ok(css.includes(asset));
 assert.ok(sw.includes(asset));
}
for(let i=0;i<12;i++) assert.ok(css.includes('data-mascot="'+i+'"'));
assert.ok(names.includes('data-mascot='));
assert.ok(names.includes("V61_NAMES.map((_,i)=>'party'+i)"));
assert.ok(sw.includes('eu-nunca-23clan-v7-1'));
for(const [,path] of sw.matchAll(/'(\.\/[^']+)'/g)) assert.ok(fs.existsSync(dir+path.split('?')[0]),path);
console.log('PASS V7.1: six local expression atlases, all 12 personalized motion selectors, legacy mascot IDs, cache completeness.');
