process.chdir(require('path').join(__dirname, '..'))
global.window=global;global.document={getElementById:()=>null,querySelector:()=>null}
for(let n of ['story','engine/expression','engine/resource-path-policy','engine/story-loader'])require(process.cwd()+'/'+n+'.js')
console.log(Object.keys(STORY),STORY.scenes.length,JSON.stringify(STORY.scenes[0]).slice(0,600))
global.VN_GAME_PROTOCOL=require(process.cwd()+"/engine/game-protocol.js")
const fs=require('fs'),assert=require('assert'),vm=require('vm');

const story=global.STORY, scenes=Object.fromEntries(story.scenes.map(s=>[s.id,s.actions]));
// Count only choices leading to different scenes, plus gameplay outcomes.
function walk(actions) {
 return actions.flatMap(a=>[a,...(a.type==='choice'?a.choices.flatMap(c=>walk(c.actions)):a.type==='if_block'?a.branches.flatMap(b=>walk(b.actions)).concat(walk(a.elseActions||[])):[])])
}
function destinations(actions) {return new Set(walk(actions).filter(a=>a.type==='goto').map(a=>a.target))}
const service=new Set(['title','guide','sc26_Credits']);
const narrative=story.scenes.filter(s=>!service.has(s.id));
const direct=narrative.filter(s=>walk(s.actions).some(a=>a.type==='choice'&&new Set(a.choices.flatMap(c=>[...destinations(c.actions)])).size>1));
const minigames=narrative.filter(s=>walk(s.actions).some(a=>a.type==='game')&&!direct.includes(s));
assert(narrative.length>=25);
assert((direct.length+minigames.length)/narrative.length>.70);
const returns=['sc08_EngineBoost','sc09_EngineCrystal','sc11_SteeringSuccess','sc12_SteeringFail','sc14_AeroLight','sc15_AeroAilerons'];
for(const id of returns)assert(walk(scenes[id]).some(a=>a.type==='choice'&&a.choices.some(c=>destinations(c.actions).has('sc06_WorkshopHub'))&&a.choices.some(c=>destinations(c.actions).has('sc16_CheckPreparedness'))));
const expectedEdges=new Set(story.scenes.filter(s=>s.id!=='sc26_Credits').flatMap(s=>[...destinations(s.actions)].map(t=>s.id+' '+t)));
console.log('Narrative:',narrative.length,'direct choices:',direct.length,'minigame branches:',minigames.length,'voluntary returns:',returns.length,'edges:',expectedEdges.size);
const visited=new Set(),legs=new Set(),stats={},orders=new Set()
let seed=1234567;const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n
for(let n=0;n<20000;n++){
 let v={...story.vars},seq=[],id=story.meta.start,order=[],finish='',idx=0;
 function step(list){
  for(const a of list){
   if(a.type=='set'){let [k,x]=a.expression.split('=');v[k.trim()]=VNExpression.evaluate(x.trim(),v);assert(Number.isFinite(v[k.trim()]))}
   if(a.type=='game'){v[a.resultVar]=[0,101,1+rand(100)][rand(3)];seq.push(a.gameId+' '+v[a.resultVar])}
   if(a.type=='goto')return a.target
   if(a.type=='if_block'){let b=a.branches.find(b=>VNExpression.evaluate(b.condition,v));let ret=step(b?b.actions:a.elseActions||[]);if(ret)return ret}
   if(a.type=='choice'){let ch=a.choices[Math.floor(rand(100000)/100000*a.choices.length)];seq.push(ch.text);return step(ch.actions)}
  }
 }
 while(true){
  visited.add(id);assert(++idx<60);assert(scenes[id])
  if(['sc07','sc10','sc13'].includes(id.slice(0,4))){assert(!order.includes(id));order.push(id)}
  if(id.startsWith('sc25_')){finish=id;assert.equal(id,v.gliderSpeed>=90?'sc25_EndVictory':v.teamTrust>=35?'sc25_SpecialGrant':'sc25_Conserve');stats[id]=(stats[id]||0)+1}
  if(id=='sc26_Credits'){assert(finish);orders.add(order.join(','));step(scenes[id]);assert.deepStrictEqual(v,story.vars);break}
  let to=step(scenes[id]);assert(to,id);legs.add(id+' '+to);id=to
 }
}
console.log(stats,visited.size,legs.size,orders.size);assert(visited.size==63);assert(orders.size==16);assert.deepStrictEqual(legs,expectedEdges)
for(let match of STORY_TEXT.matchAll(/(?:file|cover)=(assets\/[^\s]+)/g))assert(fs.existsSync(match[1]))
for(let game of ['coil','rift'])for(let won of [false,true,'auto']){
 let script=fs.readFileSync('assets/games/'+game+'.html','utf8').split('<script>')[1].split('</script>')[0]
 let nodes={},answer,listen={},frame
 const parent={postMessage(a){answer=a}}
 let c={document:{getElementById(id){return nodes[id]??={style:{setProperty(){}},classList:{toggle(){}}}}},parent,window:{addEventListener(k,f){listen[k]=f}},performance:{now:()=>0},requestAnimationFrame(f){frame=f},setTimeout(f){f()}}
 vm.runInNewContext(script,c);listen.message({source:parent,data:VN_GAME_PROTOCOL.createGameInitMessage(game,{},'test')})
 if(won=='auto')nodes.auto.onclick()
 else if(game=='coil'){if(won)for(let k of '000122')nodes['d'+k].onclick();nodes.primary.onclick()}
 else{nodes.primary.onclick();for(let x of [0,2,1,0,2]){if(won)nodes['lane'+x].onclick();frame(2500)}nodes.primary.onclick()}
 assert(VN_GAME_PROTOCOL.isGameResultEventAllowed({source:parent,data:answer},{resultAccepted:false,expectedSource:parent,gameId:game,sessionId:'test',protocolVersion:2,requireProtocolVersion:true}))
 assert(won=='auto'?answer.result>0&&answer.result<=100:answer.result===(won?101:0))
 console.log(game,won,answer.result)
}
